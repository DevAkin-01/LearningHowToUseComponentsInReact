import React from 'react'
import Btn from './Btn'
import "./css/Btn.css" 
import "./css/Header.css"
// import 
const Header = (props) => {
  return (
    <header className='HeaderCont'>
      <div className='HtitleCont'>
        <p className='Htext'>{props.title}</p>
      </div>
      <ul className='Hlist'>
        <li className='Hli'>{props.hometext}</li>
        <li className='Hli'>{props.AboutText}</li>
      </ul>
      <div className='HbtnCont'>
        <Btn className="btn" text="log in"/>
        <Btn className="btn" text="Sign up"/>
      </div>
    </header>
  )
}

export default Header
