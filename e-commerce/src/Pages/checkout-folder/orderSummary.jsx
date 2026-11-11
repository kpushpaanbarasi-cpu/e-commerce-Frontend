import dayjs from 'dayjs';
import {formatMoney} from '../utils/money';

export function OrderSummary({deliveryOptions, cart}){
    return(
       <div className="order-summary">
              {deliveryOptions.length>0 &&cart.map((cartItem)=>{
                const selectedDeliveryOption=deliveryOptions.find((option)=>{
                  return option.id===cartItem.deliveryOptionId;
                });
                return (
                     <div key={cartItem.product.id} className="cart-item-container">
                <div className="delivery-date">
                  Delivery date: {dayjs(selectedDeliveryOption.estimatedDeliveryTimeMs).format('dddd,MMMM D')}
                </div>
    
                <div className="cart-item-details-grid">
                  <img className="product-image"
                    src={cartItem.product.image} />
    
                  <div className="cart-item-details">
                    <div className="product-name">
                      {cartItem.product.name}
                    </div>
                    <div className="product-price">
                      {formatMoney(cartItem.product.priceCents)}
                    </div>
                    <div className="product-quantity">
                      <span>
                        Quantity: <span className="quantity-label">{cartItem.quantity}</span>
                      </span>
                      <span className="update-quantity-link link-primary">
                        Update
                      </span>
                      <span className="delete-quantity-link link-primary">
                        Delete
                      </span>
                    </div>
                  </div>
    
                  <div className="delivery-options">
                    <div className="delivery-options-title">
                      Choose a delivery option:
                    </div>
                    {deliveryOptions.map((option)=>{
                      let priceString='Free Shipping';
                      if(option.priceCents>0){
                         priceString=`${formatMoney(option.priceCents)}-shipping`;
                      }
                      return (
                                   <div className="delivery-option">
                      <input type="radio" checked={option.id===cartItem.deliveryOptionId}
                        className="delivery-option-input"
                        name={`delivery-option-${cartItem.productId}`} />
                      <div>
                        <div className="delivery-option-date">
                          {dayjs(option.estimatedDeliveryTimeMs).format('dddd,MMMM,D')}
                        </div>
                        <div className="delivery-option-price">
                          {priceString}
                        </div>
                      </div>
                    </div>
                      )
                    })}
               
                  </div>
                </div>
              </div>
                )
              })}
          </div>
    );
}