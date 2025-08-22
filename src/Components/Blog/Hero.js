import React from "react";
import technology from "./Assets/technology.jpg";
import images from "./Assets/images.jpg"
import content from"./Assets/content.jpg"

const Hero = () => {
  return (
    <section classNameName="hero d-flex align-items-center justify-content-center text-center">
      <div id="carouselExample" className="carousel slide">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src={technology} className="d-block w-70" alt="..."/>
    </div>
    <div className="carousel-item">
      <img src={images} className="d-block w-70" alt="..."/>
    </div>
    <div className="carousel-item">
      <img src={content} className="d-block w-70" alt="..."/>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
    </section>
  );
};

export default Hero;
