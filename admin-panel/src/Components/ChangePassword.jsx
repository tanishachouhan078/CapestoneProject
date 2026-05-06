import React, { useState } from "react";
import { toast } from "react-toastify";
import { FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import axios from "axios";
import Sidebar from "./Sidebar";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

export default function ChangePassword() {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorarr, setErrorArr] = useState([]);
  const navigate = useNavigate();

  const errorHandler = (event) => {
    const fieldName = event.target.name;

    if (errorarr.includes(fieldName)) {
      const updated = errorarr.filter((val) => {
        return val != fieldName;
      });
      setErrorArr(updated);
    } else {
      setErrorArr([...errorarr, fieldName]);
    }
  };

  const updateHandler = (event) => {
    event.preventDefault();
    const form = event.target;
    const fields = form.querySelectorAll("input");
    let newErrors = [];

    console.log(fields)

    fields.forEach((field) => {
      if (!field.value.trim()) {
        newErrors.push(field.name);
      }
    });

    newErrors = [...new Set(newErrors)];
    setErrorArr(newErrors);

    if (newErrors.length === 0) {

      axios
        .put(
          "http://localhost:5000/api/website/admin-login/change-password",
          event.target,
          {
            headers: {
              Authorization: `Bearer ${Cookies.get("admin_login")}`,
            },
          },
        )
        .then((result) => {
          if (result.data._status == true) {
            toast.success(result.data._message);
            navigate("/");
            setLoading(true);
          } else {
            toast.error(result.data._message);
          }
        })
        .catch(() => {
          toast.error("Something went wrong!!");
        });
    }
  };

  return (
    <div className="flex">
      <div className="basis-[18%] h-screen ">
        <Sidebar />
      </div>
      <div className="basis-[82%] bg-gradient-to-b from-[#f9fafb] to-[#f3f4f6] min-h-screen p-8">
        <div className="">
          <h1 className="title text-3xl font-bold text-[#081f5c] mb-2">
            Change Password
          </h1>
          <p className="text-[#374375] text-sm mb-8">
            Update your account password securely
          </p>
          <div className="welcomecard bg-white rounded-xl shadow-md p-8 m-auto mt-5 max-w-2xl">
            <form onSubmit={updateHandler} className=" m-auto space-y-6">
              <div>
                <label className="block text-sm font-semibold text-[#081f5c] mb-2">
                  Current Password
                </label>
                <div className="relative">
                  <FiLock className="absolute left-3 top-3.5 text-[#374375] text-lg" />
                  <input
                    type={showCurrentPassword ? "text" : "password"}
                    name="current_password"
                    placeholder="Enter your current password"
                    className="w-full pl-10 pr-10 py-2.5 border-2 rounded-lg focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-3 top-3.5 text-[#374375] text-lg hover:text-[#081f5c]"
                  >
                    {showCurrentPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#081f5c] mb-2">
                  New Password
                </label>
                <div className="relative">
                  <FiLock className="absolute left-3 top-3.5 text-[#374375] text-lg" />
                  <input
                    type={showNewPassword ? "text" : "password"}
                    name="new_password"
                    placeholder="Enter your new password"
                    className="w-full pl-10 pr-10 py-2.5 border-2 rounded-lg focus:outline-none transition-colors"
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
              <div>
                <label className="block text-sm font-semibold text-[#081f5c] mb-2">
                  Confirm New Password
                </label>
                <div className="relative">
                  <FiLock className="absolute left-3 top-3.5 text-[#374375] text-lg" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirm_password"
                    placeholder="Enter your confirm password"
                    className="w-full pl-10 pr-10 py-2.5 border-2 rounded-lg focus:outline-none transition-colors"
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
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-[#081f5c] to-[#374375] text-white font-bold py-3 rounded-lg hover:shadow-md transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed mt-8"
              >
                {loading ? "Updating Password..." : "Update Password"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
