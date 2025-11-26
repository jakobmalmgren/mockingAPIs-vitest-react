import "./App.css";
import { useState } from "react";

import SearchMovie from "./components/SearchMovie/SearchMovie";
import DisplayMovies from "./components/DisplayMovies/DisplayMovies";

function App() {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  return (
    <main>
      <SearchMovie setMovies={setMovies} setError={setError} />
      <DisplayMovies movies={movies} error={error} />
    </main>
  );
}

export default App;
