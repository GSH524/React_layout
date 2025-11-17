import React from 'react'
import styles from '../styles.module.css'

const Menu = () => {
  return (
    <div className="menu-bar">
        <h2 style={{textAlign:"center",padding:"1rem"}}>Menu Bar</h2>
        <ul className="menu-nav">
          <li><input type='text' className={`${styles.input_style}`} placeholder='Search Item'/></li>
          <li >Voice Assistant</li>
          <li>Suggestions</li>
          <li>Customer Ratings</li>
          <li>Address</li>
        </ul>
      </div>
  )
}

export default Menu
