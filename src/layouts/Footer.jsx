import React from 'react'

const Footer = () => {
  let style={
    color:"white",
    background: "transparent",
    textAlign:"center",
    height:"3rem",
    padding:"0.6rem"
  }
  return (
    <div style={{border:"2px solid orange"}}>
      <h2 style={style}>@2025. GSH-Website &copy;</h2>
    </div>
  )
}

export default Footer
