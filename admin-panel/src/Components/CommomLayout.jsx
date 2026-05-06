import React, { useEffect } from "react";
import Header from "./Common/Header";
import Footer from "./Common/Footer";
import { Navigate, Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Cookies from "js-cookie";
import { Provider, useDispatch } from "react-redux";
import { reduxStore } from "../../Redux Toolkit/reduxStore";
import axios from "axios";
import { logout } from "../../Redux Toolkit/loginSlice";

export default function CommomLayout() {
  const dispatch=useDispatch();
   const cookies=Cookies.get("admin_login");
  if(cookies==="" || cookies===undefined){
    return <Navigate to="/login" replace/>
  }

     useEffect(()=>{
    axios
      .post(
        "http://localhost:5000/api/admin/admin-login/view-profile",
        {},
        {
          headers: {
            Authorization: `Bearer ${Cookies.get("admin_login")}`,
          },
        },
      )
      .then((result) => {
        if (result.data._status == true) {
        } else {
          dispatch(logout())
        }
      })
      .catch(() => {
        // toast.error("Something went wrong!!");
      });
  })

  return (
    <>
      <ToastContainer/>
        <Header />
        <Outlet />
        <Footer />      
    </>
  );
}
