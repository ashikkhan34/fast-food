import React from 'react'
import Category from '../Components/Category'
import Food from '../Components/Food'
import Promotion from '../Components/Promotion'

export default function Home() {
  return (
    <>
    <div className='hero'>
        <div>
            <h1 className='text-white text-3xl md:text-4xl lg:text-5xl font-bold text-center py-3'>CHOSE YOUR FAVORITE FOOD</h1>
            <p className='text-white text-center w-[50%] mx-auto'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius qui omnis enim sit nemo facilis magni. Perspiciatis commodi quibusdam, ullam assumenda repudiandae ab quod ex provident, eveniet illo quisquam quia!</p>
        </div>

        
    </div>
    <Food></Food>
    <Promotion></Promotion>

    <Category></Category>
    </>
  )
}
