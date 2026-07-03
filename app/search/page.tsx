"use client";

import { useState } from "react";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState("");

  const handleSearch = async () => {
    const res = await fetch(`/api/users?username=${encodeURIComponent(query)}`);
    const data = await res.json();
    setResults(JSON.stringify(data));
  };

  return (
    <div>
      <h1>User Search</h1>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Enter username"
      />
      <button onClick={handleSearch}>Search</button>

      <div>{query}</div>
      <div>{results}</div>
    </div>
  );
}
