import React from 'react'
import "./css/Card.css"
const Card = (props) => {
  return (
    <div className='CardCont'>
        <img src="" alt="" />
      <h2 className='CardTitle'>{props.title}</h2>
      <p className='CardP'>{props.text}</p>
    </div>
  )
}

export default Card
