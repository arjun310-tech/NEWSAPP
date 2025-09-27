import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import NewsList from "./components/NewsList";
import Pagination from "./components/Pagination";
import "./App.css";
import SearchBar from "./components/SearchBar.";

function App() {
  const [category, setCategory] = useState("technology");
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [isSearchMode, setIsSearchMode] = useState(false);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  // const API_KEY = "37e46dd3c6d4486fa44a11ba367ef3dc";
  const API_KEY = "98e95e9d49bc4a8d70aad0ffa8576d56";
  const pageSize = 8;

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      try {
        let url = "";

        if (isSearchMode && query) {
          // 👉 Search mode
          url = `https://gnews.io/api/v4/search?q=${query}&page=${page}&pageSize=${pageSize}&apikey=${API_KEY}`;
          // url = `https://newsapi.org/v2/everything?q=${query}&page=${page}&pageSize=${pageSize}&apiKey=${API_KEY}`;
        } else {
          // 👉 Category mode
          url = `https://gnews.io/api/v4/top-headlines?category=general&page=${page}&pageSize=${pageSize}&apikey=${API_KEY}`;
          // url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&page=${page}&pageSize=${pageSize}&apiKey=${API_KEY}`;
        }

        const res = await fetch(url);
        const data = await res.json();
        console.log(data.articles);

        setArticles(data.articles || []);
        setTotalResults(data.totalResults || 0);
      } catch (error) {
        console.error("Error fetching news:", error);
      }
      setLoading(false);
    };

    fetchNews();
  }, [category, query, page, isSearchMode]);

  const handleSearch = (searchQuery) => {
    setQuery(searchQuery);
    setIsSearchMode(true); // enable search mode
    setPage(1);
  };

  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory);
    setIsSearchMode(false); // disable search mode
    setQuery("");
    setPage(1);
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  return (
    <div className="app">
      <Navbar setCategory={handleCategoryChange} />
      <SearchBar onSearch={handleSearch} />
      <h2>
        {isSearchMode && query
          ? `${query.charAt(0).toUpperCase() + query.slice(1)} News`
          : `${category.charAt(0).toUpperCase() + category.slice(1)} News`}
      </h2>

      {loading ? <p>Loading...</p> : <NewsList articles={articles} />}

      <Pagination
        page={page}
        totalResults={totalResults}
        pageSize={pageSize}
        onPageChange={handlePageChange}
      />
    </div>
  );
}

export default App;
