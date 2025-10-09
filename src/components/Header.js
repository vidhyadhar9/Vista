//header
import React from 'react'
import '../../index.css';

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


export default Header;