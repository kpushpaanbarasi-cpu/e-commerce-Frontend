import axios from 'axios';
import {useState,useEffect} from 'react';
import{Routes,Route} from 'react-router';
import {HomePage} from './Pages/home/HomePage';
import {CheckoutPage} from './Pages/checkout-folder/checkoutPage';
import {OrderPage} from './Pages/orderPage';
import {TrackingPage} from './Pages/trackingPage';
import './App.css'
function App() {
     const [cartItems,setCartItems]=useState([]);
   useEffect(()=>{
    const fetchCartItems=async()=>{
  const response=await axios.get('/api/cart-items?expand=product')
        setCartItems(response.data);
    };
    fetchCartItems();
   },[]);
 return (
<Routes>
  <Route index element={<HomePage cart={cartItems}/>}/>
  <Route path="checkout" element={<CheckoutPage cart={cartItems}/>}/>
  <Route path="orders" element={<OrderPage cart={cartItems}/>}/>
  <Route path="tracking" element={<TrackingPage/>}/>
</Routes>
  )
}

export default App
