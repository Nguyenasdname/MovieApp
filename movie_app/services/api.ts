import { KKPhimResponse, MovieDetails, MovieVideoResponse } from "@/interfaces/interfaces"

export const TMDB_CONFIG = {
    BASE_URL: 'https://api.themoviedb.org/3',
    API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
    headers: {
        accept: 'application/json',
        Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`
    }
}

// export const fetchMovies = async ({ query }: { query: string }) => {
//     const endpoint = query
//         ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
//         : `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`

//     const response = await fetch(endpoint, {
//         method: 'GET',
//         headers: TMDB_CONFIG.headers
//     })

//     if (!response.ok) {
//         throw new Error('Failed to fetch movies')
//     }

//     const data = await response.json()

//     return data.results
// }

// export const fetchMovies = async ({
//     query,
//     genreIds
// }: {
//     query?: string
//     genreIds?: number[]
// }) => {
//     let endpoint = ''
//     const params = new URLSearchParams()

//     if (query) {
//         // Search theo tên phim
//         endpoint = `${TMDB_CONFIG.BASE_URL}/search/movie`
//         params.append('query', query)
//     } else {
//         // Filter theo thể loại hoặc lấy danh sách phổ biến
//         endpoint = `${TMDB_CONFIG.BASE_URL}/discover/movie`
//         if (genreIds && genreIds.length > 0) {
//             params.append('with_genres', genreIds.join(','))
//         }
//         params.append('sort_by', 'popularity.desc')
//     }

//     const response = await fetch(`${endpoint}?${params.toString()}`, {
//         method: 'GET',
//         headers: TMDB_CONFIG.headers
//     })

//     if (!response.ok) {
//         throw new Error('Failed to fetch movies')
//     }

//     const data = await response.json()
//     return data.results
// }

export const fetchMovies = async ({
    query,
    genreIds
}: {
    query?: string
    genreIds?: number[]
}) => {
    const params = new URLSearchParams()
    let endpoint = ''

    const hasQuery = query && query.trim().length > 0
    const hasGenres = genreIds && genreIds.length > 0

    if (hasQuery) {
        endpoint = `${TMDB_CONFIG.BASE_URL}/search/movie`
        params.append('query', query!)
    } else {
        endpoint = `${TMDB_CONFIG.BASE_URL}/discover/movie`
        if (hasGenres) {
            params.append('with_genres', genreIds!.join(','))
        }
        params.append('sort_by', 'popularity.desc')
    }

    const response = await fetch(`${endpoint}?${params.toString()}`, {
        method: 'GET',
        headers: TMDB_CONFIG.headers
    })

    if (!response.ok) {
        throw new Error('Failed to fetch movies')
    }

    const data = await response.json()

    // Nếu vừa có query và genreIds, lọc ở client
    if (hasQuery && hasGenres) {
        return data.results.filter((movie: any) =>
            movie.genre_ids.some((id: number) => genreIds!.includes(id))
        )
    }

    return data.results
}




export const fetchGenres = async () => {
    const endpoint = `${TMDB_CONFIG.BASE_URL}/genre/movie/list`

    const response = await fetch(endpoint, {
        method: 'GET',
        headers: TMDB_CONFIG.headers
    })

    if (!response.ok) {
        throw new Error('Failed to fetch genres')
    }

    const data = await response.json()
    return data.genres
}

export const fetchMoviesDetails = async (movieId: string): Promise<MovieDetails> => {
    try {
        const res = await fetch(`${TMDB_CONFIG.BASE_URL}/movie/${movieId}?api_key=${TMDB_CONFIG.API_KEY}`,
            {
                method: "GET",
                headers: TMDB_CONFIG.headers,
            }
        )

        if (!res.ok) {
            throw new Error('Failed to fetch movie details!')
        }

        const data = await res.json()
        return data
    } catch (err) {
        console.log(err)
        throw err
    }
}

export const fetchMovieVideos = async (movieId: string): Promise<MovieVideoResponse> => {
    try {
        const res = await fetch(`${TMDB_CONFIG.BASE_URL}/movie/${movieId}/videos?api_key=${TMDB_CONFIG.API_KEY}`,
            {
                method: "GET",
                headers: TMDB_CONFIG.headers,
            }
        )

        if (!res.ok) {
            throw new Error('Failed to fetch movie videos!')
        }

        const data = await res.json()
        return data
    } catch (err) {
        console.log(err)
        throw err
    }
}

export const fetchApiKkPhim = async (moviedId: string): Promise<KKPhimResponse> => {
    try {
        const res = await fetch(`https://phimapi.com/tmdb/movie/${moviedId}`, {
            method: "GET"
        })

        if (!res.ok) {
            throw new Error('Failed to fetch movie embed!')
        }

        const data = await res.json()
        return data
    } catch (err) {
        console.log(err)
        throw err
    }
}

// const url = 'https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc';
