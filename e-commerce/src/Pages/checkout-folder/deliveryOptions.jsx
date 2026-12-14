 import {formatMoney} from '../utils/money';
 import dayjs from 'dayjs';
export function DeliveryOptions({cartItem,deliveryOptions,onDeliveryOptionChange}){
    return(
        <>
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
                                name={`delivery-option-${cartItem.productId}`}
                                onChange={()=>onDeliveryOptionChange(cartItem,option)}
                              />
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
        </>
    )
}