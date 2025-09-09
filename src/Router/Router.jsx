import { createBrowserRouter } from "react-router-dom";
import MainLayOut from "../MainLayOut/MainLayOut";
import Home from "../Pages/Home";
import FastFood from "../Pages/FastFood";
import About from "../Pages/About";
import Contact from "../Pages/Contact";
import Details from "../Components/Details";
import Cart from "../Components/Cart";

const router = createBrowserRouter([
    {
        path:'/',
        element:<MainLayOut></MainLayOut>,
        children:[
            {
                path:'/',
                element:<Home></Home>
            },
            {
                path:'fast-food',
                element:<FastFood></FastFood>
            },
            {
                path:'about',
                element:<About></About>
            },
            {
                path:'contact',
                element:<Contact></Contact>
            },
            {
                path:'details/:id',
                element:<Details></Details>
            },
            {
                path:'cart/:id',
                element:<Cart></Cart>
            }
        ]
        
    }
])

export default router;