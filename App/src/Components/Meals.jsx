import {useState,useEffect} from "react"
import Meal from "./Meal.jsx";
export default function Meals(){
const[meals,setMeals]=useState([]);
 useEffect(()=>{
    async function bringMeals(){ 
       const response = await fetch('http://localhost:3000/meals');
       const resData = await response.json();
       setMeals(resData);
       }
    bringMeals();
 },[]);
    return(
        <ul id="meals">
            {meals.map((meal)=>(<Meal key={meal.id} meal={meal}/>))}
        </ul>
    );
}