import React from 'react'
import img from '../assets/pizza.jpg'
import img2 from '../assets/2.jpg'

export default function Promotion() {
  return (
    <div>
        <h1 className='text-5xl text-center font-bold'>Promotion</h1>
        <hr className='w-60 mt-1 mx-auto border-2'/>

        <div>
            <div className='w-[80%] mx-auto h-auto md:h-60 rounded-r-full mt-10 bg-gray-800 block md:flex justify-between mb-10'>
                <div className='ml-20 mt-20'>
                    <p className='text-xl '>Today' Offer</p>
                <h1 className='text-2xl font-semibold to-blue-500 p-2'>Free Box of fries</h1>
                <p className='text-xl'>On all orders above $250</p>
                </div>
                <div className='block md:flex gap-6'>
                    <img  className='rounded-full' src={img} alt="" />
                    <img className='rounded-full hidden md:visible w-68' src={img2} alt="" />
                </div>
            </div>
        </div>
    </div>
  )
}
