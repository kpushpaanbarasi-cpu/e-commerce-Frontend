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
       const loadCart=async()=>{
  const response=await axios.get('/api/cart-items?expand=product')
        setCartItems(response.data);
    };
   useEffect(()=>{
    loadCart();
   },[]);
 return (
<Routes>
  <Route index element={<HomePage cart={cartItems} loadCart={loadCart}/>}/>
  <Route path="checkout" element={<CheckoutPage cart={cartItems} setCart={setCartItems} loadCart={loadCart}/>}/>
  <Route path="orders" element={<OrderPage cart={cartItems} loadCart={loadCart}/>}/>
  <Route path="tracking/:orderId/:productId" element={<TrackingPage cart={cartItems}/>}/>
</Routes>
  )
}

export default App
