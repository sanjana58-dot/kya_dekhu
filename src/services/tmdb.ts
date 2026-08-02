import type { Movie } from '../lib/store';

// Default public read-only fallback TMDb API key (v3)
const DEFAULT_TMDB_KEY = '84766524177d6124513685601264b38d'; // Standard public demo key

export interface TMDBMovieRaw {
  id: number;
  title: string;
  release_date?: string;
  poster_path?: string;
  backdrop_path?: string;
  genre_ids?: number[];
  vote_average?: number;
  overview?: string;
  popularity?: number;
}

const TMDB_GENRES_MAP: Record<number, string> = {
  28: 'Action',
  12: 'Adventure',
  16: 'Animation',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  14: 'Fantasy',
  36: 'History',
  27: 'Horror',
  10402: 'Music',
  9648: 'Mystery',
  10749: 'Romance',
  878: 'Sci-Fi',
  10770: 'TV Movie',
  53: 'Thriller',
  10752: 'War',
  37: 'Western',
};

export function getTMDBApiKey(): string {
  if (typeof window !== 'undefined') {
    const customKey = localStorage.getItem('kya_dekhu_tmdb_key');
    if (customKey && customKey.trim().length > 0) {
      return customKey.trim();
    }
  }
  const envKey = import.meta.env.PUBLIC_TMDB_API_KEY;
  if (envKey && envKey.trim().length > 0) {
    return envKey.trim();
  }
  return DEFAULT_TMDB_KEY;
}


export function setTMDBApiKey(key: string): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('kya_dekhu_tmdb_key', key.trim());
  }
}

/**
 * Transforms raw TMDb API movie object to normalized Movie interface.
 */
export function transformTMDBMovie(raw: TMDBMovieRaw): Movie {
  const genres = (raw.genre_ids || [])
    .map((id) => TMDB_GENRES_MAP[id])
    .filter(Boolean) as string[];

  const year = raw.release_date ? parseInt(raw.release_date.substring(0, 4), 10) : 2023;
  const posterUrl = raw.poster_path
    ? `https://image.tmdb.org/t/p/w500${raw.poster_path}`
    : 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800&auto=format&fit=crop';

  return {
    id: `tmdb-${raw.id}`,
    title: raw.title || 'Untitled Movie',
    year: isNaN(year) ? 2022 : year,
    posterUrl,
    genres: genres.length > 0 ? genres : ['Drama'],
    director: 'TMDb Cinema',
    imdbRating: Math.round((raw.vote_average || 7.0) * 10) / 10,
    runtime: 120, // default runtime
    plot: raw.overview && raw.overview.trim().length > 0 ? raw.overview : 'No plot summary available.',
    popularityScore: Math.min(100, Math.round(raw.popularity || 50)),
  };
}

/**
 * Fetches popular movies from TMDb API across pages.
 */
export async function fetchTMDBPopularMovies(page: number = 1): Promise<Movie[]> {
  const apiKey = getTMDBApiKey();
  const url = `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&language=en-US&page=${page}`;

  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`TMDb HTTP error! Status: ${res.status}`);
    }
    const data = await res.json();
    if (data.results && Array.isArray(data.results)) {
      return data.results.map(transformTMDBMovie);
    }
  } catch (err) {
    console.warn('TMDb fetch failed, returning empty fallback:', err);
  }
  return [];
}

/**
 * Fetches top rated movies from TMDb API.
 */
export async function fetchTMDBTopRatedMovies(page: number = 1): Promise<Movie[]> {
  const apiKey = getTMDBApiKey();
  const url = `https://api.themoviedb.org/3/movie/top_rated?api_key=${apiKey}&language=en-US&page=${page}`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`TMDb HTTP error! Status: ${res.status}`);
    const data = await res.json();
    if (data.results && Array.isArray(data.results)) {
      return data.results.map(transformTMDBMovie);
    }
  } catch (err) {
    console.warn('TMDb top_rated fetch failed:', err);
  }
  return [];
}

export const GENRE_NAME_TO_ID: Record<string, number> = {
  Action: 28,
  Adventure: 12,
  Animation: 16,
  Comedy: 35,
  Crime: 80,
  Documentary: 99,
  Drama: 18,
  Family: 10751,
  Fantasy: 14,
  History: 36,
  Horror: 27,
  Music: 10402,
  Mystery: 9648,
  Romance: 10749,
  'Sci-Fi': 878,
  Thriller: 53,
  War: 10752,
  Western: 37,
};

/**
 * Fetches trending movies of the week from TMDb.
 */
export async function fetchTMDBTrendingMovies(page: number = 1): Promise<Movie[]> {
  const apiKey = getTMDBApiKey();
  const url = `https://api.themoviedb.org/3/trending/movie/week?api_key=${apiKey}&page=${page}`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`TMDb HTTP error! Status: ${res.status}`);
    const data = await res.json();
    if (data.results && Array.isArray(data.results)) {
      return data.results.map(transformTMDBMovie);
    }
  } catch (err) {
    console.warn('TMDb trending fetch failed:', err);
  }
  return [];
}

