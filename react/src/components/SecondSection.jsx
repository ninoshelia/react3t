import React from 'react'
import "./SecondSection.css"

function SecondSection({ title, text, img, reverse, smallTitle }) {
  return (
    <div className={`section ${reverse ? "reverse" : ""}`}>
      <div className="text">
        <h2>{title}</h2>
        <p>{text}</p>
        <a href="#">LEARN MORE</a>
      </div>
      <img src={img} alt={title} />
    </div>
  );
}

export default SecondSection