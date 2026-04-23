
 import React, { useState, useEffect } from 'react'
import axios from 'axios';
import "./css/Card.css"
import AllProducts from './Allproduct';

const Card = () => {
    const [manBtn, setManBtn] = useState(false);
    const [womanBtn, setWomanBtn] = useState(false);
    const [clothBtn, setClothBtn] = useState(false);
    const [allBtn, setAllBtn] = useState(true);

    const [allProducts, setAllProducts] = useState([])

    const everything = () => {
        setAllBtn(true);
        setClothBtn(false);
        setWomanBtn(false);
        setManBtn(false)
    }
    const onlyMan = () => {
        setAllBtn(false);
        setClothBtn(false);
        setWomanBtn(false);
        setManBtn(true)
    }
    const onlyWoman = () => {
        setAllBtn(false);
        setClothBtn(false);
        setWomanBtn(true);
        setManBtn(false)
    }
    const onlyCloth = () => {
        setAllBtn(false);
        setClothBtn(true);
        setWomanBtn(false);
        setManBtn(false)
    }

       const getAllproducts = async ()=>{
    try{
       const res = await axios.get("https://api.escuelajs.co/api/v1/products")
       setAllProducts(res.data)
       
    }catch (err){
      console.log(err)
    }
}
    useEffect(()=>{
        getAllproducts();
    },[]);

  return (
    <div>
      <div className='all_Btns'>
        <button onClick={everything}>All</button>
        <button onClick={onlyMan}>Man</button>
        <button onClick={onlyWoman}>Woman</button>
        <button onClick={onlyCloth}>Cloth</button>
      </div>
      
      { allBtn ? (
        <AllProducts allProducts={allProducts} />
      ): manBtn ? (
        <div>Man show</div>
      ): womanBtn ? (
        <div>Woman show</div>
      ): clothBtn ? (
        <div>Cloth show</div>
      ) : null}
      </div>
  )
}

export default Card