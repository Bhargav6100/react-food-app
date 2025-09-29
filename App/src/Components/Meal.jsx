import { useContext } from "react"
import { currencyFormatter } from "../util/formatter"
import CartContext from "./shop/CartContext.jsx"
import Button from "./UI/Button.jsx"
export default function Meal({meal}){
     const {addItem} = useContext(CartContext);
     function handleMealAddToCart(){
       addItem(meal);
     }
    return(
        <li className="meal-item">
        <article>   
        <img src={`http://localhost:3000/${meal.image}`} alt={meal.name} className="img"/>
        <div>
        <h3>{meal.name}</h3>
        <p className="meal-item-price">{currencyFormatter.format(meal.price)}</p>
        <p className="meal-item-description">{meal.description}</p>
        </div>
        <p className="meal-item-actions">
            <Button onClick={handleMealAddToCart}>Add To Cart</Button>
        </p>
        </article>
        </li>
    )
  
}