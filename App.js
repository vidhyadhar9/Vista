import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

//header
const Header = () => {
  return (
    <div className='header'> 
      <div className="logo-container">
        <img  className='logo' src="https://marketplace.canva.com/EAFpeiTrl4c/2/0/1600w/canva-abstract-chef-cooking-restaurant-free-logo-a1RYzvS1EFo.jpg" alt="" />
      </div>
      <div className="navlinks">
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
          <li>Cart</li>
        </ul>
      </div>

    </div>
  )
}



const Restaurant = ()=>{
  return (
    <div className="restaurant">
      <div className="card">
          <img className="res-logo" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/hqilwii7tokkileglhq4" alt="" />
          <h3>Restaurant Name</h3>
          <h4>Cusine</h4>
          <h4>Rating</h4>
      </div>
    </div>
  )
}

//Body
const Body = () => {
  return (
    <div className='body-container'>
      <Restaurant />
      <Restaurant />
      <Restaurant />
      <Restaurant />
      <Restaurant />
      <Restaurant />
      <Restaurant />
    </div>
  )
}


//footer
const Footer = () => {
  return (
    <div>
      <h1>Footer</h1>
    </div>
  )
}

const Applayout = () => {
  return (
    <div>
      <Header />
      <Body />
      <Footer />
    </div>
  )
}

const reactDom = ReactDOM.createRoot(document.getElementById('root'));
reactDom.render(<Applayout/>);