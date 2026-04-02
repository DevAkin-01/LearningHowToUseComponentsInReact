import React from 'react'
import './css/Navigations.css'

const Nav = (props) => {
  return (
    <nav className="NavCont">
      <div className="Logo">{props.logoText}</div>
      <ul className="NavList">
        <li>{props.link1}</li>
        <li>{props.link2}</li>
        <li>{props.link3}</li>
      </ul>
      <div className="NavRight">
        {props.rightText}
      </div>
    </nav>
  )
}

export default Nav