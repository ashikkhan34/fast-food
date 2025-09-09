import { useEffect, useState } from "react"


export default function useFoods() {
const [foods,setFoods] = useState([])

    useEffect(()=>{
        fetch('/fastfood.json')
        .then(res => res.json())
        .then(data => setFoods(data))
    },[])
    return [foods]
}
