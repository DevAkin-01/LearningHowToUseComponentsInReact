import React, { useEffect, useState } from 'react'
import "../Components/css/Description.css"
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'
const Description = () => {
  const nav = useNavigate();
  const [Detail, setDetail]=useState([])
  const {id} = useParams()
  const fetchDetailApi = async ()=>{
    try {
      const res = await axios.get(`https://api.escuelajs.co/api/v1/products/${id}`)
      console.log(res.data)
      setDetail(res.data)
    } catch (err) {
      
    }
  }

  useEffect(()=>{
    fetchDetailApi()
  },[])
  return (
    <div>
      <section className='Dcont'>
        <div className='FirstDcont'>
           <div className='DfirstSec'>
              <h2>Designed by TOHEEB</h2>
              <p>☆ 4.5 (89 reviews)</p>
           </div>
           <div className='DfirstSec2'>
            <div className='cu'>＜</div>
             <img  className='Dimg' src={Detail.images?.[0]} />
             <div className='cu'>＞</div>
           </div>
        </div>
        <div className='SecondDcont'>
           <div className='SecondDcont1'>
            <h1>{Detail.title}</h1>
            <p>{Detail.id}</p>
            <p>{Detail.description}</p>
            <p>Test</p>
          </div> 
        <div className="RightMiddle">
            <p>Price</p>
            <h1>${Detail.price}</h1>
            <p>COLOR</p>
            <select name="" id="color-select">
              <option value="green">GREEN</option>
              <option value="blue">BLUE</option>
              <option value="orange">ORANGE</option>
              <option value="purple">PURPLE</option>
            </select>
            <p>QUANTITY</p>
            <div className="quantity">
              <select name="" id="quantity-select">
                <option value="one">01</option>
                <option value="two">02</option>
                <option value="three">03</option>
                <option value="four">04</option>
                <option value="five">05</option>
              </select>
              <button onClick={()=> nav("/Cart")} className="button">ADD TO CART</button>
            </div>
          </div>

           <nav className="RightBottom">
            <ul>
              <li>DETAILS</li>
              <li>DELIVERY</li>
              <li>RETURN</li>
            </ul>
          </nav>

        </div>
      </section>
    </div>
  )
}

export default Description
