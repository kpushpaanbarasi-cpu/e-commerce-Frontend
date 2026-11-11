import axios from 'axios';
import {useState,useEffect}from 'react';
import './checkoutPage.css';
import {CheckoutHeader} from './checkoutHeader';
 import {OrderSummary} from './orderSummary';
 import {PaymentSummary} from './paymentSummary';
 export function CheckoutPage({cart}){
  const [deliveryOptions,setDeliveryOptions]=useState([]);
  const [paymentSummary,setpaymentSummary]=useState(null);
    useEffect(()=>{
      axios.get('/api/delivery-options?expand=estimatedDeliveryTime')
      .then((response)=>{
        setDeliveryOptions(response.data);
      });
      axios.get('/api/payment-summary')
      .then((response)=>{
        setpaymentSummary(response.data);
      });
    },[]);
    return(
        <>
          <title>CheckoutPage</title>
         <CheckoutHeader/>

    <div className="checkout-page">
      <div className="page-title">Review your order</div>

      <div className="checkout-grid">
     <OrderSummary deliveryOptions={deliveryOptions} cart={cart}/>
       <PaymentSummary paymentSummary={paymentSummary}/>
      </div>
    </div>
    </>
    );
}