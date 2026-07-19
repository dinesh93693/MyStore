import React, { useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductDetails = ({product}) => {
    const BASEURL=import.meta.env.VITE_DJANGO_BASE_URL;
    const {id}=useParams();
    const[Product,setProduct]=useState(null);
    const[loading,setLoading]=useState(true)
    const[error,setError]=useState(null)
    const {addToCart}=useCart()
    const navigate=useNavigate()

      useEffect(()=>{
        console.log(id)
            fetch(`${BASEURL}/api/product/${id}/`)
            .then((response)=>{
                if(!response.ok){
                    throw new Error("Failed to fetch")
                }
                return response.json();
            })
            .then((data)=>{
                setProduct(data);
                setLoading(false);
    
            })
            .catch((error)=>{
                setError(error.message);
                setLoading(false)
            })
        },[id,BASEURL])
        if (loading){
           return <div>
                Loading...
            </div>
        }
        if (error){
           return <div>
                Error...{error}
            </div>
        }
        if(!Product)
        {return <div>No product Found</div>}
    const handleAddToCart=()=>{
        if(!localStorage.getItem('access_token')){
                navigate('/login');
                return
        }
        addToCart(Product.id)
    }
  return (
    <div className='min-h-screen bg-gray-100 flex justify-center items-center py-10'>
        <div className='bg-white shadow-lg rounded-2xl p-8 max-w-3xl w-full'>
            <div className='flex flex-col md:flex-row gap-8'>
                <img src={`${Product.image}`}
                alt={Product.name}
                className='w-full md:w-1/2 h-auto object-cover rounded-lg'
                />
                
                <div className='flex-1'>
                    <h1 className='text-3xl font-bold text-gray-800 mb-2'>
                        {Product.name}
                    </h1>
                    <p className='text-gray-600 mb-4'>{Product.description}</p>
                    <p className='text-2xl font-semibold text-green-600 mb-6'> {Product.price}</p>
                    <button onClick={handleAddToCart} className='bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700'>Add to Cart 🛒</button>
                    {/*home button */}
                    <div className='mt-4'>
                        <a className='text-blue-600 hover:underline' href="/">
                        &larr;Back to Home
                        </a>

                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default ProductDetails