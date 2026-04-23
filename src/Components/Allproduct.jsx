
// import Card from './Card'
import "./css/Card.css"
import { useState, useEffect, useContext,  } from "react";
import axios from "axios";
import Btn from "./Btn";
import { useParams, useNavigate } from "react-router-dom";
import { AppContext } from "../Context/AppContext";
const AllProducts = (props) => {

 const [allProducts, setAllProducts] = useState([])
 const [loading, setIsLoading] = useState(true)
 const Navigate = useNavigate()
 const {dispatch}= useContext(AppContext)
 console.log(useContext(AppContext))

    const getAllproducts = async ()=>{
    try{
       const res = await axios.get(`https://fakestoreapi.com/products`)
       setAllProducts(res.data)
       setIsLoading(false)
       console.log(res.data)
       
    }catch (err){
      console.log(err)
    }
}
    useEffect(()=>{
        getAllproducts();
    },[]);
  return (
    <>



        <main className="CardContainer">
      <section className="CardsHolder">
        {loading ? (
          <div className="Loading">
            <h1>🔃🔃🔃🔃</h1>
          </div>
        ) : (
          props.allProducts?.map((item) => (
            <div  className="cards" key={item?.id}>
              <img onClick={()=>Navigate(`/details/${item.id}`)} src={item?.images[0]} alt={item?.title} />
              <h2>{item?.title}</h2>
              <h3>${item?.price}</h3>
              <Btn  onClick={()=> dispatch({type:"Add_To_Cart", payload:item})} text="Add To Cart"/>
              <p>{item?.description}</p>
            </div>
          ))
        )}
      </section>
    </main>
    </>
  ); 
};

export default AllProducts
 