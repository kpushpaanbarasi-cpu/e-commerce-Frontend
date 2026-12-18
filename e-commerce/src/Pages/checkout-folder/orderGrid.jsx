import { OrderdetailsGrid } from './order-detail-grid';
import { OrderHeader } from './order-header';
export function OrdersGrid({Orders,loadCart}){
    return (
        <>
<div className="orders-grid">
        {Orders.map((order)=>{
          return(
              <div key={order.id} className="order-container">
   <OrderHeader order={order}/>
       <OrderdetailsGrid order={order} loadCart={loadCart}/>
        </div>

          );
        })}
      </div>
    </>
    );
}