import React from "react";
import { Link } from "react-router-dom";

export default function CategoryCard({ food }) {
  console.log(food)
  
  return (
    <>
    <div className="card bg-gray-800 w-96 shadow-sm mx-auto mb-10">
      <figure>
        <img
          src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
          alt="Shoes"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{food.name}</h2>
        <p>
          calories : {food.calories}
        </p>
        <p>Price : {food.price} $</p>
        <div className="card-actions justify-end">


          <Link to={`/cart/${food.id}`}>
          <button className="btn btn-primary">Add to Cart</button>
          </Link>
          <Link to={`/details/${food.id}`}>
          <button className="btn btn-primary">About More Details</button>
          </Link>
        </div>
      </div>
    </div>
    </>
  );
}
