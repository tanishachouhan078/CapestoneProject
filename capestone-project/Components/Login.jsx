import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';
import Cookies from 'js-cookie'
import { login } from '../Redux Toolkit/loginSlice';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [errors,setErrors]=useState([]);
  const dispatch=useDispatch();
  const navigate=useNavigate();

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

     useEffect(() => {
          var cookies = Cookies.get("user_login");
          if (cookies != "" && cookies != undefined) {
            navigate("/");
          }
        },[]);
  
  const handleLogin=(event)=>{
    const form = event.target;
    const fields = form.querySelectorAll("input");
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
      axios.post('http://localhost:5000/api/website/user-login/login',event.target)
      .then((result)=>{
        if(result.data._status==true){
          toast.success(result.data._message);
          Cookies.set("user_login",result.data._token);
          dispatch(login(result.data._token))
          navigate("/")
        }
        else{
          toast.error(result.data._message)
        }
      })
      .catch(()=>{
        toast.error("Something went wrong!!")
      })
    }  }

  return (
    <div className="h-screen  pt-10  bg-gradient-to-br from-white to-[#2F4156] flex items-center justify-center px-4">
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
          <form onSubmit={handleLogin} className="px-8 py-8">
            <div className="mb-6">
              <label className="block text-[#2F4156] font-semibold mb-2 text-sm">Email Address</label>
              <input
                type="email"
                name='email'
                onKeyUp={errorHandler}
                placeholder="Enter your email"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#2F4156] transition-colors placeholder-gray-400"
              />
              {
                errors.includes("email")
                ?
                <p className='text-xs text-red-600'>Email is required</p>
                :
                ""

              }
            </div>
            <div className="mb-2">
              <label className="block text-[#2F4156] font-semibold mb-2 text-sm">Password</label>
              <div className="relative">
                <input
                  type={showPassword? "text":"password"}
                  placeholder="Enter password"
                  onKeyUp={errorHandler}
                  name='password'
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#2F4156] transition-colors placeholder-gray-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-500 hover:text-[#2F4156] transition-colors"
                >
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
              
              {
                errors.includes("password")
                ?
                <p className='text-xs text-red-600'>Password is required</p>
                :
                ""

              }
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between mb-6 text-sm">
              <Link to="/forgot-password" className="text-[#2F4156] hover:text-opacity-70 font-medium transition-colors">
                Forgot Password?
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-[#2F4156] text-white font-bold py-3 rounded-lg hover:bg-opacity-90 transition-all transform hover:scale-[1.02] duration-200 mb-4"
            >
              Sign In
            </button>

            {/* Divider */}
            <div className="flex items-center mb-4">
              <div className="flex-1 bg-gray-300 h-px"></div>
              <span className="px-3 text-gray-500 text-sm">or</span>
              <div className="flex-1 bg-gray-300 h-px"></div>
            </div>

            {/* Register Link */}
            <div className="text-center">
              <p className="text-gray-700 text-sm">
                Don't have an account?{' '}
                <Link to="/register" className="text-[#2F4156] hover:text-opacity-70 font-bold transition-colors">
                  Register here
                </Link>
              </p>
            </div>
          </form>

          {/* Footer Section */}
        
        </div>

        {/* Additional Info */}
        <div className="mt-6 text-center">
          <p className="quote text-white font-semibold text-base tracking-wide drop-shadow-lg">
            Your journey to learning starts here
          </p>
        </div>
      </div>
    </div>
  )
}
