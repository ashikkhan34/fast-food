import React from "react";
import useFoods from "../Hook/useFoods";
import CategoryCard from "./CategoryCard";
import { Link } from "react-router-dom";

export default function Category() {
  const [foods] = useFoods();
  console.log(foods?.length);
  return (
    <>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mx-auto ">
      {
        foods.slice(0,3).map(food => (
          <div  id={food.id}>
            <CategoryCard food={food}></CategoryCard>
          </div>
        ))
      }
   

    </div>
      <div className="flex mx-auto justify-center mb-10">
        <button className="btn btn-primary  px-36  hover:bg-blue-950  ]"><Link to='/fast-food'>View More Foods</Link></button>
      </div>
    </>
  );
}
