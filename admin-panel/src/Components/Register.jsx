import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FiMail, FiLock, FiEye, FiEyeOff, FiUser } from "react-icons/fi";
import axios from "axios";
import Cookies from 'js-cookie'
import { useDispatch } from "react-redux";
import { register } from "../../Redux Toolkit/loginSlice";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorarr, setErrorArr] = useState([]);
  const navigate = useNavigate();
  const dispatch=useDispatch();

  let errorHandler = (event) => {
        let fieldName = event.target.name;
        if (event.target.value === "") {
            if (!errorarr.includes(fieldName)) {
                setErrorArr([...errorarr, fieldName]);
            }
        } else {
            let updated = errorarr.filter((v) => v !== fieldName);
            setErrorArr(updated);
        }
    };

  const registerHandler=(event)=>{
        event.preventDefault();
        var form = event.target;
        let newErrors = [];
        var fields = form.querySelectorAll('input');

        fields.forEach((field) => {

            if (!field.value.trim()) {
                newErrors.push(field.name);
            }
        });

        newErrors = [...new Set(newErrors)];
        setErrorArr(newErrors);
        
        if(newErrors.length==1 && newErrors[0]==''){
           newErrors=[];
        }

        if(newErrors.length==0){
            axios.post('http://localhost:5000/api/admin/admin-login/register',event.target)
        .then((result)=>{
            if(result.data._status==true){
                toast.success(result.data._message);
                Cookies.set('admin_login',result.data._token);
                dispatch(register())
                navigate('/');
                event.target.reset();
            }
            else{
                toast.error(result.data._message)
            }
        })
        .catch(()=>{
            toast.error('Something went wrong!!')
        })
        }
        else{
            toast.warning('Fill the required fields!!')
        }
        
    }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fffcf5] via-[#f0f6ff] to-[#d0e3ff] flex items-center justify-center px-4 py-8 relative overflow-hidden">
      <div className="absolute top-10 left-10 w-64 h-64 bg-[#081f5c] rounded-full opacity-5 blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#374375] rounded-full opacity-5 blur-3xl"></div>
      <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-[#d0e3ff] rounded-full opacity-10 blur-3xl"></div>

      <div className="w-full max-w-md relative z-10">
        <div className="welcomecard bg-white rounded-lg shadow-2xl p-8">
          <div className="text-center mb-8">
            <h1 className="title text-3xl font-bold text-[#081f5c] mb-2">
              Admin Panel
            </h1>
            <p className="text-[#374375] text-sm">Create your admin account</p>
          </div>
          <form onSubmit={registerHandler} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-[#081f5c] mb-2">
                Full Name
              </label>
              <div className="relative">
                <FiUser className="absolute left-3 top-3.5 text-[#374375] text-lg" />
                <input
                  type="text"
                  name="name"
                  onKeyUp={errorHandler}
                  placeholder="Enter your full name"
                  className="w-full pl-10 pr-4 py-2.5 border-2 border-[#d0e3ff] rounded-lg focus:outline-none focus:border-[#081f5c] transition-colors"
                />
                {
                  errorarr.includes('name')
                  ?
                  <p className="text-red-600 text-xs">Name is required</p>
                  :
                  ""
                }
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#081f5c] mb-2">
                Email Address
              </label>
              <div className="relative">
                <FiMail className="absolute left-3 top-3.5 text-[#374375] text-lg" />
                <input
                  type="email"
                  onKeyUp={errorHandler}
                  name="email"
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-4 py-2.5 border-2 border-[#d0e3ff] rounded-lg focus:outline-none focus:border-[#081f5c] transition-colors"
                />
                {
                  errorarr.includes('email')
                  ?
                  <p className="text-red-600 text-xs">Email is required</p>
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
                  type={showPassword ? "text" : "password"}
                  name="password"
                  onKeyUp={errorHandler}
                  placeholder="Create a password"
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
                  errorarr.includes('password')
                  ?
                  <p className="text-red-600 text-xs">Password is required</p>
                  :
                  ""
                }
            </div>
            <div className="flex items-start gap-2 pt-2">
              <input
                type="checkbox"
                name="agreeTerms"
                className="w-4 h-4 rounded accent-[#081f5c] cursor-pointer mt-1"
              />
              <label className="text-xs text-[#374375]">
                I agree to the
                <a
                  href="#terms"
                  className="text-[#081f5c] font-semibold hover:underline"
                >
                  terms and conditions
                </a>
                and
                <a
                  href="#privacy"
                  className="text-[#081f5c] font-semibold hover:underline"
                >
                  privacy policy
                </a>
              </label>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#081f5c] to-[#374375] text-white font-bold py-2.5 rounded-lg hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed mt-6"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>
          <div className="flex items-center my-5">
            <div className="flex-1 border-t border-[#d0e3ff]"></div>
            <span className="px-3 text-[#374375] text-sm">or</span>
            <div className="flex-1 border-t border-[#d0e3ff]"></div>
          </div>
          <p className="text-center text-[#374375] text-sm">
            Already have an account?
            <Link
              to="/login"
              className="text-[#081f5c] font-semibold hover:underline"
            >
              Sign In
            </Link>
          </p>
        </div>
        <div className="mt-6 text-center text-white text-xs">
          <p>Keep your login credentials secure and never share them.</p>
        </div>
      </div>
    </div>
  );
}
