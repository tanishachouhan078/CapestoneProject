import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate,  } from "react-router-dom";
import Cookies from "js-cookie";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { logout } from "../Redux Toolkit/loginSlice";

export default function ViewProfile() {
  const [selectedGender, setSelectedGender] = useState("");
  const [details, setDetails] = useState("");
  const [errors, setErrors] = useState([]);
  const dispatch=useDispatch();
  const navigate=useNavigate();

  const logoutHandler=(event)=>{
      dispatch(logout());
       var cookies = Cookies.get("user_login");
          if(cookies=='' || cookies==undefined){
            toast.success("Logout Successfully!!")
            navigate('/login')
          }
      }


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
    axios
      .post(
        "http://localhost:5000/api/website/user-login/view-profile",
        {},
        {
          headers: {
            Authorization: `Bearer ${Cookies.get("user_login")}`,
          },
        },
      )
      .then((result) => {
        if (result.data._status == true) {
          setDetails(result.data._data);
          setSelectedGender(result.data._data.gender);
        } else {
          toast.error(result.data._data);
        }
      })
      .catch(() => {
        toast.error("Something went wrong!!");
      });
  }, []);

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

    if (newErrors.length == 0) {
      axios
        .put(
          "http://localhost:5000/api/website/user-login/update-profile",
          event.target,
          {
            headers: {
              Authorization: `Bearer ${Cookies.get("user_login")}`,
            },
          },
        )
        .then((result) => {
          if (result.data._status == true) {
            toast.success(result.data._message);
          }
        })
        .catch(() => {
          toast.error("Something went wrong!!");
        });
    }
  };

  return (
    <>
      <div className="main">
        <section className=" submain pb-4 flex flex-col lg:flex-row justify-between gap-4 lg:gap-10 ">
          <div className="basis-full lg:basis-[22%]">
            <div className="pt-58  ">
              <ul className="py-6 space-y-3 text-base font-semibold text-center text-white">
                <li className="py-4 px-3 rounded-xl bg-gradient-to-r from-[#567C8D] to-[#2F4156] cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-x-1 hover:scale-105">
                  <Link to="/my-dashboard/view-profile"> View Profile</Link>
                </li>
                <li className="py-4 px-3 rounded-xl bg-gradient-to-r from-[#567C8D] to-[#2F4156] cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-x-1 hover:scale-105">
                  <Link to="/my-dashboard/change-password">
                    Change Password
                  </Link>
                </li>
                <li className="py-4 px-3 rounded-xl bg-gradient-to-r from-[#e74c3c] to-[#c0392b] cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-x-1 hover:scale-105">
                  <button onClick={logoutHandler}>Logout</button>
                </li>
              </ul>
            </div>
          </div>
          <div className="basis-full lg:basis-[78%] py-5 mb-[51px]">
            <h1 className="uppercase text-[#2F4156] quote pt-2 font-bold text-4xl md:text-5xl text-center mb-2">
              View Profile
            </h1>
            <p className="text-center text-sm text-gray-600 font-medium mb-6">
              home / my-dashboard / view-profile
            </p>
            <div className="my-6 mx-5 bg-gradient-to-br from-[#E8F1F7] to-[#D4E4F0] rounded-2xl shadow-lg border-t-4 border-[#567C8D]">
              <form className="pt-6 " onSubmit={updateHandler}>
                <div className="mx-4 pt-1">
                  <label className="block text-sm font-semibold text-[#2F4156] mb-2">
                    {" "}
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="shadow-xs border mt-2 border-blue-300 text-blue-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                    defaultValue={details.name}
                    onKeyUp={errorHandler}
                    placeholder="Enter name"
                  />
                  {errors.includes("name") ? (
                    <p className="text-red-600 pl-2 text-xs">
                      Name is required
                    </p>
                  ) : (
                    ""
                  )}
                </div>
                <div className="mx-4 pt-4">
                  <label className="block text-sm font-semibold text-[#2F4156] mb-2">
                    {" "}
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    defaultValue={details.email}
                    name="email"
                    onKeyUp={errorHandler}
                    className="shadow-xs mt-2 border border-blue-300 text-blue-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                    placeholder="Enter email"
                  />
                  {errors.includes("email") ? (
                    <p className="text-red-600 pl-2 text-xs">
                      Email is required
                    </p>
                  ) : (
                    ""
                  )}
                </div>
                <div className="mx-4 pt-4">
                  <label className="block text-sm font-semibold text-[#2F4156] mb-2">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    id="mobile_number"
                    defaultValue={details.mobile_number}
                    onKeyUp={errorHandler}
                    name="mobile_number"
                    className="shadow-xs mt-2 border border-blue-300 text-blue-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                    placeholder="Enter mobile number"
                  />
                  {errors.includes("mobile_number") ? (
                    <p className="text-red-600 pl-2 text-xs">
                      Mobile Number is required
                    </p>
                  ) : (
                    ""
                  )}
                </div>
                <div className="mx-4 pt-4">
                  <label
                    htmlFor="gender"
                    className="block text-sm font-semibold text-[#2F4156] mb-2"
                  >
                    Gender
                  </label>
                  <div className="flex mt-2 gap-10 ">
                    <div className="flex gap-2">
                      <input
                        type="radio"
                        id="gender"
                        checked={selectedGender == "Male"}
                        onChange={(event) =>
                          setSelectedGender(event.target.value)
                        }
                        className="radioInput shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                        name="gender"
                        value="Male"
                      />
                      Male
                    </div>

                    <br />
                    <div className="flex gap-2">
                      <input
                        type="radio"
                        id="gender"
                        checked={selectedGender == "Female"}
                        onChange={(event) =>
                          setSelectedGender(event.target.value)
                        }
                        className="radioInput shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                        name="gender"
                        value="Female"
                      />
                      Female
                    </div>
                  </div>
                </div>
                <div className="mx-4 pt-4">
                  <label className="block text-sm font-semibold text-[#2F4156] mb-2">
                    {" "}
                    Address
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    onKeyUp={errorHandler}
                    defaultValue={details.address}
                    className="shadow-xs mt-2 border border-blue-300 text-blue-900 text-sm resize-none rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                    placeholder="Enter address"
                  ></textarea>
                  {errors.includes("address") ? (
                    <p className="text-red-600 text-xs">Address is required</p>
                  ) : (
                    ""
                  )}
                </div>
                <div className="mx-4 py-6 flex gap-3">
                  <button className="uppercase text-sm font-bold px-6 py-3 bg-gradient-to-r from-[#567C8D] to-[#2F4156] text-white rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                    Update Profile
                  </button>
                  <button className="uppercase text-sm font-bold px-6 py-3 bg-gradient-to-r from-[#567C8D] to-[#2F4156] text-white rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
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
