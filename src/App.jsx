import CartScreen from "./components/cart/CartScreen"
import BottomTab from "./components/common/BottomTab"
import Header from "./components/common/Header"
import ProductDetailsScreen from "./components/details/ProductDetailsScreen"
import HomeScreen from "./components/home/HomeScreen"
import LoginScreen from "./LoginScreen"


  
const App = () => {
  return (
    <div className="screen bg-[#F4F7F4] relative py-[10vh]">
      <Header/>
      {/* <HomeScreen/> */}
      {/* <ProductDetailsScreen/> */}
      {/* <LoginScreen/> */}
      <CartScreen/>
      <BottomTab/>
      <div></div>
    </div>
  )
}

export default App