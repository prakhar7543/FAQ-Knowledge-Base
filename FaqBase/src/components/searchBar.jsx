import React from "react";

export default function SearchBar({ searchQuery }) {
  return (
    <div className="searchBar">
      <input
        type="text"
        placeholder="Search FAQ..."
        onChange={(e) => searchQuery(e.target.value)}
      />
    </div>
  );
}
