import React from "react";
import Blog from "./Assets/Blog.png"

const About = () => {
  return (
    <section class="about py-5 bg-light">
  <div class="container">
    <div class="row align-items-center">
      
      
      <div class="col-md-7">
        <h2 class="fw-bold mb-3">About Our Blog</h2>
        <p class="text-muted">
          Welcome to <strong>Our Blog</strong> – a place where we share insights, stories, and tutorials 
          about technology, coding, design, and creativity. Our mission is to provide meaningful content 
          that helps developers, learners, and readers stay inspired and informed.
        </p>
        <p class="text-muted">
          Whether you’re a beginner looking for coding tips or a professional seeking fresh perspectives, 
          we aim to make learning and exploration easy, engaging, and accessible for everyone.
        </p>
        <a href="/contact" class="btn btn-primary mt-3">Get in Touch</a>
      </div>

      <div class="col-md-5 mb-4 mb-md-0">
        <img src={Blog} alt="About Blog" class="img-fluid rounded shadow"/>
      </div>
      
    </div>
  </div>
</section>

  );
};

export default About;
