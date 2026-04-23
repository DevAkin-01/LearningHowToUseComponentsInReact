
import { useState } from 'react'
import LandingPage from './Page/LandingPage'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './Components/Header'
import Description from './page/Description'
import Card from './Components/Card'
import Error from './Components/Error'
import AddToCart from './page/AddToCart'
import CheckOutPage from "./page/CheckOutPage"



function App() {
  return (
 
    <BrowserRouter>
    <Header/>
      <Routes>
        <Route path="*" element={<Error />} />
        <Route path="/" element={<LandingPage />} />
        <Route path="/home" element={< LandingPage/>} />
        <Route path="/shop now" element={<Card />} />
        <Route path="/details/:id" element={<Description />} />
        <Route path="/Cart"  element={<AddToCart />} />
        <Route path="/Check_Out" element={<CheckOutPage />} />
        <Route path="/card_description" element={<Card />} />
        <Route path="/To_Cart" element={<Card />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App