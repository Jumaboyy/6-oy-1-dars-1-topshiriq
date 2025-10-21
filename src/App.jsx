import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import img1 from "./assets/img1.svg"
import img2 from "./assets/img2.svg"
import img3 from "./assets/img3.svg"
function App() {

  return (
    <>
      <div className='div container'>
        <div className='div1'>
          <div>
            <img src={img1} alt="" />
          </div>
          <h1>Sedans</h1>
          <p>Choose a sedan for its affordability and excellent fuel economy. Ideal for cruising in the city or on your next road trip.</p>
          <div>
            <button className='btn1'>Learn More</button>
          </div>
        </div>
        <div className='div2'>
          <div>
            <img src={img2} alt="" />
          </div>
          <h1>SUVs</h1>
          <p>Take an SUV for its spacious interior, power, and versatility. Perfect for your next family vacation and off-road adventures.</p>
          <div>
            <button className='btn2'>Learn More</button>
          </div>
        </div>
        <div className='div3'>
          <div>
            <img src={img3} alt="" />
          </div>
          <h1>Luxury</h1>
          <p>Cruise in the best car brands without the bloated prices. Enjoy the enhanced comfort of a luxury rental and arrive in style. </p>
          <div>
            <button className='btn3'>Learn More</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
