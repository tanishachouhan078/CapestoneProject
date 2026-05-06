"use client";
import React, { use, useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import axios from "axios";
import userImg from "../assets/images/userImage.jpeg";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";

export default function UserInfo() {
  const [userDetails, setUserDetails] = useState("");
  const [selectedImage, setSelectedImage] = useState("");
  const [details, setDetails] = useState("");
  const params = useParams();

  useEffect(() => {
    if (params) {
      if (params.id != " " && params.id != undefined) {
        axios
          .post(`http://localhost:5000/api/admin/users/details/${params.id}`)
          .then((result)=>{
            if(result.data._status==true){
              setDetails(result.data._data)
            }
            else{
              toast.error(result.data._message)
            }
          })
          .catch(()=>{
            toast.error("Something went wrong!!")
          });
      }
    }
  },[]);

  return (
    <>
      <div>
        {/* Section one started */}
        <section className="flex justify-between ">
          <div className="basis-[18%] h-screen">
            <Sidebar />
          </div>
          <div className="basis-[82%]">
            <div className="">
              <h1 className="title mt-5 px-2 text-[#374375] text-xl border-l-2 ml-2 font-bold">
                User Profile
              </h1>
              <p className="title my-1 px-2  text-sm  ml-2 font-bold">
                <a href="#" className="text-[#3E8EF7]">
                  Dashboard
                </a>
                / Users
              </p>
            </div>
            <div className="outerDiv">
              <div className="companyInfo1 userProfile">
                <div className="userInfo">
                  <h2 className="font-bold text-center">{userDetails.name}</h2>{" "}
                  <br />
                  <h2 className="font-bold text-center">{userDetails.email}</h2>
                </div>
              </div>
              <div className="mx-5">
                <div className="recent p-3 ">
                  <div className="flex gap-5 justify-between">
                    <div className="basis-[30%] rounded px-2 py-5 bg-[#374375]">
                      <div className="w-[70%]  m-auto px-5 pb-5 ">
                        <img
                          src={selectedImage == "" ? userImg : selectedImage}
                          className="rounded-[50%] "
                        />
                      </div>
                      <div className="font-bold uppercase px-2 text-white">
                        <p className="py-2 ">Total Quiz Played : </p>
                        <p>Performance : </p>
                      </div>
                    </div>
                    <div className="basis-[80%] rounded recent p-5 ">
                      <h2 className="pt-2 font-bold uppercase text-lg">
                        User Details :
                      </h2>
                      <hr className="pb-2" />
                      <form className="py-2">
                        <div className="">
                          <label
                            for="name"
                            class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                          >
                            Name
                          </label>
                          <input
                            type="text"
                            value={details.name}
                            id="name"
                            class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                            placeholder="Enter your name"
                            name="name"
                          />
                        </div>
                        <div className="pt-2">
                          <label
                            for="email"
                            class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                          >
                            Email
                          </label>
                          <input
                            type="text"
                            value={details.email}
                            id="email"
                            class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                            placeholder="Enter your email"
                            name="email"
                          />
                        </div>
                        <div className="pt-2">
                          <label
                            for="nmobile_numbere"
                            class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                          >
                            Mobile Number
                          </label>
                          <input
                            type="tel"
                            value={details.mobile_number}
                            id="mobile_number"
                            class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                            placeholder="Mobile Number"
                            name="mobile_number"
                          />
                        </div>
                        <div className="">
                          <label
                            for="gender"
                            class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                          >
                            Gender
                          </label>
                          <input
                            type="text"
                            id="gender"
                            value={details.gender}
                            class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                            placeholder="Gender"
                            name="gender"
                          />
                        </div>
                        <div className="pt-2">
                          <label
                            for="address"
                            class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                          >
                            Address
                          </label>
                          <textarea
                            id="address"
                            value={details.address}
                            class="shadow-xs resize-none border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                            placeholder="Address"
                            name="address"
                          ></textarea>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Section one ended */}
      </div>
    </>
  );
}
