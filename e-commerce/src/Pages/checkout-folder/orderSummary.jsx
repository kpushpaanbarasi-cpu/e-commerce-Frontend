
import {DeliveryOptions} from './deliveryOptions';
import {CartItems} from './cartItems';
import {DeliveryDate} from './deliveryDate';
export function OrderSummary({deliveryOptions, cart,loadCart}){
    return(
       <div className="order-summary">
            {cart.map((cartItem)=>(
                     <div key={cartItem.product.id} className="cart-item-container">
             <DeliveryDate deliveryOptions={deliveryOptions} cartItem={cartItem}/>
                <div className="cart-item-details-grid">
             <CartItems cartItem={cartItem} loadCart={loadCart}/>
                  <div className="delivery-options">
                   <DeliveryOptions deliveryOptions={deliveryOptions} cartItem={cartItem} loadCart={loadCart}/>
                  </div>
                </div>
              </div>
            ))}
            </div>
    );
}