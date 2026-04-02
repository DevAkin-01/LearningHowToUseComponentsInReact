
import React from 'react';
import './css/Footer.css';

const Footer = (props) => {
  return (
    <footer className="FooterCont">
      <p className="FooterText">{props.companyName}</p>
      <ul className="FooterLinks">
        <li>Privacy Policy</li>
        <li>Terms of Service</li>
      </ul>
    </footer>
  );
};

export default Footer;