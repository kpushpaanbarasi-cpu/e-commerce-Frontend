import './header.css';
import { NavLink,useNavigate,useSearchParams } from 'react-router';
import {useState} from 'react';
export function Header({cart=[]}){
    const [searchParams]=useSearchParams();
  const searchText=searchParams.get('search');
    const [searchItem,setSearchItem]=useState(searchText||'');
    const navigate = useNavigate();
  const updateSearchInput=(event)=>{
    setSearchItem(event.target.value);
  }
  const searchProducts = () => {
    navigate(`/?search=${searchItem}`);
  };
   let totalQuantity=0;
  cart.forEach((item)=>{
    totalQuantity+=item.quantity;
  })

return (
<>
<div className="header">
      <div className="left-section">
        <NavLink to="/" className="header-NavLink">
         <div className="store-logo">
  Mystore
</div>
          <img className="mobile-logo"
            src="images/mobile-logo-white.png" />
        </NavLink>
      </div>

      <div className="middle-section">
        <input className="search-bar" type="text" placeholder="Search" value={searchItem} onChange={updateSearchInput}/>


        <button className="search-button"onClick={searchProducts}>
          <img className="search-icon" src="images/icons/search-icon.png" />
        </button>
      </div>

      <div className="right-section">
        <NavLink className="orders-NavLink header-NavLink" to="/orders">

          <span className="orders-text">Orders</span>
        </NavLink>

        <NavLink className="cart-NavLink header-NavLink" to="/checkout">
          <img className="cart-icon" src="images/icons/cart-icon.png" />
          <div className="cart-quantity">{totalQuantity}</div>
          <div className="cart-text">Cart</div>
        </NavLink>
      </div>
    </div>
</>
);
}