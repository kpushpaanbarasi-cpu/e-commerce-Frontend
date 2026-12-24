import axios from 'axios';
import {useEffect,useState}from 'react';
import {useSearchParams}from 'react-router';
import {Header} from '../../shared-components/Header';
import'./HomePage.css';
import {ProductsGrid} from './productsGrid';
export function HomePage({ cart,loadCart}) {
    const [products,setProducts]=useState([]);
    const [searchParams]=useSearchParams();
    const searchText=searchParams.get ('search');
    useEffect(()=>{
        const getHomeData=async()=>{
            const urlPath= searchText?(`/api/products?search=${searchText}`):('/api/products');
            const response= await axios.get(urlPath);
            setProducts (response.data);
        }
        getHomeData();
    },[searchText]);

    return (
        <>
        <title>Ecommerce Project</title>
        <Header cart={cart}/>
    

            <div className="home-page">
                <ProductsGrid products={products} loadCart={loadCart}/>
            </div>
    </>
    );
}