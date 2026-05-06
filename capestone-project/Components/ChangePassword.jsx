import axios from 'axios';
import React, { useState } from 'react';
import Cookies from "js-cookie"
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../Redux Toolkit/loginSlice';
import { useDispatch } from 'react-redux';

export default function ChangePassword() {
  const [errors,setErrors]=useState([]);
  const navigate=useNavigate();
  const dispatch=useDispatch();

   let errorHandler = (event) => {
        let fieldName = event.target.name;
        if (event.target.value === "") {
            if (!errors.includes(fieldName)) {
                setErrors([...errors, fieldName]);
            }
        } else {
            let updated = errors.filter((v) => v !== fieldName);
            setErrors(updated);
        }
    };
    const logoutHandler=(event)=>{
        dispatch(logout());
        var cookies = Cookies.get("user_login");
        console.log(cookies)
            if(cookies=='' || cookies==undefined){
              toast.success("Logout Successfully!!")
                navigate('/login')
            }
        }


  const updateHandler=(event)=>{
    const form = event.target;
    const fields = form.querySelectorAll("input , textarea");
    event.preventDefault();
    var newErrors = [];
    fields.forEach((field) => {
      if (!field.value.trim()) {
        newErrors.push(field.name);
      }
    });

    newErrors = [...new Set(newErrors)];
    setErrors(newErrors);

    if (newErrors.length == 1 && newErrors[0] == "") {
      newErrors = [];
    }

    if (newErrors.length == 0) {
      axios.put('http://localhost:5000/api/website/user-login/change-password',event.target,{
        headers:{
          Authorization:`Bearer ${Cookies.get("user_login")}`
        }
      })
      .then((result)=>{
        if(result.data._status==true){
          toast.success(result.data._message);
          navigate('/')
        }
        else{
          toast.error(result.data._message)
        }
      })
      .catch(()=>{
        toast.error("Something went wrong!!")
      })
    }
  }

  return (
      <>
        <div className="main ">
          <section className=" submain pb-4 flex flex-col lg:flex-row justify-between gap-4 lg:gap-10 ">
            <div className="basis-full lg:basis-[22%]">
              <div className="pt-36 ">
                <h3 className="text-white font-bold text-sm px-3 mb-3 uppercase tracking-wider">Menu</h3>
                <ul className="py-6 space-y-3 text-base">
                  <li className="py-4 px-3 rounded-xl bg-gradient-to-r from-[#567C8D] to-[#2F4156] text-white font-bold text-center cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-x-1 hover:scale-105"><Link to='/my-dashboard/view-profile'>View Profile</Link></li>
                  <li className="py-4 px-3 rounded-xl bg-gradient-to-r from-[#567C8D] to-[#2F4156] text-white font-bold text-center cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-x-1 hover:scale-105">
                    <Link to='/my-dashboard/change-password'>Change Password</Link>
                  </li>
                  <li className="py-4 px-3 rounded-xl bg-gradient-to-r from-[#e74c3c] to-[#c0392b] text-white font-bold text-center cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-x-1 hover:scale-105" onClick={logoutHandler}>Logout</li>
                </ul>
              </div>
            </div>
            <div className="basis-full lg:basis-[78%] py-5 mb-[51px]">
              <h1 className="uppercase text-[#2F4156] quote pt-2 font-bold text-4xl md:text-5xl text-center mb-2">
                Change Password
              </h1>
              <p className="text-center text-sm text-gray-600 font-medium mb-6">home / my-dashboard / change-password</p>
            <div className='my-6 mx-5 bg-gradient-to-br from-[#E8F1F7] to-[#D4E4F0] rounded-2xl shadow-lg border-t-4 border-[#567C8D]'>
                <form className='pt-6 ' onSubmit={updateHandler}>
                    <div  className='mx-4 pt-1'>
                        <label className='block text-sm font-semibold text-[#2F4156] mb-2'> Current Password</label>
                        <input type="password" onKeyUp={errorHandler} id="current_password" name="current_password" className="shadow-xs border mt-2 border-blue-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light" placeholder="Enter current password"  />
                        {
                          errors.includes("current_password")
                          ?
                            <p className='text-red-600 text-xs'>Current Password is required</p>
                          :
                          ""
                        }
                    </div>
                    <div className='mx-4 pt-4'>
                        <label className='block text-sm font-semibold text-[#2F4156] mb-2'> New Password</label>
                        <input type="password" onKeyUp={errorHandler} id="new_password" name="new_password" className="shadow-xs mt-2 border border-blue-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light" placeholder="Enter new password"  />
                        {
                          errors.includes("new_password")
                          ?
                            <p className='text-red-600 text-xs'>New Password is required</p>
                          :
                          ""
                        }
                    </div>
                    <div className='mx-4 pt-4'>
                        <label className='block text-sm font-semibold text-[#2F4156] mb-2'> Confirm Password</label>
                        <input type="password" onKeyUp={errorHandler} id="confirm_password" name="confirm_password" className="shadow-xs mt-2 border border-blue-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light" placeholder="Enter confirm password"  />
                        {
                          errors.includes("confirm_password")
                          ?
                            <p className='text-red-600 text-xs'>Confirm Password is required</p>
                          :
                          ""
                        }
                    </div>
                    <div className='mx-4 py-6 flex gap-3'>
                        <button className="uppercase text-sm font-bold px-6 py-3 bg-gradient-to-r from-[#567C8D] to-[#2F4156] text-white rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">Change Password</button>
                        <button type="button" className="uppercase text-sm font-bold px-6 py-3 bg-gradient-to-r from-[#567C8D] to-[#2F4156] text-white rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">Cancel</button>
                    </div>
                </form>
            </div>
            </div>
          </section>
        </div>
      </>
    )
}
