import React from 'react'
import './Navbar.css'

const Navbar = () => {
  return (
    <nav className="navbar">
        <div className="logo">Sunnyside</div>
        <ul className="navlinks">
            <li>About</li>
            <li>Services</li>
            <li>Projects</li>
            <li className="contactBtn">Contact</li>
        </ul>
    </nav>
  )
}

export default Navbar