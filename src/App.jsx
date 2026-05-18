import { BrowserRouter, Navigate, Route, Routes } from "react-router"
import useAuth from "../firebase/useAuth"
import CartScreen from "./components/cart/CartScreen"
import BottomTab from "./components/common/BottomTab"
import Header from "./components/common/Header"
import ProductDetailsScreen from "./components/details/ProductDetailsScreen"
import HomeScreen from "./components/home/HomeScreen"
import LoginScreen from "./components/login/LoginScreen"
import ProtectedRoutes from "./routes/ProtectedRoutes"
import ProfileScreen from "./components/profile/ProfileScreen"
import Splash from './components/loadingSreeen/Splash'
import SearchScreen from "./components/search/SearchScreen"


const App = () => {
  const {user , loading} = useAuth()

  return loading ? <Splash/> : (
    <BrowserRouter>
      <div className="screen bg-[#F4F7F4] relative py-[8vh]">
        <Header />
        <Routes>
          <Route path="/" element={<HomeScreen/>}/>
          
          <Route element={<ProtectedRoutes user={user}/>}>
              <Route path="/cart" element={<CartScreen user={user} />}/>
              <Route path="/search" element={<SearchScreen/>}/>
              <Route path="/profile" element={<ProfileScreen user={user}/>}/>
              <Route path="/product/:id" element={<ProductDetailsScreen user={user}/>}/>

          </Route>
          <Route path="/login" element={<LoginScreen user={user} />}/>
          <Route path="*" element={<Navigate to='/'/>}/>
          
        </Routes>
        <BottomTab />
      </div>
    </BrowserRouter>
  )
}

export default App