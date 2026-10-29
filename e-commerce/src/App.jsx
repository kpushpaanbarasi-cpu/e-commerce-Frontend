import{Routes,Route} from 'react-router';
import {HomePage} from './Pages/HomePage';
import {CheckoutPage} from './Pages/checkout-folder/checkoutPage';
import {OrderPage} from './Pages/orderPage';
import {TrackingPage} from './Pages/trackingPage';
import './App.css'

function App() {
 return (
<Routes>
  <Route index element={<HomePage/>}/>
  <Route path="checkout" element={<CheckoutPage/>}/>
  <Route path="orders" element={<OrderPage/>}/>
  <Route path="tracking" element={<TrackingPage/>}/>
</Routes>
  )
}

export default App
