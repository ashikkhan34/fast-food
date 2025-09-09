import React from "react";
import img1 from "../assets/close-tasty-burger-isolated-on-2.jpg";
import img2 from "../assets/delicious-cheeseburger-fresh-ing.jpg";
import img3 from "../assets/extremely-loaded-burger-sausages.jpg";
import img4 from "../assets/falling-italian-pepperoni-pizza.jpg";
import img5 from "../assets/pepperoni-pizza-slice-on-transpa.jpg";

export default function Food() {
  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 w-[90%] mx-auto mt-10 mb-10">
      <div className="text-center">
        <img
          className="w-52 md:w-28 h-48 md:h-28 mx-auto transition-all duration-2000 ease-in-out hover:rounded-full hover:border-8 hover:border-yellow-500 rounded-2xl"
          src={img1}
          alt=""
        />
        <p className="mt-2 font-semibold">Burger</p>
      </div>

      <div className="text-center">
        <img
          className="w-52 md:w-28 h-48 md:h-28 mx-auto transition-all duration-2000 ease-in-out hover:rounded-full hover:border-8 hover:border-yellow-500 rounded-2xl"
          src={img2}
          alt=""
        />
        <p className="mt-2 font-semibold">Burger</p>
      </div>

      <div className="text-center">
        <img
          className="w-52 md:w-28 h-48 md:h-28 mx-auto transition-all duration-2000 ease-in-out hover:rounded-full hover:border-8 hover:border-yellow-500 rounded-2xl"
          src={img3}
          alt=""
        />
        <p className="mt-2 font-semibold">Burger</p>
      </div>

      <div className="text-center">
        <img
          className="w-52 md:w-28 h-48 md:h-28 mx-auto transition-all duration-2000 ease-in-out hover:rounded-full hover:border-8 hover:border-yellow-500 rounded-2xl"
          src={img4}
          alt=""
        />
        <p className="mt-2 font-semibold">Pizza</p>
      </div>

      <div className="text-center">
        <img
          className="w-52 md:w-28 h-48 md:h-28 mx-auto transition-all duration-2000 ease-in-out hover:rounded-full hover:border-8 hover:border-yellow-500 rounded-2xl"
          src={img5}
          alt=""
        />
        <p className="mt-2 font-semibold">Pizza</p>
      </div>
    </div>
  );
}
