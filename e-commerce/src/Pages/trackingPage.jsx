import './tracking.css'
import {Header} from '../shared-components/Header';
import { Link } from 'react-router';
import {useParams}from 'react-router';
import {useEffect,useState} from 'react';
import axios from 'axios';
import dayjs from 'dayjs';
export function TrackingPage({cart}){
  const {orderId,productId}=useParams();
  const [order,setOrder]=useState(null);
  useEffect(()=>{
    const fetchTrackingData= async ()=>{
      const response= await axios.get(`api/orders/${orderId}?expand=products`);
      setOrder(response.data);
    };
    fetchTrackingData();
  },[orderId]);
  if(!order){
    return null;
  }
  const orderProduct=order.products.find((orderProduct)=>{

    return orderProduct.productId===productId;
  })
console.log('URL productId:', productId);
console.log('Found product:', orderProduct);
if (!orderProduct) {
  return <h2>Product not found</h2>;
}
const totalDeliveryTimeMs=orderProduct.estimatedDeliveryTimeMs-orderProduct.orderTimeMs;
const timePassedMs=dayjs().valueOf()-orderProduct.orderTimeMs;
let deliveryPercent=(timePassedMs/totalDeliveryTimeMs)*100;
if(deliveryPercent>100){
  deliveryPercent=100;
}
const isPreparing=deliveryPercent<33;
const isShipped=deliveryPercent>=33&&deliveryPercent<100;
const isDelivered=deliveryPercent===100;
    return(
<>
<title>tracking</title>
<Header cart={cart}/>
 <div class="tracking-page">
      <div class="order-tracking">
        <Link className="back-to-orders-link link-primary" href="/orders">
          View all orders
        </Link>

        <div className="delivery-date">
       {deliveryPercent >= 100 ? 'Delivered on': 'Arriving on' }{dayjs(orderProduct.estimatedDeliveryTimeMs).format('dddd,MMMM,D')}
        </div>

        <div className="product-info">
{orderProduct.product.name}
        </div>

        <div class="product-info">
          Quantity: {orderProduct.quantity}
        </div>

        <img class="product-image" src={orderProduct.product.image} />

        <div class="progress-labels-container">
          <div class={`progress-label ${isPreparing && 'current-status'}`}>
            Preparing
          </div>
          <div class={`progress-label ${isShipped && 'current-status'}`}>
            Shipped
          </div>
          <div class={`progress-label ${isDelivered && 'current-status'}`}>
            Delivered
          </div>
        </div>

        <div class="progress-bar-container">
          <div class="progress-bar"></div>
             <div className="progress-bar" style={{
              width: `${deliveryPercent}%`
            }}></div>
        </div>
      </div>
    </div>
</>
    );
}