import React from 'react'
import "./css/Hero.css"
import Btn from './Btn'
import { useNavigate } from 'react-router-dom'

const Hero = () => {
  const navigate = useNavigate()
  return (
    <div className='HeroCont'>
      <section className='heroMain'>
        <div className='heroMainLeft'>
        <div className='heroText'>
            <p>Make healthy <br />
            life with fresh <br />
            grocerry</p>
        </div>

        <div>
            <  Btn  onClick={()=> navigate("/shop now")} style={{backgroundColor:"black", color:"white",height:"8vh",borderRadius:"5px", width:"40%",margingTop:"20px"}} className="btn" text="Shop Now"/>
        </div>
        </div>

        <div className='heroMainRight'>
          <img src="" alt="" />
        </div>
      </section>
    
    </div>
  )
}

export default Hero
