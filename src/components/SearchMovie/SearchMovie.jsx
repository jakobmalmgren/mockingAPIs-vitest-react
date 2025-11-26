import { useState } from "react";

function SearchMovie(props) {
  const [query, setQuery] = useState("");
  const { setMovies, setError } = props;

  function handleInput(event) {
    setQuery(event.target.value);
    setError("");
  }

  async function handleClick() {
    const URL = "http://www.omdbapi.com/?apikey=37fe945a";
    const response = await fetch(`${URL}&s=${query}`);

    const data = await response.json();
    if (data.Response === "False") {
      setError("för många obj");
    }
    console.log("daaataa", data);
    setMovies(data.Search);
  }

  return (
    <section>
      <label htmlFor="search">Film</label>
      <input
        type="text"
        data-testid="search"
        id="search"
        onKeyUp={handleInput}
      />
      <button onClick={handleClick}>Sök film</button>
    </section>
  );
}

export default SearchMovie;
