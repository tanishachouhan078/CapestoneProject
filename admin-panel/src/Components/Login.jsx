import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { login } from '../../Redux Toolkit/loginSlice';
import Cookies from "js-cookie"

export default function Login() {
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors,setErrors]=useState([]);
  const [loading,setLoading]=useState(false);
  const navigate = useNavigate();

    var dispatch = useDispatch();
    const [errorarr, setErrorArr] = useState([]);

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

    const loginHandler = (event) => {
        event.preventDefault();
        var form = event.target;
        let newErrors = [];
        var fields = form.querySelectorAll('input');

        fields.forEach((field) => {
          if(field.value.trim()!="image"){
            if (!field.value.trim()) {
                newErrors.push(field.name);
            }
          } 
        });
        newErrors = [...new Set(newErrors)];
        setErrorArr(newErrors);

        if(newErrors.length==1 && newErrors[0]==''){
            newErrors=[]        
        }

        if (newErrors.length == 0) {
            axios.post('http://localhost:5000/api/admin/admin-login/login',event.target)
                .then((result) => {
                    if (result.data._status == true) {
                        navigate('/');
                        toast.success(result.data._message);
                        Cookies.set('admin_login', result.data._token)
                        dispatch(login(result.data.token));
                        setLoading(!loading)
                        event.target.reset();
                    }
                    else {
                        toast.error(result.data._message)
                    }
                })
                .catch(() => {
                    toast.error('Something went wrong!!')
                })
        }
        else{
            toast.warning('Fill the required fields!!')
        }

    }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fffcf5] via-[#f0f6ff] to-[#d0e3ff] flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute top-10 left-10 w-64 h-64 bg-[#081f5c] rounded-full opacity-5 blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#374375] rounded-full opacity-5 blur-3xl"></div>
      <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-[#d0e3ff] rounded-full opacity-10 blur-3xl"></div>
      
      <div className="w-full max-w-md relative z-10">
        <div className="welcomecard bg-white rounded-lg shadow-2xl p-8">
          <div className="text-center mb-8">
            <h1 className="title text-3xl font-bold text-[#081f5c] mb-2">
              Admin Panel
            </h1>
            <p className="text-[#374375] text-sm">Sign in to your account</p>
          </div>
          <form onSubmit={loginHandler} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-[#081f5c] mb-2">
                Email Address
              </label>
              <div className="relative">
                <FiMail className="absolute left-3 top-3.5 text-[#374375] text-lg" />
                <input
                  type="email"
                  onKeyUp={errorHandler}
                  name='email'
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-4 py-2.5 border-2 border-[#d0e3ff] rounded-lg focus:outline-none focus:border-[#081f5c] transition-colors"
                />
                {
                  errors.includes('name')
                  ?
                  <p className="text-red-600 text-xs">Name is required</p>
                  :
                  ""
                }
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#081f5c] mb-2">
                Password
              </label>
              <div className="relative">
                <FiLock className="absolute left-3 top-3.5 text-[#374375] text-lg" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  onKeyUp={errorHandler}
                  placeholder="Enter your password"
                  name='password'
                  className="w-full pl-10 pr-10 py-2.5 border-2 border-[#d0e3ff] rounded-lg focus:outline-none focus:border-[#081f5c] transition-colors"
                />
                <button
                  type="button"
                  
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-[#374375] text-lg hover:text-[#081f5c]"
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
              {
                  errors.includes('password')
                  ?
                  <p className="text-red-600 text-xs">Name is required</p>
                  :
                  ""
                }
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded accent-[#081f5c] cursor-pointer"
                />
                <span className="ml-2 text-[#374375] font-medium">Remember me</span>
              </label>
              <Link
                to="/forgot-password"
                className="text-[#081f5c] hover:text-[#374375] font-semibold transition-colors"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#081f5c] to-[#374375] text-white font-bold py-2.5 rounded-lg hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed mt-6"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>

        {/* Security Note */}
        <div className="mt-6 text-center text-white text-xs">
          <p>This is a secure admin panel. Never share your credentials.</p>
        </div>
      </div>
    </div>
  );
}
