import{Routes,Route} from 'react-router';
import {HomePage} from './Pages/HomePage';
import './App.css'

function App() {
<Routes>
  <Route index element={<HomePage/>}/>
  <Route path="checkout" element={<HomePage/>}/>
 return (
  <HomePage/>
  )
</Routes>
}

export default App
