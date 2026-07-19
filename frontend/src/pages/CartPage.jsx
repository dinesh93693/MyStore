import { Link } from 'react-router-dom';
import {useCart} from '../context/CartContext'
function CartPage(){
    const{cartItems,total,removeFromCart,updateQuantity}=useCart()
    const BASEURL=import.meta.env.VITE_DJANGO_BASE_URL;
    const Total=cartItems.reduce(
        (acc,item)=>acc+item.price*item.quantity,
        0
    );
    return(
        <div className='pt-20 min-h-screen bg-gray-100 p-8'>
            <h1 className='text-3xl font-bold mb-6 text-center'>Your Cart</h1>
            <div className='max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md'>
                {
                    cartItems.map((item)=>(
                        <div className='flex items-center justify-between mb-4' key={item.id}>
                            <div className='flex items-baseline gap-4'>
                                {item.product_image &&(<img src={`${BASEURL}${item.product_image}/`} className="w-24 h-24 object-cover rounded-lg border" alt={item.product_name}/>)}
                            </div>
                            <div>
                                <h2 className='text-lg font-semibold'>
                                {item.product_name}
                                </h2>
                                <p className='text-lg font-semibold'>
                                        {item.product_price}
                                </p>

                            </div>
                            <div className='flex items-center gap-3'>
                                <button 
                                onClick={()=>updateQuantity(item.id,
                                    item.quantity-1
                                )}
                                className='bg-gray-300 px-3 py-1 rounded'>
                                    -
                                </button>
                                <span>{item.quantity}</span>
                                <button 
                                onClick={()=>updateQuantity(item.id,
                                    item.quantity+1
                                )}
                                className='bg-gray-300 px-3 py-1 rounded'>
                                    +
                                </button>
                                <button onClick={()=>removeFromCart(item.id)} className='text-red-500'>
                                    Remove
                                </button>
                            </div>
                        </div>
                        
                    ))
                }
                <div className='border-t pt-4 mt-4 flex justify-between items-center'>
                    <h2 className='text-xl font-bold'>Total:</h2>
                    <p className='text=xl font-semibold'>{total.toFixed(2)}</p>
                    <Link to="/checkout" className='bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-300'>
                    Proceed To Checkout
                    </Link>
                </div>
            </div>

        </div>
    )
}
export default CartPage