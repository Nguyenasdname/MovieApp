export interface Movie {
  id: number;
  title: string;
  adult: boolean;
  backdrop_path: string;
  genre_ids: number[];
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string;
  release_date: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
}

export interface TrendingMovie {
  searchTerm: string;
  movieId: string;
  title: string;
  count: number;
  poster_url: string;
}

export interface MovieDetails {
  adult: boolean;
  backdrop_path: string | null;
  belongs_to_collection: {
    id: number;
    name: string;
    poster_path: string;
    backdrop_path: string;
  } | null;
  budget: number;
  genres: {
    id: number;
    name: string;
  }[];
  homepage: string | null;
  id: number;
  imdb_id: string | null;
  original_language: string;
  original_title: string;
  overview: string | null;
  popularity: number;
  poster_path: string | null;
  production_companies: {
    id: number;
    logo_path: string | null;
    name: string;
    origin_country: string;
  }[];
  production_countries: {
    iso_3166_1: string;
    name: string;
  }[];
  release_date: string;
  revenue: number;
  runtime: number | null;
  spoken_languages: {
    english_name: string;
    iso_639_1: string;
    name: string;
  }[];
  status: string;
  tagline: string | null;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
}

export interface TrendingCardProps {
  movie: TrendingMovie;
  index: number;
}

export interface User {
  _id: string
  userName: string
  userEmail: string
  userPass: string
  userPhone: string
  userImg: string
  userStatus: string
  userRole: string
  userCreatedAt: string // hoặc Date nếu bạn muốn parse thành đối tượng Date
  userAddress: string
  userFirstName: string
  userLastName: string
}

export interface MovieVideoResponse {
  id: number;
  results: MovieVideo[];
}

export interface MovieVideo {
  id: string;
  iso_639_1: string;
  iso_3166_1: string;
  key: string;             // 👈 Dùng để tạo link YouTube: https://www.youtube.com/embed/{key}
  name: string;            // Tên video, ví dụ: "Official Trailer"
  site: string;            // Thường là "YouTube"
  size: number;            // Độ phân giải: 360, 720, 1080
  type: string;            // "Trailer", "Teaser", "Clip", "Featurette", v.v.
  official: boolean;       // Có phải trailer chính thức không
  published_at: string;    // Ngày phát hành video
}

export interface KKPhimEpisode {
  server_name: string;
  server_data: {
    name: string;
    slug: string;
    filename: string;
    link_embed: string;
    link_m3u8: string;
  }[];
}

export interface KKPhimResponse {
  status: boolean;
  msg: string;
  episodes: KKPhimEpisode[];
}

export interface Genre {
  id: number
  name: string
}

export interface moviePackage {
  _id: string,
  packageName: string,
  durations: number,
  price: number,
  packageImg: string,
  benefits: string,
}

export interface subscriptionInterface {
  _id: string,
  userId: string,
  movie_packageId: moviePackage,
  expiresAt: string
}

export interface paymentRevenueInterface {
  _id: string;
  userId: string;
  paymentAmount: number;
  paymentMethod: string;
  createdAt: string;
}