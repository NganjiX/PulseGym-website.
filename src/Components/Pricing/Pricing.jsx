import React, { useState } from "react";
import "./Pricing.css";
import { FaCheck } from "react-icons/fa";

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <div className="pricing">
      <h2 className="pr-title">Choose your plan</h2>

      <div className="toggler-wrapper">
        <span
          className={`toggler ${!isYearly ? "active" : ""}`}
          onClick={() => setIsYearly(false)}
        >
          Monthly
        </span>
        <span
          className={`toggler ${isYearly ? "active" : ""}`}
          onClick={() => setIsYearly(true)}
        >
          Yearly
        </span>
      </div>

      <div className="container">
        <div className="box-container">
          <div className="box">
            <h3>Basic</h3>
            <div className="price">
              {isYearly ? (
                <>
                  <span>$</span>279
                </>
              ) : (
                <>
                  <span>$</span>29
                </>
              )}
            </div>
            <p className="billing-cycle">
              {isYearly ? "per year" : "per month"}
            </p>
            <div className="list">
              <p className="content">
                <FaCheck className="check-icon" />
                Access to gym floor
              </p>
              <p className="content">
                <FaCheck className="check-icon" />2 group classes per week
              </p>
              <p className="content">
                <FaCheck className="check-icon" />
                Locker room access
              </p>
              <p className="content">
                <FaCheck className="check-icon" />
                Free fitness assessment
              </p>
              <p className="content">
                <FaCheck className="check-icon" />
                Mobile access
              </p>
            </div>
            <br />
            <br />
            <br />

            <a href="#" className="btn">
              Choose Plan
            </a>
          </div>

          <div className="box featured">
            <div className="pricing-badge">Most Popular</div>
            <h3>Pro</h3>
            <div className="price">
              {isYearly ? (
                <>
                  <span>$</span>569
                </>
              ) : (
                <>
                  <span>$</span>59
                </>
              )}
            </div>
            <p className="billing-cycle">
              {isYearly ? "per year" : "per month"}
            </p>
            <div className="list">
              <p className="content">
                <FaCheck className="check-icon" />
                Everything in Basic
              </p>
              <p className="content">
                <FaCheck className="check-icon" />
                Unlimited group classes
              </p>
              <p className="content">
                <FaCheck className="check-icon" />1 personal training
                session/month
              </p>
              <p className="content">
                <FaCheck className="check-icon" />
                Nutrition guidance
              </p>
              <p className="content">
                <FaCheck className="check-icon" />
                Access to sauna & steam room
              </p>
              <p className="content">
                <FaCheck className="check-icon" />
                Priority booking
              </p>
            </div>
            <br />
            <a href="#" className="btn">
              Choose Plan
            </a>
          </div>

          <div className="box">
            <h3>Premium</h3>
            <div className="price">
              {isYearly ? (
                <>
                  <span>$</span>949
                </>
              ) : (
                <>
                  <span>$</span>99
                </>
              )}
            </div>
            <p className="billing-cycle">
              {isYearly ? "per year" : "per month"}
            </p>
            <div className="list">
              <p className="content">
                <FaCheck className="check-icon" />
                Everything in Pro
              </p>
              <p className="content">
                <FaCheck className="check-icon" />
                Unlimited personal training
              </p>
              <p className="content">
                <FaCheck className="check-icon" />
                Custom meal plan
              </p>
              <p className="content">
                <FaCheck className="check-icon" />
                24/7 gym access
              </p>
              <p className="content">
                <FaCheck className="check-icon" />
                Exclusive member lounges
              </p>
              <p className="content">
                <FaCheck className="check-icon" />
                Free PulseGym merchandise
              </p>
              <p className="content">
                <FaCheck className="check-icon" />
                Dedicated fitness coach
              </p>
            </div>
            <a href="#" className="btn">
              Choose Plan
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
