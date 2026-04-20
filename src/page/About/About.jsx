import React, { useEffect, useState } from "react";
import "./About.css";

function About() {
  const [aboutImage, setAboutImage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImage = async () => {
      try {
        // هنا ممكن تختاري category معين بدل منتج واحد
        const res = await fetch("https://dummyjson.com/products/category/furniture");
        const data = await res.json();
        // ناخد أول صورة من أول منتج في الـ category
        setAboutImage(data.products[0].images[0]);
        setLoading(false);
      } catch (error) {
        console.error(error);
      }
    };
    fetchImage();
  }, []);

  return (
    <div className="about-container">
      <section className="about-hero">
        <div className="about-content">
          <h1 className="about-title">About eCommerce</h1>
          <p className="about-text">
            Welcome to <span className="highlight">eCommerce Online Store</span> — 
            your trusted destination for quality products and a seamless shopping experience.
          </p>
          <p className="about-text">
            Our mission is to connect customers with the best deals and latest trends 
            while keeping customer satisfaction at the heart of everything we do.
          </p>
        </div>

        <div className="about-image">
          {loading ? (
            <p>Loading image...</p>
          ) : (
            <img src={aboutImage} alt="About eCommerce" />
          )}
        </div>
      </section>

      <section className="about-values">
        <div className="value-card">
          <h3>Quality</h3>
          <p>We ensure top-notch products from trusted brands.</p>
        </div>
        <div className="value-card">
          <h3>Trust</h3>
          <p>Your satisfaction and security are our priorities.</p>
        </div>
        <div className="value-card">
          <h3>Innovation</h3>
          <p>We constantly evolve to bring you the best experience.</p>
        </div>
      </section>
    </div>
  );
}

export default About;
