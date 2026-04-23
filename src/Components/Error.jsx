import React from 'react'
import Btn from './Btn'
import "./css/Error.css"
import { useNavigate } from 'react-router-dom'

const Error = () => {
    const nav = useNavigate()
  return (
    <div className='errCont' >
        <h1 className='errText'>WTF ARE YOU LOOKING FOR 🤬😡👺😤</h1>
      <Btn  className="btn" text="  GO BACK 😡🤬" onClick={()=> nav("/")}/>
    </div>
  )
}

export default Error
