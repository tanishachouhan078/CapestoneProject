import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie"
import { useDispatch } from "react-redux";
import { logout } from "../../Redux Toolkit/loginSlice";
import axios from "axios";
import { toast } from "react-toastify";
import { RiHome2Fill } from "react-icons/ri";
import { IoBookSharp } from "react-icons/io5";import { AiFillThunderbolt } from "react-icons/ai";

export default function Header() {

  const [topics,setTopics]=useState([]);

  var cookies = Cookies.get("user_login");
  const dispatch=useDispatch();
  const navigate=useNavigate();


   const logoutHandler=(event)=>{
    dispatch(logout());
    cookies = Cookies.get("user_login");
        if(cookies=='' || cookies==undefined){
          toast.success("Logout Successfully!!")
            navigate('/login')
        }
    }

  return (
    <>
      <header className="mainHeader fixed w-full z-20 top-0 start-0 bg-[#2F4156] flex flex-col sm:flex-row justify-between">
        <div className="logoSection basis-full sm:basis-[15%] flex items-center px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <h1 className="quote text-xl sm:text-2xl font-bold text-white">
              Trivia Trails
            </h1>
          </div>
        </div>
        <div className="navSection relative flex flex-col sm:flex-row text-sm py-4 uppercase justify-between basis-full sm:basis-[85%]">
          <div className="navigation px-4 sm:px-10 w-full">
            <ul className=" flex flex-col sm:flex-row gap-4 sm:gap-10 font-bold  text-white w-full justify-center ">
              <li >
                <Link to="/" className="flex gap-1.5 items-center"><RiHome2Fill/>home</Link>
              </li>
              <li  className="cursor-pointer duration-1000 transition ease-in-out ">
                <Link to='/quiz-topics' className="flex gap-1.5 items-center"><IoBookSharp />topics</Link>
              </li>
              <li>
                <Link to="/trending" className="flex gap-1.5 items-center"><AiFillThunderbolt />latest / trending</Link>
              </li>
            </ul>
          </div>
          <div className="loginRegister uppercase flex flex-col sm:flex-row gap-2 sm:gap-5 px-4 sm:px-6">
            {cookies!="" && cookies!=undefined ? (
              <>
                <button className="uppercase text-sm font-bold px-2 py-1 bg-white text-[#2F4156] rounded ">
                  <Link to="/my-dashboard">Dashboard</Link>{" "}
                </button>
                <button onClick={logoutHandler} className="uppercase  text-sm font-bold  px-2 py-1 bg-white text-[#2F4156]  rounded">
                  <Link to="" >Logout</Link>
                </button>
              </>
            ) : (
              <>
                <button className="uppercase text-sm font-bold px-2 py-1 bg-white text-[#2F4156] rounded ">
                  <Link to="/login">Login</Link>{" "}
                </button>
                <button className="uppercase  text-sm font-bold  px-2 py-1 bg-white text-[#2F4156]  rounded">
                  <Link to="/register">Register</Link>
                </button>
              </>
            )}
          </div>
          
        </div>
      </header>
    </>
  );
}
