import MovieCard from "../MovieCard/MovieCard";

// function DisplayMovies(props) {
//   const { movies } = props;
//   console.log("movvirs", movies);

//   const movieCardComponents = movies.map((movie) => {
//     return <MovieCard movie={movie} key={movie.imdbID} />;
//   });

//   //   return <section>{movieCardComponents}</section>;
//   return (
//     <section>
//       {movies.length > 0 ? movieCardComponents : <p>Inga filmer finns</p>}
//     </section>
//   );
// }
function DisplayMovies({ movies = [], error }) {
  console.log("moviies", movies);

  const movieCardComponents = movies.map((movie) => (
    <MovieCard movie={movie} key={movie.imdbID} />
  ));

  return (
    <section>
      <div>{movieCardComponents}</div>
      <div>{error}</div>
    </section>
  );
}

export default DisplayMovies;
