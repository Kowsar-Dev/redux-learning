import React, { useState } from 'react'
import { ShoppingBag, Trash, X } from 'lucide-react'

function CardSlider({isOpen ,isClose}) {
 
  return (
    <div
    className={`fixed inset-0 z-40  bg-black/50 backdrop-blur-sm transition-all duration-300 ${isOpen? "opacity-100": "opacity-0 pointer-events-none"}`}>
      <div
      className={`fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen? "translate-x-0":"translate-x-full"}`}>
        <div className='flex items-center justify-between p-6 border-b border-gray-200'>
          <h2 className=' text-xl font-bold text-gray-900 flex items-center space-x-2'>
            <ShoppingBag className ="w-6 h-16" />
            <span>Shopping Cart</span>
          </h2>
          <button className='p-2 hover:bg-gray-100 rounded-full transition-colors duration-200' onClick={isClose}>
            <X  className = "w-6 h-6" />
          </button>
        </div>
        <div className='flex-1 overflow-x-auto p-6'>
            <div className='text-center py-12'>
               
                 <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                 <p className='text-gray-500 text-lg mb-2'>Your Cart is Empty</p>
                 <p className='text-gray-400 text-sm'>Add some products to get started</p>
            
            </div>
        </div>
        <div className='border-t border-gray-200 p-6 bg-gray-50'>
        <div className='flex justify-between items-center mb-4'>
            <span className='text-lg font-semibold text-gray-900'>Total</span>
        <span className='text-2xl font-bold text-gray-900'>Total Price</span>
        </div>
        
      </div>
      <div className='space-y-3'>
        <button className='w-full bg-gray-600 text-white py-3 rounded-lg font-medium flex items-center justify-center  space-x-2 hover:bg-gray-700 transition-all duration-200 hover:scale-95 cursor-pointer'>
            <span>Proceed to Checkout</span>
        </button>
         <button className='w-full bg-gray-200 text-gray-700 py-3 rounded-lg font-medium flex items-center justify-center  space-x-2 transition-all duration-200 hover:scale-95 cursor-pointer'>
            <span>Clear Cart</span>
        </button>

      </div>
      

      </div>
       <div className='flex items-center space-x-2'>
        <span className='font-bold text-gray-400'>Total Price</span>
         <button className='p-1 text-red-500 rounded-full hover:bg-red-50 transition-colors duration-200 cursor-pointer'> 
            <Trash className='w-4 h-4' />
         </button>
       </div>
    </div>
  )
}

export default CardSlider
