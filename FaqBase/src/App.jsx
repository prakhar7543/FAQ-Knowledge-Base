import React, { useEffect, useState } from "react";
import data from "./data/manualData.json";
import FaqItem from "./components/faqItem";
import FaqLists from "./components/faqList";
import SearchBar from "./components/searchBar";
import "./App.css";

function App() {
  let [search, setSearch] = useState("");
  // let [list, setList] = useState([]);
  // let [item, setItem] = useState("");

  let filtered = [];
  if (search.trim() === "") {
    filtered = data.faqs;
  } else {
    filtered = data.faqs.filter((x) => {
      return x.question.toLowerCase().includes(search.toLowerCase());
    });
  }

  return (
    <div className="appContainer">
      <h1 style={{ marginTop: "unset", fontWeight: 500, marginBottom: "20px" }}>
        FAQ / Knowledge Base
      </h1>
      <div className="mainContent">
        <SearchBar searchQuery={setSearch} />

       <FaqLists list={filtered} />

        {/* {search && <FaqItem />} */}
      </div>
    </div>
  );
}

export default App;
