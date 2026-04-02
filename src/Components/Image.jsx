import React from 'react'
import "./css/Image.css"
const Image = (props) => {
    
  return (
    <div className='imgCont'>
      <img className={`img, ${props.className}`} src={props.src} alt="" />
    </div>
  )
}

export default Image
