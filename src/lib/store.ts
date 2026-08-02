export interface Movie {
  id: string;
  title: string;
  year: number;
  posterUrl: string;
  genres: string[];
  director: string;
  imdbRating: number;
  runtime: number;
  plot: string;
  popularityScore: number;
}

export interface AppState {
  seenMovies: Set<string>;
  likedMovies: Set<string>;
  dislikedMovies: Set<string>;
  preferences: Record<string, number>;
  confidenceScore: number;
  candidatePool: Movie[];
}

interface RawSerializedState {
  seenMovies: string[];
  likedMovies: string[];
  dislikedMovies: string[];
  preferences: Record<string, number>;
  confidenceScore: number;
  candidatePool: Movie[];
}

const STORAGE_KEY = 'kya_dekhu_app_state_v1';

export function getInitialState(): AppState {
  if (typeof window === 'undefined') {
    return {
      seenMovies: new Set(),
      likedMovies: new Set(),
      dislikedMovies: new Set(),
      preferences: {},
      confidenceScore: 0,
      candidatePool: [],
    };
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: RawSerializedState = JSON.parse(raw);
      return {
        seenMovies: new Set(parsed.seenMovies || []),
        likedMovies: new Set(parsed.likedMovies || []),
        dislikedMovies: new Set(parsed.dislikedMovies || []),
        preferences: parsed.preferences || {},
        confidenceScore: parsed.confidenceScore || 0,
        candidatePool: parsed.candidatePool || [],
      };
    }
  } catch (err) {
    console.error('Error loading state from localStorage:', err);
  }

  return {
    seenMovies: new Set(),
    likedMovies: new Set(),
    dislikedMovies: new Set(),
    preferences: {},
    confidenceScore: 0,
    candidatePool: [],
  };
}

export function saveState(state: AppState): void {
  if (typeof window === 'undefined') return;

  try {
    const serialized: RawSerializedState = {
      seenMovies: Array.from(state.seenMovies),
      likedMovies: Array.from(state.likedMovies),
      dislikedMovies: Array.from(state.dislikedMovies),
      preferences: state.preferences,
      confidenceScore: state.confidenceScore,
      candidatePool: state.candidatePool,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(serialized));
  } catch (err) {
    console.error('Error saving state to localStorage:', err);
  }
}

export function clearState(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}
