import axios from 'axios';
import './orderPage.css';
import {useState,useEffect,Fragment} from 'react';
import {Header} from '../shared-components/Header';
import {OrdersGrid} from './checkout-folder/orderGrid';

export function OrderPage({cart,loadCart}){
  const [Orders,setOrders]=useState([]);
  useEffect(()=>{
    const fetchProducts=async()=>{
      const response=await axios.get('/api/orders?expand=products');
    setOrders(response.data);
    }
    fetchProducts();  
  },[]);
return (
<>
<title>Orders</title>
<Header cart={cart}/>
    <div className="orders-page">
      <div className="page-title">Your Orders</div>

    <OrdersGrid Orders={Orders} loadCart={loadCart} />
    </div>
</>
);
}