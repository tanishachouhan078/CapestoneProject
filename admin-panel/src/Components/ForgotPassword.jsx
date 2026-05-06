import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FiMail, FiCheck } from 'react-icons/fi';
import axios from 'axios';
import Sidebar from './Sidebar';

export default function ForgotPassword() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorarr, setErrorArr] = useState([]);
  const navigate = useNavigate();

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

  const handleChange = (e) => {
    errorHandler(e);
  };

  const forgotPasswordHandler = (event) => { 
    const form=event.target;
    const fields=form.querySelectorAll("input");
    event.preventDefault();
    let newErrors = [];

    fields.forEach((field)=>{
      if(!field.value.trim()){
        newErrors.push(field.name)
      }
    })

    newErrors = [...new Set(newErrors)];
    setErrorArr(newErrors);

    if (newErrors.length === 0) {
      

      axios
        .post('http://localhost:5000/api/website/admin-login/forgot-password', event.target)
        .then((result) => {
          console.log(result)
          if (result.data._status === true) {
            toast.success(result.data._message);
            setSubmitted(true);
            setLoading(!loading)
          } else {
            toast.error(result.data._message);
          }
        })
        .catch(() => {
          toast.error('Something went wrong!!');
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      toast.warning('Please enter a valid email!!');
    }
  };

  return (
    <div className="">
      <div className=" bg-gradient-to-b from-[#fffcf5] via-[#f0f6ff] to-[#d0e3ff] min-h-screen p-8 flex items-center justify-center relative overflow-hidden">
        <div className="absolute top-10 left-10 w-64 h-64 bg-[#081f5c] rounded-full opacity-5 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#374375] rounded-full opacity-5 blur-3xl pointer-events-none"></div>

        <div className="w-full max-w-md relative z-10">
        <div className="welcomecard bg-white rounded-lg shadow-2xl p-8">
          
          {submitted ? (
            <div className="text-center">
              <div className="mb-6 flex justify-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <FiCheck className="text-green-600 text-3xl" />
                </div>
              </div>
              <h1 className="title text-2xl font-bold text-[#081f5c] mb-2">
                Email Sent!
              </h1>
              <p className="text-[#374375] text-sm mb-4">
                Check your email for instructions to reset your password.
              </p>
              <p className="text-[#374375] text-xs text-center mb-6">
                If you don't see an email, check your spam folder or try again.
              </p>
              <Link
                to="/login"
                className="inline-block bg-gradient-to-r from-[#081f5c] to-[#374375] text-white font-bold py-2.5 px-6 rounded-lg hover:shadow-lg transition-all duration-200"
              >
                Back to Sign In
              </Link>
            </div>
          ) : (
            <>
              <div className="text-center mb-8">
                <h1 className="title text-3xl font-bold text-[#081f5c] mb-2">
                  Forgot Password?
                </h1>
                <p className="text-[#374375] text-sm">
                  Enter your email to receive password reset instructions
                </p>
              </div>

              <form onSubmit={forgotPasswordHandler} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-[#081f5c] mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <FiMail className="absolute left-3 top-3.5 text-[#374375] text-lg" />
                    <input
                      type="email"
                      name="email"
                      onChange={handleChange}
                      placeholder="Enter your email address"
                      className={`w-full pl-10 pr-4 py-2.5 border-2 rounded-lg focus:outline-none transition-colors ${
                        errorarr.includes('email')
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-[#d0e3ff] focus:border-[#081f5c]'
                      }`}
                    />
                  </div>
                </div>

                <div className="bg-[#fffcf5] p-4 rounded-lg text-xs text-[#374375] border-l-4 border-[#081f5c]">
                  <p className="font-semibold text-[#081f5c] mb-1">How it works:</p>
                  <ul className="space-y-1">
                    <li>✓ Enter your registered email address</li>
                    <li>✓ Click link and set your new password</li>
                  </ul>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-[#081f5c] to-[#374375] text-white font-bold py-2.5 rounded-lg hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed mt-6"
                >
                  {loading ? 'Sending...' : 'Send Reset Link'}
                </button>
              </form>

              <div className="flex items-center my-6">
                <div className="flex-1 border-t border-[#d0e3ff]"></div>
                <span className="px-3 text-[#374375] text-sm">or</span>
                <div className="flex-1 border-t border-[#d0e3ff]"></div>
              </div>

              <p className="text-center text-[#374375] text-sm">
                Remember your password?
                <Link
                  to="/login"
                  className="text-[#081f5c] font-semibold hover:underline"
                >
                  Sign In
                </Link>
              </p>
            </>
          )}
        </div>

        <div className="mt-6 text-center text-[#374375] text-xs">
          <p>Your email is safe and secure</p>
        </div>
      </div>
    </div>
    </div>
  );
}
