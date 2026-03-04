import React from 'react';
import ReactDOM from 'react-dom/client';
import Hero  from './Components/Hero/Hero';
import NavBar from './Components/NavBar/NavBar';
import Services from './Components/Servic/Services';
import Trainers from './Components/Trainers/Trainers';
import Pricing from './Components/Pricing/Pricing';
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer';
import './index.css'

function App(){
  return(
    <>
    <NavBar />
    <div id="home"><Hero /></div>
    <div id="services"><Services /></div>
    <div id="trainers"><Trainers /></div>
    <div id="pricing"><Pricing /></div>
    <div id="contact"><Contact /></div>
    <br />
    <br />
    <Footer />
</>
  );
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

