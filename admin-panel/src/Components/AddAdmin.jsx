import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";

export default function AddAdmin() {
  const navigate=useNavigate();
  const param=useParams();
  const [errors, setErrors] = useState([]);
  const [selectedGender,setSelectedGender]=useState('');
  const [details,setDetails]=useState('');
  const [updateId,setUpdateId]=useState('')
  const [selectedImage,setSelectedImage]=useState('')
  
  let handleimagechange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result);
      };
      reader.readAsDataURL(file);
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

  useEffect(()=>{
    if(param){
      if(param.id!="" && param.id!=undefined){
        setUpdateId(param.id);
        axios.post(`http://localhost:5000/api/admin/admins/details/${param.id}`)
        .then((result)=>{
          if(result.data._status==true){
            setDetails(result.data._data)
            setSelectedGender(result.data._data.gender)
            if(result.data._data.image!="" && result.data._data.image!=undefined){
              setSelectedImage(result.data.image_path+"/"+result.data._data.image)
            }
          }
        })
        .catch(()=>{
          
        })
      }
    } 
  },[])

  const formHandler = (event) => {
    const form = event.target;
    const fields = form.querySelectorAll("input");
    var newErrors = [];

    event.preventDefault();

    fields.forEach((field) => {
      if (field.name != "image") {
        if (!field.value.trim()) {
          newErrors.push(field.name);
        }
      }
    });
    if (newErrors.length == 1 && newErrors[0] == "") {
      newErrors = [];
    }
    newErrors = [...new Set(newErrors)];
    setErrors(newErrors);

    if (newErrors.length == 0) {
      if(updateId!=""){
        axios
        .put(`http://localhost:5000/api/admin/admins/update/${updateId}`,event.target)
        .then((result) => {
          if (result.data._status == true) {
            toast.success(result.data._message);
            event.target.reset();
            navigate('/admin/admin-listing')
          } else {
            toast.error(result.data._message);
          }
        })
        .catch(() => {
          toast.error("Something went wrong!!");
        });
      }else{
        axios
        .post("http://localhost:5000/api/admin/admins/create",event.target)
        .then((result) => {
          if (result.data._status == true) {
            toast.success(result.data._message);
            event.target.reset();
            navigate('/admin/admin-listing')
          } else {
            toast.error(result.data._message);
          }
        })
        .catch(() => {
          toast.error("Something went wrong!!");
        });
      }
      
    }
  };
  return (
    <>
      {/* Section one started */}
      <section className="flex justify between">
        <div className="basis-[18%] h-screen">
          <Sidebar />
        </div>
        <div className="basis-[82%]">
          <div className="">
            <h1 className="title mt-5 px-2 text-[#374375] text-xl border-l-2 ml-2 font-bold">
             
              {
                      updateId!=""
                      ?
                      "Update Admin"
                      :
                      "Create Admin"
                    }
            </h1>
            <p className="title my-1 px-2  text-sm  ml-2 font-bold">
              <a href="#" className="text-[#3E8EF7]">
                Dashboard
              </a>
              / {
                      updateId!=""
                      ?
                      "Update Admin"
                      :
                      "Create Admin"
                    }
            </p>
          </div>
          <div className="py-5 px-7">
            <form
              className="recent p-4 flex justify-between gap-5"
              onSubmit={formHandler}
              autoComplete="off"
            >
              <div className="basis-[30%]">
                {!selectedImage && (
                  <label
                    for="dropzone-file"
                    class="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600"
                  >
                    <div class="flex flex-col items-center justify-center pt-5 pb-6">
                      <svg
                        class="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 20 16"
                      >
                        <path
                          stroke="currentColor"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                        />
                      </svg>
                      <p class="mb-2 text-sm text-gray-500 dark:text-gray-400">
                        <span class="font-semibold">Click to upload</span> or
                        drag and drop
                      </p>
                      <p class="text-xs text-gray-500 dark:text-gray-400">
                        SVG, PNG, JPG or GIF (MAX. 800x400px)
                      </p>
                    </div>
                  </label>
                )}

                {selectedImage && (
                  <label
                    for="dropzone-file"
                    class="flex flex-col items-center justify-center w-[300px] h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600"
                  >
                    <img src={selectedImage} className="w-[300px] h-64" for="dropzone-file" />
                  </label>
                )}

                <div class="flex items-center justify-center w-full">
                  <input
                    id="dropzone-file"
                    accept="image/*"
                    type="file"
                    name="image"
                    class="hidden"
                    onChange={handleimagechange}
                  />
                </div>
              </div>
              <div className="basis-[70%]">
                <div className="pb-3">
                  <label
                    for="name"
                    class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    onKeyUp={errorHandler}
                    defaultValue={details.name}
                    class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                    placeholder="Enter your name"
                    name="name"
                  />
                  {
                  errors.includes('name')
                  ?
                  <p className="text-red-600 text-xs">Name is required</p>
                  :
                  ""
                }
                </div>
                <div className="pb-3">
                  <label
                    for="email"
                    class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                  >
                    Email
                  </label>
                  <input
                    type="text"
                    onKeyUp={errorHandler}
                    defaultValue={details.email}
                    id="email"
                    class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                    placeholder="Enter your email"
                    name="email"
                  />
                  {
                  errors.includes('email')
                  ?
                  <p className="text-red-600 text-xs">Email is required</p>
                  :
                  ""
                }
                </div>
                {
                  updateId!=""
                  ?
                  ""
                  :
                  <div className="pb-3">
                  <label
                    for="password"
                    class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                  >
                    Password
                  </label>
                  <input
                    type="password"
                    onKeyUp={errorHandler}
                    defaultValue={details.mobile_number}
                    id="password"
                    class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                    placeholder="Enter mobile number"
                    name="password"
                  />
                  {
                  errors.includes('password')
                  ?
                  <p className="text-red-600 text-xs">Password is required</p>
                  :
                  ""
                }
                </div>
                }
                
                <div className="pb-3">
                  <label
                    for="mobile_number"
                    class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                  >
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    onKeyUp={errorHandler}
                    defaultValue={details.mobile_number}
                    id="mobile_number"
                    class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                    placeholder="Enter mobile number"
                    name="mobile_number"
                  />
                  {
                  errors.includes('mobile_number')
                  ?
                  <p className="text-red-600 text-xs">Mobile Number is required</p>
                  :
                  ""
                }
                </div>
                <div className="pb-3">
                  <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1">
                    Gender
                  </label>
                  <div className="flex gap-2">
                    <div className="flex gap-2">
                       <input
                          type="radio"
                          checked={selectedGender=="Male"}
                          id="Male"
                          class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block  p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                          name="gender"
                          value="Male"
                          onChange={()=>setSelectedGender("Male")}
                        />
                      <label for="Male" className="basis-[50%]">
                        Male
                      </label>
                    </div>

                    <div className="flex gap-2">
                       <input
                          type="radio"
                          checked={selectedGender=="Female"}
                          id="Female"
                          class="shadow-xs ml-15 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block  p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                          name="gender"
                          onChange={()=>setSelectedGender("Female")}
                          value="Female"
                        />
                      <label for="Female">
                       
                        Female
                      </label>
                    </div>
                  </div>
                  {
                  errors.includes('gender')
                  ?
                  <p className="text-red-600 text-xs">Gender is required</p>
                  :
                  ""
                }
                </div>
                <div className="pb-3">
                  <label
                    for="address"
                    class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                  >
                    Address
                  </label>
                  <textarea
                    id="address"
                    defaultValue={details.address}
                    class="shadow-xs resize-none border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                    placeholder="Enter address"
                    name="address"
                    onKeyUp={errorHandler}
                  ></textarea>
                  {
                  errors.includes('address')
                  ?
                  <p className="text-red-600 text-xs">Address is required</p>
                  :
                  ""
                }
                </div>
                <div className="pb-3 pt-2">
                  <button
                    type="submit"
                    class="block mb-2 text-sm font-medium text-white bg-[#374375] dark:text-white py-1.5 rounded px-3"
                  >
                    {
                      updateId!=""
                      ?
                      "Update Admin"
                      :
                      "Create Admin"
                    }
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
