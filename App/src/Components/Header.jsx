import logo from "../assets/logo.jpg"
import Button from "./UI/Button.jsx"
import CartContext from "./shop/CartContext.jsx"
import { useContext } from "react"
export default function Header(){
    const cartCtx = useContext(CartContext);

    const totalCartItems = cartCtx.items.reduce((totalNumberOfItems,item)=>{
        return totalNumberOfItems + item.quantity;
    },0)
    function handleCartModal(){
       cartCtx.openCart();
    }
    return(
     <header id="main-header">
    <div id="title">
     <img id="img" src={logo} alt="logo"/>
     <h1>ReactFood</h1>
    </div>
    <nav>
        <Button textOnly onClick={handleCartModal}>Cart ({totalCartItems})</Button>
    </nav>
    </header>
    )
}