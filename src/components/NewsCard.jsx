import React from "react";

function NewsCard({ title, description, image, link }) {
  return (
    <div className="news-card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
      <a href={link} target="_blank" rel="noreferrer">
        Read More →
      </a>
    </div>
  );
}

export default NewsCard;
