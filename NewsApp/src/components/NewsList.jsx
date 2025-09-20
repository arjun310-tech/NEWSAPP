import React from "react";
import NewsCard from "./NewsCard";

function NewsList({ articles }) {
  return (
    <div className="news-list">
      {articles.length > 0 ? (
        articles.map((news, index) => (
          <NewsCard
            key={index}
            title={news.title}
            description={news.description}
            image={news.urlToImage}
            link={news.url}
          />
        ))
      ) : (
        <p>No news available</p>
      )}
    </div>
  );
}

export default NewsList;
