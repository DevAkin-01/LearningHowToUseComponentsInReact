import React, { useEffect } from 'react'
import { useState, useEffect} from 'react'
const Man = (props) => {
    const [ man, setMan] = useState[[]];

    const getManBtn = async ()=>{
        try {
            const res = await axios.get("")
            setMan(res.data)
            console.log(res.data)
            
        } catch (err) {
            
        }
    }
    useEffect (()=>{
        getManBtn()
    },[]);
  return (
    <div>
       
    </div>
  )
}

export default Man
