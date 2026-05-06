import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaRegQuestionCircle } from "react-icons/fa";
import { FcIdea } from "react-icons/fc";
import Cookies from 'js-cookie';
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../Redux Toolkit/loginSlice";
import { useDispatch } from "react-redux";

export default function MyDashboard() {
  const [details,setDetails]=useState('');
  const [totalQuizPlayed,setTotalQuizPlayed]=useState(''); 
  const navigate=useNavigate();
  const dispatch=useDispatch();
   

  useEffect(()=>{
    axios.post('http://localhost:5000/api/website/user-login/view-profile',{},{
      headers:{
        Authorization:`Bearer ${Cookies.get('user_login')}`
      }
    })
    .then((result)=>{
      if(result.data._status==true){
        setDetails(result.data._data);
        setTotalQuizPlayed(result.data._data.quiz)
      }
      else{
      }
    })
    .catch(()=>{
      toast.error("Something went wrong!!")
    })
  },[])

   const logoutHandler=(event)=>{
       dispatch(logout());
      var cookies = Cookies.get("user_login");
           if(cookies=='' || cookies==undefined){
             toast.success("Logout Successfully!!")
               navigate('/login')
           }
       }
  

  return (
    <>
      <div className="main ">
        <section className="submain pb-8 flex flex-col lg:flex-row justify-between gap-4 lg:gap-8">
          <div className="basis-full lg:basis-[22%]">
            <div className="pt-58  ">
              <ul className="py-6 space-y-3 text-base font-semibold text-center text-white">
                <li className="py-4 px-3 rounded-xl bg-gradient-to-r from-[#567C8D] to-[#2F4156] cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-x-1 hover:scale-105"><Link to="/my-dashboard/view-profile"> View Profile</Link></li>
                <li className="py-4 px-3 rounded-xl bg-gradient-to-r from-[#567C8D] to-[#2F4156] cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-x-1 hover:scale-105"><Link to="/my-dashboard/change-password">Change Password</Link></li>
                <li className="py-4 px-3 rounded-xl bg-gradient-to-r from-[#e74c3c] to-[#c0392b] cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-x-1 hover:scale-105" onClick={logoutHandler}>Logout</li>
              </ul>
            </div>
          </div>
          <div className="basis-full lg:basis-[78%] py-6 mb-8">
            <div className="mb-8">
              <h1 className="text-5xl lg:text-6xl text-[#567C8D] quote pt-2 font-bold text-center drop-shadow-sm">
                My Dashboard
              </h1>
              <p className="text-center text-gray-600 mt-2 text-base font-medium"> <Link to="/">Home </Link>/ My Dashboard</p>
            </div>

            <div className="rounded-2xl mt-8 flex flex-col lg:flex-row justify-between bg-gradient-to-r from-[#f0f9fc] via-[#e8f4f9] to-[#f5fbfd] min-h-[220px] shadow-lg border-l-4 border-[#567C8D] p-8 gap-6">
              <div className="basis-full lg:basis-[65%] flex flex-col justify-center">
                <h2 className="text-3xl lg:text-4xl font-bold capitalize text-[#2F4156] pb-3">
                  Welcome back, {details.name}! 👋
                </h2>
                <p className="text-gray-700 text-base leading-relaxed">
                  Track your progress, view your performance statistics, and explore your quiz history all in one place. Keep improving and reach new heights!
                </p>
              </div>
              <div className="basis-full lg:basis-[35%] relative flex items-center justify-end min-h-[140px]">
                <div className="absolute"><FaRegQuestionCircle className="text-6xl lg:text-8xl text-[#567C8D] opacity-20"/></div>
                <div><FcIdea className="text-8xl lg:text-9xl absolute icons opacity-40"/></div>
              </div>
            </div>

            <div className="rounded-xl mt-10 flex gap-5 flex-wrap">
              <div className="rounded-2xl my-2 text-[#2F4156] min-h-[160px] bg-gradient-to-br from-[#e3f2fd] to-[#bbdefb] basis-full sm:basis-[calc(50%-12px)] lg:basis-[32%] p-6 quote shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-[#567C8D] flex flex-col justify-center cursor-pointer">
                <p className="text-xl lg:text-2xl font-bold">📊</p>
                <p className="font-bold text-lg mt-2 underline">Accuracy & Performance :</p>
                <p className="text-5xl text-gray-600 mt-1">{details.performance}</p>
              </div>
              <div className="rounded-2xl my-2 text-[#2F4156] min-h-[160px] bg-gradient-to-br from-[#e3f2fd] to-[#bbdefb] basis-full sm:basis-[calc(50%-12px)] lg:basis-[32%] p-6 quote shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-[#567C8D] flex flex-col justify-center cursor-pointer">
                <p className="text-xl lg:text-2xl font-bold">📜</p>
                <p className="font-bold text-lg mt-2 underline">Score History :</p>
                <p className="text-5xl text-gray-600 mt-1">{`${details.score_history}/${details.out_of}`}</p>
              </div>
              <div className="rounded-2xl my-2 text-[#2F4156] min-h-[160px] bg-gradient-to-br from-[#e3f2fd] to-[#bbdefb] basis-full sm:basis-[calc(50%-12px)] lg:basis-[32%] p-6 quote shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-[#567C8D] flex flex-col justify-center cursor-pointer">
                <p className="text-xl lg:text-2xl font-bold">🎯</p>
                <p className="font-bold text-lg mt-2 underline">Total Quiz Played :</p>
                <p className="text-5xl text-gray-600 mt-1">{totalQuizPlayed.length}</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
