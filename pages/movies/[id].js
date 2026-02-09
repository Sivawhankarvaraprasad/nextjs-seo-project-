import Head from "next/head";
import { fetchMovie } from "../../lib/fetchMovie";
import MovieStats from "../../components/MovieStats";
// import '../../styles/globals.css';
export async function getServerSideProps({ params }) {
  const movie = await fetchMovie(params.id);
  return { props: { movie } };
}

export default function MoviePage({ movie }) {
  if (!movie) return <p className="text-center mt-10">Movie not found.</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <Head>
        <title>{movie.Title} | My Movie Site</title>
        <meta name="description" content={movie.Plot} />
        <meta property="og:title" content={movie.Title} />
        <meta property="og:description" content={movie.Plot} />
        <meta property="og:image" content={movie.Poster} />
      </Head>

      <MovieStats movie={movie} />
    </div>
  );
}
