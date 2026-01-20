import React from 'react'
import './style1.css'

function Main() {
  return (
    <div>
      <div className='Main'>
        <div className='sub1'>
          <div><h1>GOOD food MENU</h1></div>
          <div className='ss'><ul className='u'>
            <li><a href="#home">Home</a></li>

            <li><a href="#menu">Menu</a></li>
            <li><a href="#contact">Contact us</a></li>

          </ul></div>
        </div>
        <div className='iimg'>
          <div >
            <img src='385736.jpg' height={700} width={1500}></img>
          </div >
          <div><h1>GOOD food MENU</h1></div>
        </div>
      </div>
    </div>
  )
}

export default Main
