import React from "react";
import "./Footer.css";
import logo from "../../Materials/download (7).png";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="footer">
      <div className="cov">
        <div className="cov1">
          <div className="first">
            <div className="footer-brand">
              <img src={logo} alt="PulseGym Logo" className="logo-footer" />
            </div>
            <div className="social-links">
              <ul>
                <li>
                  <a href="#">
                    <FaFacebookF className="social-icon" />
                    PulseGym Official
                  </a>
                </li>
                <li>
                  <a href="#">
                    <FaInstagram className="social-icon" />
                    @PulseGymFitness
                  </a>
                </li>
                <li>
                  <a href="#">
                    <FaTwitter className="social-icon" />
                    @PulseGymHQ
                  </a>
                </li>
                <li>
                  <a href="#">
                    <FaYoutube className="social-icon" />
                    PulseGym Official
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="second">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#services">Services</a>
              </li>
              <li>
                <a href="#trainers">Trainers</a>
              </li>
              <li>
                <a href="#pricing">Pricing</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>

          <div className="third">
            <h4>Support</h4>
            <ul>
              <li>
                <a href="#">FAQ</a>
              </li>
              <li>
                <a href="#">Privacy Policy</a>
              </li>
              <li>
                <a href="#">Terms & Conditions</a>
              </li>
              <li>
                <a href="#">Refund Policy</a>
              </li>
              <li>
                <a href="#">Help Center</a>
              </li>
            </ul>
          </div>

          <div className="fourth">
            <h4>Contact Us</h4>
            <ul>
              <li>123 PulseGym Street, Fitness City</li>
              <li>+1 (800) 785-7346</li>
              <li>hello@pulsegym.com</li>
              <li>Mon–Fri: 5:00 AM – 11:00 PM</li>
              <li>Sat: 6:00 AM – 10:00 PM</li>
              <li>Sun: 8:00 AM – 8:00 PM</li>
            </ul>
          </div>
        </div>

        <div className="cov2">
          <div className="footer-bottom">
            <p>© 2026 PulseGym. All Rights Reserved.</p>
            <p>Designed with 💪 by PulseGym Team</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
