// const API_KEY = "e8478fed";

// export async function searchMovies(query, page = 1) {
//   const res = await fetch(
//     `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}&page=${page}`
//   );

//   const data = await res.json();

//   return {
//     movies: data.Search || [],
//     totalResults: Number(data.totalResults || 0),
//     page,
//   };
// }

// export async function fetchMovie(id) {
//   const res = await fetch(
//     `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`
//   );

//   return await res.json();
// }


// lib/fetchMovie.js

const API_KEY = "e8478fed"; // your OMDb key

export async function searchMovies(search, page = 1, year = "", type = "") {
  const params = new URLSearchParams({
    apikey: API_KEY,
    s: search,
    page: page.toString(),
  });

  if (year) params.append("y", year);
  if (type) params.append("type", type);

  const res = await fetch(`https://www.omdbapi.com/?${params.toString()}`);
  const data = await res.json();

  return {
    movies: data.Search || [],
    totalResults: Number(data.totalResults || 0),
  };
}

export async function fetchMovie(id) {
  const res = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`
  );
  return await res.json();
}
