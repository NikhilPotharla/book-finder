import React from "react";

export default function BookCard({ book }) {
  const coverId = book.cover_i;
  const coverUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : "https://via.placeholder.com/200x300?text=No+Cover";

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">
      <img
        src={coverUrl}
        alt={book.title}
        className="w-full h-64 object-cover"
      />
      <div className="p-5">
        <h2 className="text-lg font-bold text-indigo-700 truncate">
          {book.title}
        </h2>
        <p className="text-sm text-gray-600 mt-1">
          {book.author_name ? book.author_name.join(", ") : "Unknown Author"}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          First Published: {book.first_publish_year || "N/A"}
        </p>
        <a
          href={`https://openlibrary.org${book.key}`}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-block px-5 py-2 bg-gradient-to-r from-green-400 to-green-600 text-white rounded-full shadow-md hover:scale-105 transition-transform"
        >
          View More
        </a>
      </div>
    </div>
  );
}
