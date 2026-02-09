// export default function MovieCard({ movie }) {
//   return (
//     <div className="bg-white shadow-lg rounded-lg overflow-hidden m-4 w-64 hover:scale-105 transition-transform">
//       <img
//         src={movie.Poster !== "N/A" ? movie.Poster : "/images/default.png"}
//         alt={movie.Title}
//         className="w-full h-80 object-cover"
//       />
//       <div className="p-4">
//         <h2 className="font-bold text-lg mb-2">{movie.Title}</h2>
//         <p className="text-gray-600 text-sm">{movie.Year}</p>
//       </div>
//     </div>
//   );
// }

export default function MovieCard({ movie }) {
  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden m-4 w-64 hover:scale-105 transition-transform">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "/images/default.png"}
        alt={`${movie.Title} movie poster`}
        className="w-full h-80 object-cover"
      />
      <div className="p-4">
        <h2 className="font-bold text-lg mb-2">{movie.Title}</h2>
        <p className="text-gray-600 text-sm">{movie.Year}</p>
      </div>
    </div>
  );
}
