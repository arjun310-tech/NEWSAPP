import { useState } from "react";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() === "") {
      setError("");
      return;
    }
    setError(""); // clear error
    onSearch(query);
  };

  return (
    <div className="search">
      <form onSubmit={handleSubmit} className="search-bar">
        <input
          type="text"
          placeholder="Search news..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
      {/* <center> */}
      {error && <p>{error}</p>}
      {/* </center> */}
    </div>
  );
}

export default SearchBar;
