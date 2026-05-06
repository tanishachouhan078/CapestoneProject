import React, { useEffect } from "react";
import Header from "./Common/Header";
import Footer from "./Common/Footer";
import Cookies from "js-cookie"
import { toast, ToastContainer } from "react-toastify";
import { Provider, useDispatch } from "react-redux";
import { reduxStore } from "../Redux Toolkit/reduxStore";
import { Navigate, Outlet } from "react-router-dom";
import axios from "axios";
import { logout } from "../Redux Toolkit/loginSlice";

export default function CommonLayout() {
  const dispatch=useDispatch();
  const cookies=Cookies.get("user_login");
  if(cookies==="" || cookies===undefined){
    return <Navigate to="/login" replace/>
  }

  useEffect(()=>{
    axios.post('http://localhost:5000/api/website/user-login/view-profile',{},{
      headers:{
        Authorization:`Bearer ${Cookies.get('user_login')}`
      }
    })
    .then((result)=>{
      if(result.data._status==true){
        setDetails(result.data._data);
        setTotalQuizPlayed(result.data._data.quiz.length)
      }
      else{
          dispatch(logout())
      }
    })
    .catch(()=>{
    })
  },[])

  return (
    <div className="min-h-[100dvh] flex flex-col ">
      <Header />
      <main className="flex-1 pt-[80px]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
