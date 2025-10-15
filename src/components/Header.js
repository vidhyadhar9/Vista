//header
import React from 'react'
import {Link} from 'react-router-dom'
import '../../index.css';

const Header = () => {
  return (
    <div className='header'> 
      <div className="logo-container">
        <img  className='logo' src="https://marketplace.canva.com/EAFpeiTrl4c/2/0/1600w/canva-abstract-chef-cooking-restaurant-free-logo-a1RYzvS1EFo.jpg" alt="" />
      </div>
      <div className="navlinks">
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/contact">Contact Us</Link></li>
          <li><Link to="/cart">Cart</Link></li>
        </ul>
      </div>

    </div>
  )
}


export default Header;