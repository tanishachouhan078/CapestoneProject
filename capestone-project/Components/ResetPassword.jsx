import axios from "axios";
import React, { useState } from "react";
import Cookies from "js-cookie"
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

export default function ResetPassword() {
  const [errors,setErrors]=useState([])
  const navigate = useNavigate();
  const params=useParams();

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

  const updateHandler = (event) => {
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
    if(newErrors.length==0){
       axios
      .put("http://localhost:5000/api/website/user-login/reset-password",event.target,{
        headers:{
          Authorization:`Bearer ${params.token}`
        }
      })
      .then((result) => {
        if (result.data._status == true) {
          navigate("/login");
        } else {
          toast.error(result.data._message);
        }
      })
      .catch(() => {
        toast.error("Something went wrong!!");
      });
    }   
  };

   useEffect(() => {
        var cookies = Cookies.get("user_login");
        if (cookies != "" && cookies != undefined) {
          navigate("/");
        }
      },[]);

  return (
    <>
      <div className="main h-[825px] pt-16 bg-gradient-to-r from-[#2F4156] via-[#ffffff] to-[#2F4156] text-white transition-all duration-300 shadow-lg hover:shadow-xl transform ">
        <section className=" submain py-4">
          <div className="mt-10 m-auto py-5 mb-[51px]">
            <h1 className="uppercase text-[#2F4156] quote pt-2 font-bold text-4xl md:text-5xl text-center mb-6">
              Reset Password
            </h1>
            <div className="my-8 m-auto w-full max-w-2xl  bg-gradient-to-br from-[#E8F1F7] to-[#D4E4F0] rounded-2xl shadow-lg border-t-4 border-[#567C8D]">
              <form className="pt-6" onSubmit={updateHandler}>
                <div className="mx-4 pt-3">
                  <label className="block text-sm font-semibold text-[#2F4156] mb-2">
                    New Password
                  </label>
                  <input
                    type="password"
                    onKeyUp={errorHandler}
                    id="new_password"
                    name="new_password"
                    className="shadow-xs mt-2 border border-blue-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                    placeholder="Enter new password"/>
                  {
                    errors.includes('new_password')
                    ?
                    <p className="text-red-600 text-xs">New Password is required</p>
                    :

                    ""
                  }
                </div>
                <div className="mx-4 pt-4">
                  <label className="block text-sm font-semibold text-[#2F4156] mb-2">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    onKeyDown={errorHandler}
                    id="confirm_password"
                    name="confirm_password"
                    className="shadow-xs mt-2 border border-blue-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                    placeholder="Enter confirm password"
                  />
                  {
                    errors.includes('confirm_password')
                    ?
                    <p className="text-red-600 text-xs">Confirm Password is required</p>
                    :

                    ""
                  }
                </div>
                <div className="mx-4 py-6 flex gap-3 justify-center">
                  <button className="uppercase text-sm font-bold px-6 py-3 bg-gradient-to-r from-[#567C8D] to-[#2F4156] text-white rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                    Reset Password
                  </button>
                  <button
                    type="button"
                    className="uppercase text-sm font-bold px-6 py-3 bg-gradient-to-r from-[#567C8D] to-[#2F4156] text-white rounded-lg  transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
