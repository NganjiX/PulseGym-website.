import React from 'react'
import './Trainers.css'
import Miller from '../../Materials/8522b339f4f97982a48626cf0e03ef43.jpg'
import david from '../../Materials/6aa76cca9f2a4ce7458902851b89e1b0.jpg'
import johnson from '../../Materials/3a8a6f5d98b94f0241af89fb52caadfb.jpg'
import jennifer from '../../Materials/e0af7cfa99d29db0b6b7279734e95b9d.jpg'

const Trainers = () => {
  return (
    <div className="trainers">
      <h2 className="title">Meet Our Trainers</h2>
      <div className="trainers-control">
        <div className="train-card">
          <img src={johnson} alt="" className="image" />
          <p className="train-name">Liam Johnson</p>
          <p>
            Head Strength Coach 10+ years experience | Specializes in
            powerlifting
          </p>
          <button className="buts">Book a Session</button>
        </div>
        <div className="train-card">
          <img src={Miller} alt="" className="image" />
          <p className="train-name">Alex Miller</p>
          <p>
            Cardio & HIIT Trainer 8+ years experience | Specializes in fat loss
          </p>
          <button className="buts">Book a Session</button>
        </div>
        <div className="train-card">
          <img src={jennifer} alt="" className="image" />
          <p className="train-name">Jennifer Brown</p>
          <p>
            Yoga & Wellness Instructor | 7+ years | Flexibility, mindfulness &
            stress relief
          </p>
          <button className="buts">Book a Session</button>
        </div>
        <div className="train-card">
          <img src={david} alt="" className="image" />
          <p className="train-name">Luther David</p>
          <p>
            Personal Training Coach | 12+ years | Body transformation &
            nutrition
          </p>
          <button className="buts">Book a Session</button>
        </div>
      </div>
    </div>
  );
}

export default Trainers