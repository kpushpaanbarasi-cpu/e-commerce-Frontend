import axios from 'axios';
import {useState,useEffect}from 'react';
import './checkoutPage.css';
import {CheckoutHeader} from './checkoutHeader';
 import {OrderSummary} from './orderSummary';
 import {PaymentSummary} from './paymentSummary';
 export function CheckoutPage({cart,setCart,loadCart}){
  const [deliveryOptions,setDeliveryOptions]=useState([]);
  const [paymentSummary,setpaymentSummary]=useState(null);
    useEffect(()=>{
      const getDeliveryOptions=async()=>{
        const response=await axios.get('/api/delivery-options?expand=estimatedDeliveryTime')
          setDeliveryOptions(response.data);
      };
      const getPaymentSummary=async()=>{
        const response=await axios.get('/api/payment-summary')
        setpaymentSummary(response.data);
      };
      getDeliveryOptions();
      getPaymentSummary();
    },[cart]);
    return(
        <>
          <title>CheckoutPage</title>
         <CheckoutHeader cart={cart}/>

    <div className="checkout-page">
      <div className="page-title">Review your order</div>

      <div className="checkout-grid">
     <OrderSummary deliveryOptions={deliveryOptions} cart={cart} setCart={setCart} loadCart={loadCart}/>
       <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart}/>
      </div>
    </div>
    </>
    );
}