import React from 'react'


const NavBar = () => {
  let s={
    textDecoration:"none",
    color:"white"
  }
  return (
    <div>
      <nav className='nav-links'>
        <h1 className='logo'>GSH</h1>
        <ul className='hyper-links'>
            <li><a href='#' style={s}>Home</a></li>
            <li><a href='#' style={s}>Services</a></li>
            <li><a href='#' style={s}>About</a></li>
            <li><a href='#' style={s}>Contact</a></li>
        </ul>
      </nav>
    </div>
  )
}

export default NavBar
