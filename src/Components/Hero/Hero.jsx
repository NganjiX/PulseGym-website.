import React from "react";
import "./Hero.css";
import hero_img from "../../Materials/8dfd67b65adcabe04381546528ef1203.jpg";

const Hero = () => {
  return (
    <>
      <div className="hero">
        <div className="hero_text">
          <div className="welcome">
            <h1>
              WELCOME TO <span className="title">pulseGym</span>
            </h1>
            <p className="quote">"Join the best gym in town"</p>
            <p>
              Transform your body, elevate your mind. PulseGym is where
              champions are made.
            </p>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <h2>5000+</h2>
              <p>Happy Members</p>
            </div>
            <div className="stat">
              <h2>15+</h2>
              <p>Programs</p>
            </div>
            <div className="stat">
              <h2>10+</h2>
              <p>Years Experience</p>
            </div>
          </div>
          <div className="buttons">
            <button className="button_hero">
              <span className="but">Get Started</span>
            </button>
            <button className="button_hero">
              <span className="but">View Programs</span>
            </button>
          </div>
        </div>
        <div className="hero_img">
          <img src={hero_img} alt="Hero" className="mage" />
        </div>
      </div>
    </>
  );
};

export default Hero;
