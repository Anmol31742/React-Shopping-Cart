import React from 'react'
import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'
import CartItem from '../components/CartItem'

import { ShoppingCart, ChevronLeft, Zap } from 'lucide-react'

const Cart = () => {
  const {cart, cartTotal, cartCount} = useCart()
  return (
    <>
     <div className='container mx-auto px-4 md-px-8 pt-8'>
      <div className='mb-8'>
        <Link to={'/'} className='flex items-center hover:text-orange-400 transition duration-150
        font-semibold text-gray-400 text-lg'>
        <ChevronLeft className='w-5 h-5 mr-1'/>
        <span className=''>Back To All Products</span>
        </Link>
      </div>
      <h2 className='text-4xl font-extrabold text-white mb-10 tracking-tight'>Shopping Cart ({cartCount})</h2>

      {cartCount !== 0 ? <div className='grid grid-cols-1 lg:grid-cols-3 gap-10'>
        <div className='lg:col-span-2 space-y-4'>
          {cart.map(item => <CartItem key={item.id} item={item}/>)}
        </div>
        <div className='lg:col-span-1 p-8 bg-gray-900 rounded-2xl shadow-md shadow-orange-900 border border-l-7 border-orange-900 sticky top-30 h-fit'>
          <h3 className='flex items-center text-3xl font-bold text-white border-b mb-5 border-gray-700 pb-3 space-x-2'>
            <div className='flex justify-between'>
            <span className='w-6 h-6 text-orange-400'>₹</span>
            <span>Order Total</span>
            </div>
          </h3>

          <div className=' text-gray-400 space-y-4'>
            <div className='flex justify-between text-xl'>
              <span>SubTotal: </span>
              <span className='font-semibold text-white'>₹{cartTotal?.toFixed(2)}</span>
            </div>
            <div className='flex justify-between text-xl'>
              <span>Shipping (Express) </span>
              <span className='font-semibold text-green-400'>Free</span>
            </div>
            <div className='flex justify-between gap-4 md:gap-0 pt-6 border-t border-gray-700'>
              <span className='text-2xl lg:text-2xl font-bold md:font-extrabold text-white'>Estimated Total :</span>
              <span className='text-2xl md:text-3xl font-extrabold text-orange-400'>₹{cartTotal.toFixed(2)}</span>
            </div>
            <Link to={'/checkout'}
            className="w-full mt-8 py-4 rounded-full bg-orange-600 text-white text-xl font-extrabold border-none shadow-lg shadow-orange-800/50
            cursor-pointer hover:bg-orange-700 transition duration-300 flex items-center justify-center space-x-2 uppercase tracking-wider">
            <Zap className="w-6 h-6"/>
            <span>Proceed Securely</span>
            </Link>
            <p className='text-xs text-gray-500 text-center mt-4'>All transition are encrypted and secure.</p>
          </div>

        </div>
      </div> 

      : <div className='w-full flex items-center flex-col gap-4 justify-center p-10 border border-gray-700 bg-gray-900 rounded-2xl text-center'>
        <ShoppingCart className='text-orange-600 w-13 h-13'/>
        <p className='text-sm md:text-lg'>Your high-text cart is currently empty !</p>
        <Link to={'/'}
                    className="max-w-70 lg:max-w-xs  mt-3 px-6 py-3 rounded-full bg-orange-600 text-white font-bold border-none shadow-lg shadow-orange-800/50
                    cursor-pointer hover:bg-orange-700 transition duration-300 uppercase tracking-wider">
                    EXPLORE OUR CATALOG
        </Link>
        </div>}
      
     </div>
    </>
  )
}

export default Cart
