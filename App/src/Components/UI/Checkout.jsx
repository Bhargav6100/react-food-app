import { useContext} from 'react'
import Modal from '../UI/Modal.jsx'
import CartContext from '../shop/CartContext.jsx'
import Input from './Input.jsx';
import { currencyFormatter } from '../../util/formatter.js';
import Button from './Button.jsx';
export default function Checkout(){
    const cartCtx=useContext(CartContext);
 const total= cartCtx.items.reduce((totalPrice,item)=>
     totalPrice + item.quantity * item.price,0)
   function closeCheckOut(){
    cartCtx.closeCheckOut();
   }
   function handleSubmit(event){
    event.preventDefault();

    const fd = new FormData(event.target);
    const data = Object.fromEntries(fd.entries());
    
    fetch('http://localhost:3000/orders',{
        method:'POST',
        headers:{
            'Content-Type': 'application/json'
        },
        body:JSON.stringify({
            order:{
                items:cartCtx.items,
                customer: data
            }
        })
    })
   }
    
   
    return(
    <Modal open={cartCtx.progress==='openCheckOut'} onClose={closeCheckOut}>
        <form onSubmit={handleSubmit}>
            <h2>Checkout</h2>
            <p>Total Amount:{currencyFormatter.format(total)}</p>
             <Input label="Full Name" type="text" id="name"/>
             <Input label="E-mail" type="email" id="email"/>
             <Input label="Street Address" type="text" id="street"/>
             <div className="control-row">
             <Input label="Postal Code" type="text" id="postal-code"/>
             <Input label="City" type="text" id="city"/>
             </div>
             <p className="modal-actions">
                <Button type="button" textonly onClick={closeCheckOut}>Close</Button>
                <Button>Submit Order</Button>
             </p>
        </form>
    </Modal>
    )
}