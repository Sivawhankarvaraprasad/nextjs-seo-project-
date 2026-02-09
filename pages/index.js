// import Head from "next/head";
// import Link from "next/link";
// import { searchMovies } from "../lib/fetchMovie";

// export async function getServerSideProps({ query }) {
//   const page = Number(query.page || 1);
//   const search = query.search || "batman";

//   const { movies, totalResults } = await searchMovies(search, page);
// //    var ds="action";
// //    var dt=2025;
//   return {
//     props: {
//       movies,
//       page,
//       totalPages: Math.ceil(totalResults / 10),
//       search,
//     },
//   };
// }

// export default function Home({ movies, page, totalPages, search }) {
//   return (
//     <>
    
//       <Head>
//         <title>{search} Movies | SEO Movies</title>
//         <meta
//           name="description"
//           content={`Browse ${search} movies – page ${page}`}
//         />
//       </Head>
//       <form method="GET" className="filter-form">
//     <input
//     type="text"
//     name="search"
//     placeholder="Search movies..."
//     defaultValue={search}
//   />

//   <select name="type">
//     <option value="">All</option>
//     <option value="movie">Movies</option>
//     <option value="series">Series</option>
//   </select>

//   <select name="year" >
//     <option value="">Any Year</option>
//     <option value="2024">2024</option>
//     <option value="2023">2023</option>
//     <option value="2022">2022</option>
//   </select>

//   <button type="submit">Search</button>
// </form>

  
//       <h1 className="text-3xl font-bold mb-6">
//         {search} Movies (Page {page})
//       </h1>

//       {/* 🎬 MOVIE GRID */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//         {movies.map((movie) => (
//           <Link
//             key={movie.imdbID}
//             href={`/movies/${movie.imdbID}`}
//             className="block"
//           >
//             <div className="bg-white p-4 rounded shadow hover:shadow-lg transition">
//               <img
//                 src={
//                   movie.Poster !== "N/A"
//                     ? movie.Poster
//                     : "/images/default.png"
//                 }
//                 alt={movie.Title}
//                 className="w-full h-64 object-cover rounded"
//               />
//               <h2 className="mt-2 font-semibold">{movie.Title}</h2>
//               <p className="text-sm text-gray-500">{movie.Year}</p>
//             </div>
//           </Link>
//         ))}
//       </div>

//       {/* ⏭ PAGINATION */}
//       <div className="flex justify-between mt-8">
//         {page > 1 && (
//           <Link href={`/?search=${search}&page=${page - 1}`}>
//             <button>← Previous</button>
//           </Link>
//         )}

//         {page < totalPages && (
//           <Link href={`/?search=${search}&page=${page + 1}`}>
//             <button>Next →</button>
//           </Link>
//         )}
//       </div>
//     </>
//   );
// }

import Head from "next/head";
import Link from "next/link";
import { searchMovies } from "../lib/fetchMovie";

export async function getServerSideProps({ query }) {
  const page = Number(query.page || 1);
  const search = query.search || "batman";
  const year = query.year || "";
  const type = query.type || "";

  const { movies, totalResults } = await searchMovies(
    search,
    page,
    year,
    type
  );

  return {
    props: {
      movies,
      page,
      totalPages: Math.ceil(totalResults / 10),
      search,
      year,
      type,
    },
  };
}

export default function Home({
  movies,
  page,
  totalPages,
  search,
  year,
  type,
}) {
  return (
    <>
      <Head>
        <title>{search} Movies | SEO Movies</title>
        <meta
          name="description"
          content={`Browse ${search} movies ${
            year ? "from " + year : ""
          } – page ${page}`}
        />
      </Head>

      {/* 🔍 FILTER FORM */}
      <form method="GET" className="filter-form">
        <input
          type="text"
          name="search"
          placeholder="Search movies..."
          defaultValue={search}
        />

        <select name="type" defaultValue={type}>
          <option value="">All</option>
          <option value="movie">Movies</option>
          <option value="series">Series</option>
        </select>

        <select name="year" defaultValue={year}>
          <option value="">Any Year</option>
          <option value="2024">2024</option>
          <option value="2023">2023</option>
          <option value="2022">2022</option>
        </select>

        <button type="submit">Search</button>
      </form>

      <h1 className="page-title">
        {search} Results {year && `(${year})`} – Page {page}
      </h1>

      {/* 🎬 MOVIE GRID */}
      <div className="movie-grid">
        {movies.map((movie) => (
          <Link key={movie.imdbID} href={`/movies/${movie.imdbID}`}>
            <div className="movie-card">
              <img
                src={
                  movie.Poster !== "N/A"
                    ? movie.Poster
                    : "/images/default.png"
                }
                alt={movie.Title}
              />
              <h2>{movie.Title}</h2>
              <p>{movie.Year}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* ⏭ PAGINATION */}
      <div className="pagination">
        {page > 1 && (
          <Link
            href={`/?search=${search}&year=${year}&type=${type}&page=${
              page - 1
            }`}
          >
            ← Previous
          </Link>
        )}

        {page < totalPages && (
          <Link
            href={`/?search=${search}&year=${year}&type=${type}&page=${
              page + 1
            }`}
          >
            Next →
          </Link>
        )}
      </div>
    </>
  );
}
// import MovieSearch from "../components/MovieSearch";
// import MovieCard from "../components/MovieCard";
// import Link from "next/link";

// export default function Home({ movies = [] }) {
//   return (
//     <>
//       <MovieSearch />

//       <div className="movie-grid">
//         {movies.map((movie) => (
//           <Link key={movie.imdbID} href={`/movies/${movie.imdbID}`}>
//             <MovieCard movie={movie} />
//           </Link>
//         ))}
//       </div>
//     </>
//   );
// }
