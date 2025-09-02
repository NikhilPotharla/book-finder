import React, { useState } from "react";
import { motion } from "framer-motion";
import BookCard from "./components/BookCard";

export default function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchBooks = async (e) => {
    e.preventDefault();
    if (!query) return;
    setLoading(true);
    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?title=${query}`
      );
      const data = await res.json();
      setBooks(data.docs);
    } catch (err) {
      console.error("Error fetching books:", err);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center">
      {/* Header */}
      <header className="w-full bg-white/50 backdrop-blur-lg shadow-md py-5 mb-6 sticky top-0">
        <h1 className="text-4xl font-extrabold text-center text-indigo-700 drop-shadow-lg">
          📚 Book Finder
        </h1>
      </header>

      {/* Search Bar */}
      <form
        onSubmit={searchBooks}
        className="flex items-center gap-3 w-full max-w-xl px-4"
      >
        <input
          type="text"
          placeholder="🔎 Search for books..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 px-5 py-3 rounded-full border border-gray-300 shadow-md focus:outline-none focus:ring-4 focus:ring-indigo-300 text-lg"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-full shadow-lg hover:scale-105 transition-transform"
        >
          Search
        </button>
      </form>

      {/* Loader */}
      {loading && (
        <p className="mt-6 text-lg font-medium text-indigo-700 animate-pulse">
          Fetching books...
        </p>
      )}

      {/* Book Grid */}
      <motion.div
        layout
        className="grid gap-8 px-6 mt-8 w-full sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
      >
        {books.length > 0 ? (
          books.map((book, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <BookCard book={book} />
            </motion.div>
          ))
        ) : (
          !loading && (
            <p className="col-span-full text-center text-gray-600 text-lg mt-10">
              Start typing a title to discover books 📖
            </p>
          )
        )}
      </motion.div>
    </div>
  );
}
