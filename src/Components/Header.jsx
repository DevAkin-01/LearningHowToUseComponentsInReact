import React, { useContext } from 'react'
import "./css/Header.css"
import Btn from "../Components/Btn"
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../Context/AppContext'

const Header = () => {
    const navigate = useNavigate();
    const { cart } = useContext(AppContext);
    return (
        <header className='headerCont'>
            <section className='mainCont'> 
                <div className='A'>
                    <p onClick={() => navigate("/")} style={{cursor: 'pointer'}}>Toheeb</p>
                </div>

                <div className='B active'>
                    <Btn 
                        onClick={() => navigate("/home")}  
                        style={{backgroundColor:"#f0f0f0", color:"black"}}  
                        className="btn" 
                        text="Home"
                    />
                    <Btn 
                        onClick={() => navigate("/card_description")} 
                        className="btn"  
                        style={{backgroundColor:"#f0f0f0", color:"black"}}  
                        text="Stores"
                    />
                    <div className="search_group">
                        <input className='input1' type="text" placeholder='Search for food' />
                        <Btn 
                            style={{backgroundColor:"orange", color:"black"}}  
                            className="btn"  
                            text="Search"
                        />
                    </div>
                </div>

                <div className='C'> 
                    <div className="cartIcon" onClick={() => navigate("/cart")}>
                        🛒
                        <span className="cartCount">{cart.length}</span>
                    </div>
                    <Btn style={{backgroundColor:"orange", color:"black"}} className="btn" text="Register"/>
                    <Btn style={{backgroundColor:"green", color:"white"}} className="btn" text="Login"/>
                </div>
            </section>
        </header>
    )
};
export default Header 