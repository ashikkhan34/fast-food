import React from "react";
import { useParams } from "react-router-dom";
import useFoods from "../Hook/useFoods";
import { Rating } from "@smastrom/react-rating";

import "@smastrom/react-rating/style.css";
import Food from "./Food";

export default function Details() {
  const { id } = useParams();
  const [foods] = useFoods();
  const food = foods.find((food) => food.id === parseInt(id));
  console.log(food);
  return (
    <div className="pt-18">
      <div>
        <img className="w-full bg-cover h-full" src={food?.image} alt="" />
      </div>
      <div className="block md:flex py-10 bg-gray-800 justify-around">
        <div className="ml-8">
          <h1><strong>Name : </strong>{food?.name}</h1>
          <p><strong>Category :</strong> {food?.category}</p>
          <p className="block md:flex space-x-2 space-y-2">
            <strong>ingredients :</strong>
            {food?.ingredients.map((item) => (
              <ul>
                <li className="bg-gray-700 rounded-2xl px-3  ml-2 ">{item}</li>
              </ul>
            ))}
          </p>

          <button className='btn btn-primary text-xl text-center font-bold' > Add to Cart</button>
        </div>
        <div className="ml-8 mt-3">
          <p><strong>Calories :</strong> {food?.calories}</p>
          <p><strong>Price :</strong> {food?.price} $</p>
         <p className="flex">
          <strong>Rating : </strong>
            <Rating style={{ maxWidth: 90 }} value={food?.rating} readOnly /> ({food?.rating}) 
         </p>
        </div>
      </div>

      <div className="mt-10">
        <h1 className='text-5xl text-center font-bold text-purple-900'>Similar Foods</h1>
        <hr className='w-80 mt-1 mx-auto border-2'/>

        <Food></Food>
      </div>
    </div>
  );
}
