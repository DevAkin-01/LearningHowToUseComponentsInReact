import React from 'react'
import './css/Input.css'

const Input = (props) => {
  return (
    <div className="InputCont">
      <label className="InputLabel">{props.label}</label>
      <input 
        className="InputBox"
        type={props.type} 
        placeholder={props.placeholder} 
      />
    </div>
  )
}

export default Input