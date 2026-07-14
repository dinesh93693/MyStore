import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'

const ProductList = () => {
    const[product,setProduct]=useState([])
    const[loading,setLoading]=useState(true)
    const[error,setError]=useState(null)
    const BASEURL=import.meta.env.VITE_DJANGO_BASE_URL;
    useEffect(()=>{
        fetch(`${BASEURL}/api/product/`)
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
    },[])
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
  return (
    <div className='min-h-screen bg-gray-100'>
        <h1 className='text-3xl font-bold text-center bg-white shadow-md'>Product List</h1>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6'>
            {product.length>0?(
                product.map((product)=>(
                    <ProductCard key={product.id} product={product}/>
                ))
            ):(
                <p className='col-span-full text-center text-gray-500'>No Products Available</p>
            )}
        </div>

    </div>
  )
}

export default ProductList