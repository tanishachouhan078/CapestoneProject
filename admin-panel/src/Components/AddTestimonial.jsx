import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";

export default function AddTestimonial() {
  const navigate=useNavigate();
  const param=useParams();
  const [errors, setErrors] = useState([]);
  const [details,setDetails]=useState('');
  const [updateId,setUpdateId]=useState('')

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
        axios.post(`http://localhost:5000/api/admin/testimonials/details/${param.id}`)
        .then((result)=>{
          if(result.data._status==true){
            setDetails(result.data._data)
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
    event.preventDefault();
    if (newErrors.length == 1 && newErrors[0] == "") {
      newErrors = [];
    }
    newErrors = [...new Set(newErrors)];
    setErrors(newErrors);

    console.log(newErrors)
    if (newErrors.length == 0) {
      if(updateId!=""){
        axios
        .put(`http://localhost:5000/api/admin/testimonials/update/${updateId}`,event.target)
        .then((result) => {
          if (result.data._status == true) {
            toast.success(result.data._message);
            event.target.reset();
            navigate('/testimonial/view')
          } else {
            toast.error(result.data._message);
          }
        })
        .catch(() => {
          toast.error("Something went wrong!!");
        });
      }else{
        axios
        .post("http://localhost:5000/api/admin/testimonials/create",event.target)
        .then((result) => {
          if (result.data._status == true) {
            toast.success(result.data._message);
            event.target.reset();
            navigate('/testimonial/view')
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
                      "Update Testimonial"
                      :
                      "Create Testimonial"
                    }
            </h1>
            <p className="title my-1 px-2  text-sm  ml-2 font-bold">
              <a href="#" className="text-[#3E8EF7]">
                Dashboard
              </a>
              / {
                      updateId!=""
                      ?
                      "Update Testimonial"
                      :
                      "Create Testimonial"
                    }
            </p>
          </div>
          <div className="py-5 px-7">
            <form
              className="recent p-4 flex justify-between gap-5"
              onSubmit={formHandler}
              autoComplete="off"
            >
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
                    errors.includes("name")
                    ?
                    <p className="text-red-600 text-xs">Name is required</p>
                    : 
                    ""
                  }
                </div>
                
                <div className="pb-3">
                  <label
                    for="profession"
                    class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                  >
                    Profession
                  </label>
                  <input
                    type="text"
                    onKeyUp={errorHandler}
                    defaultValue={details.profession}
                    id="profession"
                    class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                    placeholder="Enter your profession"
                    name="profession"
                  />
                  {
                    errors.includes("profession")
                    ?
                    <p className="text-red-600 text-xs">Profession is required</p>
                    :
                    ""
                  }
                </div>
                <div className="pb-3">
                  <label
                    for="caption"
                    class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                  >
                    Short Caption
                  </label>
                  <input
                    type="text"
                    id="caption"
                    onKeyUp={errorHandler}
                    defaultValue={details.caption}
                    class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                    placeholder="Enter your name"
                    name="caption"
                  />
                  {
                    errors.includes("caption")
                    ?
                    <p className="text-red-600 text-xs">Caption is required</p>
                    : 
                    ""
                  }
                </div>
                <div className="pb-3">
                  <label
                    for="rating"
                    class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                  >
                    Rating
                  </label>
                  <input
                    type="tel"
                    defaultValue={details.rating}
                    onKeyUp={errorHandler}
                    id="rating"
                    class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                    placeholder="Enter rating out of 5"
                    name="rating"
                  />
                  {
                    errors.includes("rating")
                    ?
                    <p className="text-red-600 text-xs">Rating is required</p>
                    :
                    ""
                  }
                </div>
                <div className="pb-3">
                  <label
                    for="message"
                    class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                  >
                    Message
                  </label>
                  <textarea
                    defaultValue={details.message}
                    onKeyUp={errorHandler}
                    id="message"
                    class="shadow-xs resize-none border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                    placeholder="Enter message"
                    name="message"
                  ></textarea>
                  {
                    errors.includes("message")
                    ?
                    <p className="text-red-600 text-xs">Message is required</p>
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
                      "Update Testimonial"
                      :
                      "Create Testimonial"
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
