import Header from "./Components/Header.jsx";
import Meals from "./Components/Meals.jsx";
import Cart from "./Components/UI/Cart.jsx";
import Checkout from "./Components/UI/Checkout.jsx";
import { CartContextProvider } from "./Components/shop/CartContext.jsx";
function App() {
  return (
  
    <CartContextProvider>
      <Header/>
      <Meals/>
      <Cart/>
      <Checkout/>
    </CartContextProvider>
  );
}

export default App;
