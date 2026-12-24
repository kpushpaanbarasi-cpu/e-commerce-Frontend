     import {formatMoney} from '../utils/money';
     import axios from 'axios';
     import {useState}from 'react';
     export function CartItems({cartItem,loadCart}){
      const [isUpdateQuantity,setisUpdateQuantity]=useState(false);
      const [quantity,setQuantity]=useState(cartItem.quantity);
       const deleteCartItem=async()=>{
        await axios.delete(`/api/cart-items/${cartItem.productId}`);
        await loadCart();
      }
      const updateQuantity=async()=>{
        if(isUpdateQuantity){
            await axios.put(`/api/cart-items/${cartItem.productId}`, { quantity:quantity });
              await loadCart();
          setisUpdateQuantity(false);
        }else{
          setisUpdateQuantity(true);
        }
      };
     return (
     <>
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
                        Quantity: {isUpdateQuantity ? (
                          <input type="text" className="quantity-textbox" value={quantity} onChange={(event) => setQuantity(Number(event.target.value))} onKeyDown={(event) => {
                            if (event.key === 'Enter') {
                              updateQuantity();
                            }
                            if(event.key ==='Escape'){
                              setisUpdateQuantity(false);
                            }
                          }} />
                        ) : (
                          <span className="quantity-label">{cartItem.quantity}</span>
                        )}
                      </span>
                      <span className="update-quantity-link link-primary" onClick={updateQuantity}>
                        Update
                      </span>
                      <span className="delete-quantity-link link-primary" onClick={deleteCartItem}>
                        Delete
                      </span>
                    </div>
                  </div>
                  </>
     )
     };