import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaRegCircleCheck } from "react-icons/fa6";
import Cookies from "js-cookie";
import { toast } from "react-toastify";

export default function ForgotPassword() {
  const [errors, setErrors] = useState([]);
  const [sendEmail, setSendEmail] = useState(false);

  const forgotHandler = (event) => {
    const form = event.target;
    const fields = form.querySelectorAll("input , textarea");
    event.preventDefault();
    var newErrors = [];
    fields.forEach((field) => {
      if (!field.value.trim()) {
        newErrors.push(field.name);
      }
    });

    useEffect(() => {
      var cookies = Cookies.get("user_login");
      if (cookies != "" && cookies != undefined) {
        navigate("/");
      }
    },[]);

    newErrors = [...new Set(newErrors)];
    setErrors(newErrors);

    if (newErrors.length == 1 && newErrors[0] == "") {
      newErrors = [];
    }

    if (newErrors.length == 0) {
      axios
        .post(
          "http://localhost:5000/api/website/user-login/forgot-password",
          event.target,
        )
        .then((result) => {
          if (result.data._status == true) {
            setSendEmail(!sendEmail);
          } else {
            toast.error(result.data._message);
          }
        })
        .catch(() => {
          toast.error("Something went wrong!!");
        });
    }
  };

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

  return (
    <>
      <div className="main pt-40  h-[825px] pt-16 bg-gradient-to-r from-[#2F4156] via-[#ffffff] to-[#2F4156] text-white transition-all duration-300 shadow-lg hover:shadow-xl transform ">
        <section className=" submain pb-4 ">
          <div className="w-full max-w-lg m-auto py-5 mb-[51px]">
            <h1 className="uppercase text-[#2F4156] quote pt-2 font-bold text-4xl md:text-5xl text-center mb-2">
              Forgot Password
            </h1>
            <p className="text-center text-sm text-gray-600 font-medium mb-6">
              home / my-dashboard / forgot-password
            </p>
            <div className="my-6 mx-5 bg-gradient-to-br from-[#E8F1F7] to-[#D4E4F0] rounded-2xl shadow-lg border-t-4 border-[#567C8D]">
              <form
                className={`${sendEmail ? "pt-6 hidden" : "pt-6"}`}
                onSubmit={forgotHandler}
              >
                <div className="mx-6 pt-5">
                  <label className="block text-sm font-semibold text-[#2F4156] mb-2">
                    {" "}
                    Email
                  </label>
                  <input
                    type="text"
                    onKeyUp={errorHandler}
                    id="current_password"
                    name="email"
                    className="shadow-xs border mt-2 border-blue-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                    placeholder="Enter current password"
                  />
                  {errors.includes("email") ? (
                    <p className="text-red-600 text-xs">Email is required</p>
                  ) : (
                    ""
                  )}
                </div>
                <div className="mx-4 py-6 flex gap-3">
                  <button className="uppercase m-auto text-sm font-bold px-6 py-3 bg-gradient-to-r from-[#567C8D] to-[#2F4156] text-white rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                    Send
                  </button>
                </div>
              </form>
              <div className={`${sendEmail ? "pt-6" : "hidden"}`}>
                <div>
                  <FaRegCircleCheck className="text-5xl  m-auto bg-[#2F4156] rounded-full text-white" />
                </div>
                <div className="text-3xl mt-3 pl-6 text-[#2F4156] font-bold ">
                  Email Sent Successfully!!
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
