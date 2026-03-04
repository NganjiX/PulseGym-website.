import React from "react";
import "./Services.css";
import cardio from "../../Materials/fd3745073afa8eaaed291282712a5cc5.jpg";
import yoga from "../../Materials/943042505269c91839cad94af18caaab.jpg";
import strength from "../../Materials/798d646e8325ace8523995716c048123.jpg";
import hiit from "../../Materials/d433c54aa1157fef810d10a35cd580cd.jpg";
import { FaRunning, FaDumbbell, FaYinYang, FaFire } from "react-icons/fa";

const services = [
  {
    icon: <FaRunning />,
    name: "Cardio",
    image: cardio,
    description:
      "Boost your endurance and burn calories with our high-energy cardio sessions designed for all fitness levels.",
  },
  {
    icon: <FaDumbbell />,
    name: "Strength",
    image: strength,
    description:
      "Build muscle and increase power with our expert-guided strength training programs.",
  },
  {
    icon: <FaYinYang />,
    name: "Yoga",
    image: yoga,
    description:
      "Find your balance and flexibility with our calming yoga classes led by certified instructors.",
  },
  {
    icon: <FaFire />,
    name: "HIIT",
    image: hiit,
    description:
      "Push your limits with high-intensity interval training that maximizes results in minimum time.",
  },
];

const Services = () => {
  return (
    <div className="Services">
      <h2>What we offer</h2>
      <p className="explanation">Tailored programs for every fitness goal.</p>
      <div className="services_control">
        {services.map((service, index) => (
          <div className="services-card" key={index}>
            <div className="services-icon">{service.icon}</div>
            <h3>{service.name}</h3>
            <img src={service.image} alt={service.name} />
            <p>{service.description}</p>
            <button>Join Now</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
