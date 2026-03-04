import React from "react";
import "./Contact.css";
import { FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import man from "../../Materials/13e55a201dccf614c1238e46fa6da3e2-removebg-preview.png";
import woman from "../../Materials/d5653061437fae6e90955165448e34aa-removebg-preview.png";

const Contact = () => {
  return (
    <div className="contact">
      <div className="head">
        <h1>Start your journey</h1>
        <p>
          Whether you're just starting out or pushing to the next level,
          PulseGym is here to support every step of your fitness journey. Reach
          out to us and our team will get back to you within 24 hours.
        </p>
      </div>

      <div className="contact-container">
        <div className="left">
          <h1 className="headl">Let's build your best self together</h1>

          <div className="info-item">
            <FaMapMarkerAlt className="check-icon" />
            <div>
              <span>Location</span>
              <p>123 PulseGym Street, Fitness City, FC 10001</p>
              <p>
                Easily accessible by public transport with free parking
                available.
              </p>
            </div>
          </div>

          <div className="info-item">
            <span className="emoji">📞</span>
            <div>
              <span>Phone</span>
              <p>+1 (800) 785-7346</p>
              <p>Available Monday–Saturday, 7:00 AM – 9:00 PM.</p>
            </div>
          </div>

          <div className="info-item">
            <FaEnvelope className="check-icon" />
            <div>
              <span>Email</span>
              <p>hello@pulsegym.com</p>
              <p>We'll respond within 24 hours.</p>
            </div>
          </div>

          <div className="info-item">
            <span className="emoji">🕐</span>
            <div>
              <span>Opening Hours</span>
              <p>Monday – Friday: 5:00 AM – 11:00 PM</p>
              <p>
                Saturday: 6:00 AM – 10:00 PM &nbsp;|&nbsp; Sunday: 8:00 AM –
                8:00 PM
              </p>
            </div>
          </div>
        </div>

        <div className="right">
          <div className="sec">
            <img src={woman} alt="woman" />
          </div>

          <div className="realf">
            <form action="" className="form">
              <h1 className="headf">Book an appointment</h1>

              <div className="row">
                <div className="group">
                  <label>First Name</label>
                  <input type="text" placeholder="John" />
                </div>
                <div className="group">
                  <label>Last Name</label>
                  <input type="text" placeholder="Smith" />
                </div>
              </div>

              <div className="row">
                <div className="group">
                  <label>Email Address</label>
                  <input type="email" placeholder="e.g. johnsmith@gmail.com" />
                </div>
                <div className="group">
                  <label>Contact Number</label>
                  <input type="tel" placeholder="e.g. +1 (800) 123-4567" />
                </div>
              </div>

              <label>Membership Plan</label>
              <select>
                <option value="">Select your membership plan</option>
                <option value="basic">Basic</option>
                <option value="pro">Pro</option>
                <option value="premium">Premium</option>
              </select>

              <label>Preferred Start Date</label>
              <input type="date" />

              <label>How did you hear about us?</label>
              <select>
                <option value="">Select an option</option>
                <option value="google">Google</option>
                <option value="youtube">YouTube</option>
                <option value="facebook">Facebook</option>
                <option value="linkedin">LinkedIn</option>
                <option value="family">Family</option>
                <option value="friends">Friends</option>
                <option value="other">Other</option>
              </select>

              <label>Additional Notes</label>
              <textarea
                rows={5}
                placeholder="Any questions or special requirements?"
              ></textarea>

              <button type="submit">Begin My Transformation</button>
            </form>
          </div>

          <div className="img">
            <img src={man} alt="man" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
