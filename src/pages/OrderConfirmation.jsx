import React from 'react'
import { CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

const OrderConfirmation = ({deliveryDetails}) => {
  return (
    <>
    <div className='container lg:mx-auto pt-8 px-5'>
      <div className='p-6 mt-8 text-center bg-gray-900 rounded-3xl border border-green-700
       text-white shadow-2xl max-w-sm lg:max-w-xl  mx-auto'>
       <CheckCircle className='w-13 h-13 mb-4 mx-auto text-green-500 drop-shadow-lg'/>
       <h2 className='text-3xl mb-3 font-extrabold text-white '>Order Confirmed!</h2>
       <p className='text-lg text-gray-300 mb-6'>Your transaction is complete. A confirmation email has been send to your account.</p>

       <div className='p-6 font-mono border border-green-700 bg-green-900/30 rounded-xl 
        text-left text-sm text-green-300 inline-block'>
        <p className='font-semibold text-lg mb-1'>{deliveryDetails?.name}</p>
        <p>{deliveryDetails?.address}</p>
        <p>{deliveryDetails?.city}, {deliveryDetails.zip}</p>
       </div>
       <Link to={'/'}
            className="max-w-70 lg:max-w-xs mx-auto mt-8 px-4 py-3 rounded-full bg-orange-600 text-white font-bold border-none shadow-lg shadow-orange-800/50
            cursor-pointer hover:bg-orange-700 transition duration-300 flex items-center justify-center space-x-2 uppercase tracking-wider">
            Countinue Shopping
       </Link>
      </div>
    </div>
    </>
  )
}

export default OrderConfirmation
