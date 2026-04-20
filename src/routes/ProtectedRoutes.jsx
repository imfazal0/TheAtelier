import React from 'react'
import useAuth from '../../firebase/useAuth'
import { Navigate, Outlet, Route, Routes } from 'react-router';
import HomeScreen from '../components/home/HomeScreen';
import CartScreen from '../components/cart/CartScreen';
import LoginScreen from '../components/login/LoginScreen';

const ProtectedRoutes = ({user}) => {
  
    return user ? <Outlet/> : <Navigate to={'/login'}/>

}

export default ProtectedRoutes