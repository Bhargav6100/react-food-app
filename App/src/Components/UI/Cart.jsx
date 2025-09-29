import CartContext from "../shop/CartContext"
import { useContext } from "react"
import { currencyFormatter } from "../../util/formatter";
import Modal from "./Modal";
import Button from "./Button";
import CartItem from "./CartItem.jsx";
export default function Cart(){
    const cartCtx = useContext(CartContext);
    const total= cartCtx.items.reduce((totalPrice,item)=>
     totalPrice + item.quantity * item.price,0)
    function handleClose(){
        cartCtx.closeCheckOut();
    }
    function openCheckOut(){
        cartCtx.openCheckOut();
    }
    return(
       <Modal open={cartCtx.progress==='open'} onClose={cartCtx.progress==='open' ? handleClose:null}>
        <h2>Your Cart</h2>
        <ul>
        {cartCtx.items.map((item)=>(<CartItem key={item.id} name={item.name} 
        quantity={item.quantity} price={item.price} onIncrease={()=>cartCtx.addItem(item)}
        onDecrease={()=>cartCtx.removeItem(item.id)}/>))}
        </ul>
        <p className="cart-total">{currencyFormatter.format(total)}</p>
        <p className="modal-actions">
            <Button textOnly onClick={handleClose}>Close</Button>
            {cartCtx.items.length>0?<Button onClick={openCheckOut}>Check out</Button>:null}
        </p>
       </Modal>
    )
}