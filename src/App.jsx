import React from 'react'
import './index.css'
import NavBar from './layouts/NavBar'
import Footer from './layouts/Footer'
import Content from './layouts/Content'
import SideBar from './layouts/SideBar'
import Menu from './layouts/Menu'

const App = () => {
  return (
    <>
    <NavBar/>
    <div className='layout'>
    <SideBar/>
    <Content/>
    <Menu/>
    </div>
    <Footer/>
    </>
  )
}

export default App
