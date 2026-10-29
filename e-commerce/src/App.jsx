import{Routes,Route} from 'react-router';
import {HomePage} from './Pages/HomePage';
import {CheckoutPage} from './Pages/checkoutPage';
import {OrderPage} from './Pages/orderPage';
import './App.css'

function App() {
 return (
<Routes>
  <Route index element={<HomePage/>}/>
  <Route path="checkout" element={<CheckoutPage/>}/>
  <Route path="orders" element={<OrderPage/>}/>
</Routes>
  )
}

export default App
