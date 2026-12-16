
import React, { useState } from "react";
import "../styles/SearchBar.css";

function SearchBar() {
  const [search, setSearch] = useState("");

  return (
    <div className="search-container">
      <span>🔍</span>

      <input
        type="text"
        placeholder="Search your favourite food..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button>⚙️</button>
    </div>
  );
}

export default SearchBar;
