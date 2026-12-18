 import axios from 'axios';
import dayjs from 'dayjs';
      import { Fragment } from 'react';
      export function OrderdetailsGrid({order,loadCart}){
      return (
      <>
 <div className="order-details-grid">
            {order.products.map((orderproduct)=>{
            const addToCart=async()=>{
             await axios.post('/api/cart-items',{
              productId:orderproduct.product.id,
              quantity:1
             });
             await loadCart();
            }
              return(
              <Fragment key={orderproduct.product.id}>
                  <div className="product-image-container">
              <img src={orderproduct.product.image}/>
            </div>

            <div className="product-details">
              <div className="product-name">
                {orderproduct.product.name}
              </div>
              <div className="product-delivery-date">
                Arriving on: {dayjs(orderproduct.estimatedDeliveryTimeMs).format('MMMM D')}
              </div>
              <div className="product-quantity">
                Quantity: {orderproduct.quantity}
              </div>
              <button className="buy-again-button button-primary"
              onClick={addToCart}
              >
                <img className="buy-again-icon" src="images/icons/buy-again.png" />
                <span className="buy-again-message">Add to Cart</span>
              </button>
            </div>

            <div className="product-actions">
              <a href={`/tracking/${order.id}/${orderproduct.productId}`}>
                <button className="track-package-button button-secondary">
                  Track package
                </button>
              </a>
            </div>
              </Fragment>
        );
        })}
          </div>
</>
      );
      }
