import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import axios from 'axios';

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    email: searchParams.get('email') || '',
    resetToken: searchParams.get('token') || '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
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
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    errorHandler(e);
  };

  const resetPasswordHandler = (event) => {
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
      setLoading(true);

      axios
        .post('http://localhost:5000/api/website/users/reset-password', {
          email,
          resetToken,
          newPassword,
          confirmPassword,
        })
        .then((result) => {
          if (result.data._status === true) {
            toast.success(result.data._message);
            event.target.reset();
            setFormData({ email: '', resetToken: '', newPassword: '', confirmPassword: '' });
            setTimeout(() => {
              navigate('/login');
            }, 2000);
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
      toast.warning('Fill all the required fields!!');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fffcf5] via-[#f0f6ff] to-[#d0e3ff] flex items-center justify-center px-4 py-8 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-[#081f5c] rounded-full opacity-5 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#374375] rounded-full opacity-5 blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-[#d0e3ff] rounded-full opacity-10 blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md relative z-10">
        {/* Card Container */}
        <div className="welcomecard bg-white rounded-lg shadow-2xl p-8">
          
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="title text-3xl font-bold text-[#081f5c] mb-2">
              Reset Password
            </h1>
            <p className="text-[#374375] text-sm">Create a new password for your account</p>
          </div>

          {/* Reset Password Form */}
          <form onSubmit={resetPasswordHandler} className="space-y-5">
            {/* New Password Field */}
            <div>
              <label className="block text-sm font-semibold text-[#081f5c] mb-2">
                New Password
              </label>
              <div className="relative">
                <FiLock className="absolute left-3 top-3.5 text-[#374375] text-lg" />
                <input
                  type={showNewPassword ? 'text' : 'password'}
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handleChange}
                  placeholder="Enter your new password"
                  className={`w-full pl-10 pr-10 py-2.5 border-2 rounded-lg focus:outline-none transition-colors ${
                    errorarr.includes('newPassword')
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-[#d0e3ff] focus:border-[#081f5c]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-3.5 text-[#374375] text-lg hover:text-[#081f5c]"
                >
                  {showNewPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            {/* Confirm Password Field */}
            <div>
              <label className="block text-sm font-semibold text-[#081f5c] mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <FiLock className="absolute left-3 top-3.5 text-[#374375] text-lg" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your new password"
                  className={`w-full pl-10 pr-10 py-2.5 border-2 rounded-lg focus:outline-none transition-colors ${
                    errorarr.includes('confirmPassword')
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-[#d0e3ff] focus:border-[#081f5c]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-3.5 text-[#374375] text-lg hover:text-[#081f5c]"
                >
                  {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            {/* Password Requirements */}
            <div className="bg-[#fffcf5] p-4 rounded-lg text-sm text-[#374375] border-l-4 border-[#081f5c]">
              <p className="font-semibold text-[#081f5c] mb-2">Password Requirements:</p>
              <ul className="space-y-1 text-xs">
                <li>✓ Minimum 6 characters</li>
                <li>✓ Confirm must match new password</li>
              </ul>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#081f5c] to-[#374375] text-white font-bold py-2.5 rounded-lg hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed mt-6"
            >
              {loading ? 'Resetting...' : 'Reset Password'}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-1 border-t border-[#d0e3ff]"></div>
            <span className="px-3 text-[#374375] text-sm">or</span>
            <div className="flex-1 border-t border-[#d0e3ff]"></div>
          </div>

          {/* Login Link */}
          <p className="text-center text-[#374375] text-sm">
            Remember your password?{' '}
            <a
              href="/login"
              className="text-[#081f5c] font-semibold hover:underline"
            >
              Sign In
            </a>
          </p>
        </div>

        {/* Security Note */}
        <div className="mt-6 text-center text-[#374375] text-xs">
          <p>🔒 Your password is encrypted and secure</p>
        </div>
      </div>
    </div>
  );
}
