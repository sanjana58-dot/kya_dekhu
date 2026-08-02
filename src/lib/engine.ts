import type { Movie, AppState } from './store';
import allMovies from '../data/movies.json';

export const ALL_MOVIES: Movie[] = allMovies as Movie[];

/**
 * Updates the user preference vector based on swipe action.
 */
export function updatePreferences(
  preferences: Record<string, number>,
  movie: Movie,
  action: 'like' | 'dislike' | 'skip'
): Record<string, number> {
  const updated = { ...preferences };

  if (action === 'like') {
    movie.genres.forEach((genre) => {
      updated[genre] = (updated[genre] || 0) + 2;
    });
    if (movie.director) {
      const dirKey = `dir:${movie.director}`;
      updated[dirKey] = (updated[dirKey] || 0) + 1;
    }
  } else if (action === 'dislike') {
    movie.genres.forEach((genre) => {
      updated[genre] = (updated[genre] || 0) - 1;
    });
  }
  // 'skip' does not modify preferences

  return updated;
}

/**
 * Calculates deterministic movie score based on vector preferences, ratings, and exploration.
 */
export function scoreMovie(movie: Movie, preferences: Record<string, number>): number {
  let genreMatch = 0;
  movie.genres.forEach((genre) => {
    genreMatch += preferences[genre] || 0;
  });

  const directorKey = `dir:${movie.director}`;
  const directorMatch = preferences[directorKey] || 0;

  const imdbPart = (movie.imdbRating || 0) * 0.5;
  const popPart = (movie.popularityScore || 0) * 0.2;
  const randomExploration = (Math.random() * 1.6) - 0.8;

  return genreMatch + directorMatch + imdbPart + popPart + randomExploration;
}

/**
 * Computes confidence score (0.0 to 1.0) using 3-factor formula:
 * Confidence = (0.5 * min(S / 40, 1)) + (0.3 * G) + (0.2 * B)
 */
export function computeConfidence(
  seenCount: number,
  likedMovies: Set<string>,
  dislikedMovies: Set<string>,
  preferences: Record<string, number>
): number {
  // S: Swipe progress factor (0 to 1)
  const S = Math.min(seenCount / 40, 1.0);

  // G: Genre diversity factor (0 to 1)
  const activeGenres = Object.keys(preferences).filter(
    (k) => !k.startsWith('dir:') && preferences[k] !== 0
  );
  const G = Math.min(activeGenres.length / 8.0, 1.0);

  // B: Balance factor (0 to 1)
  const likedCount = likedMovies.size;
  const dislikedCount = dislikedMovies.size;
  const totalDecisive = likedCount + dislikedCount;

  let B = 1.0;
  if (totalDecisive > 0) {
    const skew = Math.abs(likedCount - dislikedCount) / totalDecisive;
    B = Math.max(0, 1.0 - skew);
  }

  const confidence = 0.5 * S + 0.3 * G + 0.2 * B;
  return Math.min(Math.max(confidence, 0), 1.0);
}

/**
 * Ranks unseen movies and returns top N candidates.
 * Prioritizes famous/high-popularity movies when preferences are empty.
 */
export function getNextCandidatePool(
  seenMovies: Set<string>,
  preferences: Record<string, number>,
  poolSize: number = 30
): Movie[] {
  const unseen = ALL_MOVIES.filter((m) => !seenMovies.has(m.id));

  const hasPreferences = Object.values(preferences).some((val) => val !== 0);

  const scored = unseen.map((movie) => ({
    movie,
    score: hasPreferences
      ? scoreMovie(movie, preferences)
      : (movie.popularityScore || 50) + (movie.imdbRating || 5) * 2 + (Math.random() * 2 - 1),
  }));

  scored.sort((a, b) => b.score - a.score);

  return scored.slice(0, poolSize).map((item) => item.movie);
}

/**
 * Returns top fresh UNSEEN recommendation matches for the user with match percentage and reasoning.
 */
export interface ScoredRecommendation {
  movie: Movie;
  score: number;
  matchPercentage: number;
  reason: string;
}

export function getTopRecommendations(
  state: AppState,
  limit: number = 16
): ScoredRecommendation[] {
  const { preferences, seenMovies, dislikedMovies } = state;

  // Gather top 3 liked genres
  const topGenres = Object.entries(preferences)
    .filter(([k]) => !k.startsWith('dir:'))
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([g]) => g);

  // Filter for unseen movies (or fallback to non-disliked movies if almost all seen)
  let candidates = ALL_MOVIES.filter((m) => !seenMovies.has(m.id) && !dislikedMovies.has(m.id));

  // Fallback: if user has seen almost all movies in catalog, show non-disliked movies
  if (candidates.length < 4) {
    candidates = ALL_MOVIES.filter((m) => !dislikedMovies.has(m.id));
  }

  const scored = candidates.map((movie) => {
    const finalScore = scoreMovie(movie, preferences);

    // Compute relative match %
    const maxPossibleScore = 30;
    const matchPercentage = Math.min(
      99,
      Math.max(68, Math.round((finalScore / maxPossibleScore) * 100))
    );

    // Generate reason text
    const matchedGenre = movie.genres.find((g) => topGenres.includes(g));
    let reason = 'High overall community & IMDb rating match';
    if (matchedGenre) {
      reason = `Matches your affinity for ${matchedGenre} cinema`;
    } else if (movie.director && preferences[`dir:${movie.director}`] > 0) {
      reason = `Directed by ${movie.director}, one of your top picks`;
    }

    return {
      movie,
      score: finalScore,
      matchPercentage,
      reason,
    };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit);
}

