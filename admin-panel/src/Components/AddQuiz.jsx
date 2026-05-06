import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Cookies from "js-cookie" 

export default function AddQuiz() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState([]);
  const [updateProfile,setUpdateProfile]=useState("")
  const [topics, setTopics] = useState([]);
  const [details, setDetails] = useState("");
  const [updateId, setUpdateId] = useState('');
  const [selectedImage,setSelectedImage]=useState('');
  const [adminDetails,setAdminDetails]=useState('');
  const [topicName,setTopicName]=useState('')
  const [quiz, setQuiz] = useState("");
  const params = useParams();

   useEffect(()=>{
     axios
      .post(
        "http://localhost:5000/api/admin/admin-login/view-profile",
        {},
        {
          headers: {
            Authorization: `Bearer ${Cookies.get("admin_login")}`,
          },
        },
      )
      .then((result) => {
        if (result.data._status == true) {
          setAdminDetails(result.data._data);
        } else {
          toast.error(result.data._message);
        }
      })
      .catch(() => {
        toast.error("Something went wrong!!");
      });
  },[])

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

  useEffect(() => {
    if (params) {
      if (params.id != "" && params.id != undefined) {
        setUpdateId(params.id)
        axios
          .post(`http://localhost:5000/api/admin/quizs/details/${params.id}`)
          .then((result) => {
            if (result.data._status == true) {
              setDetails(result.data._data);
              setQuiz(result.data._data.quiz);
              if(result.data._data.image!="" && result.data._data.image!=undefined){
              setSelectedImage(result.data.image_path+"/"+result.data._data.image)
            }
            } else {
              toast.error(result.data._message);
            }
          })
          .catch(() => {
            toast.error("Something went wrong!!");
          });
      }
    }
  }, []);

  useEffect(() => {
    axios
      .post("http://localhost:5000/api/admin/topics/view")
      .then((result) => {
        if (result.data._status == true) {
          setTopics(result.data._data);
        } else {
        }
      })
      .catch(() => {});
  }, []);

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
  const formHnadler = (event) => {
    event.preventDefault();
    const form = event.target;
    const fields = form.querySelectorAll("input");
    var newErrors = [];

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
      if (updateId == "" || updateId == undefined) {
        axios
          .post("http://localhost:5000/api/admin/quizs/create", event.target)
          .then((result) => {
            if (result.data._status == true) {
              toast.success(result.data._message);
              event.target.reset();
              navigate("/quiz/view");
            } else {
              toast.error(result.data._message);
            }
          })
          .catch(() => {
            toast.error("Something went wrong!!");
          });

          axios.put('http://localhost:5000/api/admin/admin-login/update-profile',{
            quiz_name:event.target.name.value,
            quiz_topic:event.target.topic_id.value
          },
            {
              headers:{
                Authorization:`Bearer ${Cookies.get('admin_login')}`
              }
            }
          )
          .then((result)=>{
            if(result.data._status==true){
              setUpdateProfile(result.data._data)
            }
          })
          .catch(()=>{
          })
          
      } else {
          axios
          .put(
            `http://localhost:5000/api/admin/quizs/update/${updateId}`,
            event.target,
          )
          .then((result) => {
            if (result.data._status == true) {
              toast.success(result.data._message);
              event.target.reset();
              navigate("/quiz/view");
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
        <div className="basis-[18%] ">
          <Sidebar />
        </div>
        <div className="basis-[82%] ">
          <div className="">
            <h1 className="title mt-5 px-2 text-[#374375] text-xl border-l-2 ml-2 font-bold">
              {updateId == "" ? "Create Quiz" : "Update Quiz"}
            </h1>
            <p className="title my-1 px-2  text-sm  ml-2 font-bold">
              <a href="#" className="text-[#3E8EF7]">
                Dashboard
              </a>
              /{updateId == "" ? "Create Quiz" : "Update Quiz"}
            </p>
          </div>
          <div className="py-5 px-7">
            <form
              className="recent p-4 "
              onSubmit={formHnadler}
              autoComplete="off"
            >
              <div className="">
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
                    class="flex flex-col items-center justify-center w-[250px] h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600"
                  >
                    <img src={selectedImage} className="w-[250px] h-64" for="dropzone-file" />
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
              <div className="">
                <div className="flex gap-3">
                  <div className="py-3 basis-[49%]">
                    <label
                      for="name"
                      class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                    >
                      Quiz Name
                    </label>
                    <input
                      type="text"
                      defaultValue={details.name}
                      id="name"
                      class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                      placeholder="Enter your name"
                      name="name"
                      onKeyUp={errorHandler}
                    />
                    {errors.includes("name") ? (
                      <p className="text-sm text-red-600">Name is required</p>
                    ) : (
                      ""
                    )}
                  </div>
                  <div className="py-3 hidden">
                  <label
                    for="created_by"
                    class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                  >
                    Created By
                  </label>
                  <input
                    type="text"
                    value={adminDetails.name}
                    id="created_by"
                    class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                    placeholder="Enter created by"
                    name="created_by"
                  />
                  {errors.includes("created_by") ? (
                    <p className="text-red-500 text-xs pl-1 pt-1">
                      Created By is required
                    </p>
                  ) : (
                    ""
                  )}
                </div>
                  <div className="py-3 basis-[49%]">
                    <label
                      for="topic_id"
                      class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                    >
                      Topic
                    </label>
                    <select
                      name="topic_id"
                      onChange={errorHandler}
                      className="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                    >
                      <option value="">Select a topic</option>
                      {topics.map((val, ind) => {
                        return (
                          <option
                            value={val._id}
                            selected={details!=""? val.name == details.topic_id.name ? true : false:""}
                          >
                            {val.name}
                          </option>
                        );
                      })}
                    </select>
                  </div>
                  {errors.includes("topic") ? (
                    <p className="text-sm text-red-600">Topic is required</p>
                  ) : (
                    ""
                  )}
                </div>

                <div>
                  <div className="py-3">
                    <label
                      for="ques1"
                      class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                    >
                      Question 1
                    </label>
                    <input
                      type="text"
                      onKeyUp={errorHandler}
                      defaultValue={quiz?.question_1?.question}
                      id="ques1"
                      class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                      placeholder="Enter Question"
                      name="ques1"
                    />
                    {errors.includes("ques1") ? (
                      <p className="text-sm text-red-600">
                        Question is required
                      </p>
                    ) : (
                      ""
                    )}
                  </div>

                  <div className=" pb-3">
                    <label
                      for="options_1"
                      class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                    >
                      <p>Options for question 1 (With Answer)</p>
                    </label>
                    <div className="flex gap-2">
                      <div className="basis-[19%]">
                        <input
                          type="text"
                          defaultValue={quiz?.question_1?.options?.optiona}
                          id="option-1-a"
                          onKeyUp={errorHandler}
                          class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                          placeholder="Enter option 1"
                          name="option_1_a"
                        />
                        {errors.includes("option_1_a") ? (
                          <p className="text-sm text-red-600">
                            Option a is required
                          </p>
                        ) : (
                          ""
                        )}
                      </div>
                      <div className="basis-[19%]">
                        <input
                          type="text"
                          onKeyUp={errorHandler}
                          defaultValue={quiz?.question_1?.options?.optionb}
                          id="option-1-b"
                          class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                          placeholder="Enter option 2"
                          name="option_1_b"
                        />
                        {errors.includes("option_1_b") ? (
                          <p className="text-sm text-red-600">
                            Option b is required
                          </p>
                        ) : (
                          ""
                        )}
                      </div>
                      <div className="basis-[19%]">
                        <input
                          type="text"
                          onKeyUp={errorHandler}
                          defaultValue={quiz?.question_1?.options?.optionc}
                          id="option-1-c"
                          class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                          placeholder="Enter option 3"
                          name="option_1_c"
                        />
                        {errors.includes("option_1_c") ? (
                          <p className="text-sm text-red-600">
                            Option c is required
                          </p>
                        ) : (
                          ""
                        )}
                      </div>
                      <div className="basis-[19%]">
                        <input
                          type="text"
                          defaultValue={quiz?.question_1?.options?.optiond}
                          id="option-1-d"
                          onKeyUp={errorHandler}
                          class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                          placeholder="Enter option 4"
                          name="option_1_d"
                        />
                        {errors.includes("option_1_d") ? (
                          <p className="text-sm text-red-600">
                            Option d is required
                          </p>
                        ) : (
                          ""
                        )}
                      </div>
                    </div>
                  </div>

                  <div className=" pb-3">
                    <label
                      for="answer1"
                      class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                    >
                      Answer 1
                    </label>
                    <input
                      type="text"
                      defaultValue={quiz?.question_1?.answer}
                      onKeyUp={errorHandler}
                      id="answer1"
                      class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                      placeholder="Enter correct answer from the above options"
                      name="answer1"
                    />
                    {errors.includes("answer1") ? (
                      <p className="text-sm text-red-600">Answer is required</p>
                    ) : (
                      ""
                    )}
                  </div>
                </div>

                <div>
                  <div className="py-3">
                    <label
                      for="ques2"
                      class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                    >
                      Question-2
                    </label>
                    <input
                      type="text"
                      onKeyUp={errorHandler}
                      defaultValue={quiz?.question_2?.question}
                      id="ques2"
                      class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                      placeholder="Enter Question"
                      name="ques2"
                    />
                    {errors.includes("ques2") ? (
                      <p className="text-sm text-red-600">
                        Question is required
                      </p>
                    ) : (
                      ""
                    )}
                  </div>

                  <div className=" pb-3">
                    <label
                      for="options_2"
                      class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                    >
                      Options for question 2 (With Answer)
                    </label>
                    <div className="flex gap-2">
                      <div className="basis-[19%]">
                        <input
                          type="text"
                          onKeyUp={errorHandler}
                          defaultValue={quiz?.question_2?.options?.optiona}
                          id="option-2-a"
                          class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                          placeholder="Enter option 1"
                          name="option_2_a"
                        />
                        {errors.includes("option_2_a") ? (
                          <p className="text-sm text-red-600">
                            Option a is required
                          </p>
                        ) : (
                          ""
                        )}
                      </div>
                      <div className="basis-[19%]">
                        <input
                          type="text"
                          defaultValue={quiz?.question_2?.options?.optionb}
                          onKeyUp={errorHandler}
                          id="option_2_b"
                          class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                          placeholder="Enter option 2"
                          name="option_2_b"
                        />
                        {errors.includes("option_2_b") ? (
                          <p className="text-sm text-red-600">
                            Option b is required
                          </p>
                        ) : (
                          ""
                        )}
                      </div>
                      <div className="basis-[19%]">
                        <input
                          type="text"
                          defaultValue={quiz?.question_2?.options?.optionc}
                          onKeyUp={errorHandler}
                          id="option_2_c"
                          class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                          placeholder="Enter option 3"
                          name="option_2_c"
                        />
                        {errors.includes("option_2_c") ? (
                          <p className="text-sm text-red-600">
                            Option c is required
                          </p>
                        ) : (
                          ""
                        )}
                      </div>
                      <div className="basis-[19%]">
                        <input
                          type="text"
                          defaultValue={quiz?.question_2?.options?.optiond}
                          onKeyUp={errorHandler}
                          id="option_2_d"
                          class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                          placeholder="Enter option 4"
                          name="option_2_d"
                        />
                        {errors.includes("option_2_d") ? (
                          <p className="text-sm text-red-600">
                            Option d is required
                          </p>
                        ) : (
                          ""
                        )}
                      </div>
                    </div>
                  </div>

                  <div className=" pb-3">
                    <label
                      for="answer2"
                      class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                    >
                      Answer-2
                    </label>
                    <input
                      type="text"
                      onKeyUp={errorHandler}
                      defaultValue={quiz?.question_2?.answer}
                      id="answer2"
                      class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                      placeholder="Enter correct answer from the above options"
                      name="answer2"
                    />
                    {errors.includes("answer2") ? (
                      <p className="text-sm text-red-600">Answer is required</p>
                    ) : (
                      ""
                    )}
                  </div>
                </div>

                <div>
                  <div className="py-3">
                    <label
                      for="ques3"
                      class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                    >
                      Question-3
                    </label>
                    <input
                      type="text"
                      defaultValue={quiz?.question_3?.question}
                      onKeyUp={errorHandler}
                      id="ques3"
                      class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                      placeholder="Enter Question"
                      name="ques3"
                    />
                    {errors.includes("ques3") ? (
                      <p className="text-sm text-red-600">
                        Question is required
                      </p>
                    ) : (
                      ""
                    )}
                  </div>

                  <div className=" pb-3">
                    <label
                      for="options_3"
                      class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                    >
                      Options for question 3 (With Answer)
                    </label>
                    <div className="flex gap-2">
                      <div className="basis-[19%]">
                        <input
                          type="text"
                          defaultValue={quiz?.question_3?.options?.optiona}
                          id="option_3_a"
                          onKeyUp={errorHandler}
                          class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                          placeholder="Enter option 1"
                          name="option_3_a"
                        />
                        {errors.includes("option_3_a") ? (
                          <p className="text-sm text-red-600">
                            Option a is required
                          </p>
                        ) : (
                          ""
                        )}
                      </div>
                      <div className="basis-[19%]">
                        <input
                          type="text"
                          defaultValue={quiz?.question_3?.options?.optionb}
                          id="option_3_b"
                          onKeyUp={errorHandler}
                          class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                          placeholder="Enter option 2"
                          name="option_3_b"
                        />
                        {errors.includes("option_3_b") ? (
                          <p className="text-sm text-red-600">
                            Option b is required
                          </p>
                        ) : (
                          ""
                        )}
                      </div>
                      <div className="basis-[19%]">
                        <input
                          type="text"
                          defaultValue={quiz?.question_3?.options?.optionc}
                          id="option_3_c"
                          onKeyUp={errorHandler}
                          class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                          placeholder="Enter option 3"
                          name="option_3_c"
                        />
                        {errors.includes("option_3_c") ? (
                          <p className="text-sm text-red-600">
                            Option c is required
                          </p>
                        ) : (
                          ""
                        )}
                      </div>
                      <div className="basis-[19%]">
                        <input
                          type="text"
                          id="option_3_d"
                          onKeyUp={errorHandler}
                          defaultValue={quiz?.question_3?.options?.optiond}
                          class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                          placeholder="Enter option 4"
                          name="option_3_d"
                        />
                        {errors.includes("option_3_d") ? (
                          <p className="text-sm text-red-600">
                            Option d is required
                          </p>
                        ) : (
                          ""
                        )}
                      </div>
                    </div>
                  </div>

                  <div className=" pb-3">
                    <label
                      for="answer3"
                      class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                    >
                      Answer-3
                    </label>
                    <input
                      type="text"
                      defaultValue={quiz?.question_3?.answer}
                      id="answer3"
                      onKeyUp={errorHandler}
                      class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                      placeholder="Enter correct answer from the above options"
                      name="answer3"
                    />
                    {errors.includes("answer3") ? (
                      <p className="text-sm text-red-600">Answer is required</p>
                    ) : (
                      ""
                    )}
                  </div>
                </div>
                <div>
                  <div className="py-3">
                    <label
                      for="ques4"
                      class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                    >
                      Question-4
                    </label>
                    <input
                      type="text"
                      defaultValue={quiz?.question_4?.question}
                      id="ques4"
                      onKeyUp={errorHandler}
                      class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                      placeholder="Enter Question"
                      name="ques4"
                    />
                    {errors.includes("ques4") ? (
                      <p className="text-sm text-red-600">
                        Question is required
                      </p>
                    ) : (
                      ""
                    )}
                  </div>

                  <div className=" pb-3">
                    <label
                      for="options_4"
                      class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                    >
                      Options for question 4 (With Answer)
                    </label>
                    <div className="flex gap-2">
                      <div className="basis-[19%]">
                        <input
                          type="text"
                          id="option_4_a"
                          onKeyUp={errorHandler}
                          defaultValue={quiz?.question_4?.options?.optiona}
                          class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                          placeholder="Enter option 1"
                          name="option_4_a"
                        />
                        {errors.includes("option_4_a") ? (
                          <p className="text-sm text-red-600">
                            Option a is required
                          </p>
                        ) : (
                          ""
                        )}
                      </div>
                      <div className="basis-[19%]">
                        <input
                          type="text"
                          defaultValue={quiz?.question_4?.options?.optionb}
                          id="option_4_b"
                          onKeyUp={errorHandler}
                          class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                          placeholder="Enter option 2"
                          name="option_4_b"
                        />
                        {errors.includes("option_4_b") ? (
                          <p className="text-sm text-red-600">
                            Option b is required
                          </p>
                        ) : (
                          ""
                        )}
                      </div>
                      <div className="basis-[19%]">
                        <input
                          type="text"
                          defaultValue={quiz?.question_4?.options?.optionc}
                          id="option_4_c"
                          onKeyUp={errorHandler}
                          class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                          placeholder="Enter option 3"
                          name="option_4_c"
                        />
                        {errors.includes("option_4_c") ? (
                          <p className="text-sm text-red-600">
                            Option c is required
                          </p>
                        ) : (
                          ""
                        )}
                      </div>
                      <div className="basis-[19%]">
                        <input
                          type="text"
                          defaultValue={quiz?.question_4?.options?.optiond}
                          id="option_4_d"
                          onKeyUp={errorHandler}
                          class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                          placeholder="Enter option 4"
                          name="option_4_d"
                        />
                        {errors.includes("option_4_d") ? (
                          <p className="text-sm text-red-600">
                            Option d is required
                          </p>
                        ) : (
                          ""
                        )}
                      </div>
                    </div>
                  </div>

                  <div className=" pb-3">
                    <label
                      for="answer4"
                      class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                    >
                      Answer-4
                    </label>
                    <input
                      type="text"
                      defaultValue={quiz?.question_4?.answer}
                      id="answer4"
                      onKeyUp={errorHandler}
                      class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                      placeholder="Enter correct answer from the above options"
                      name="answer4"
                    />
                    {errors.includes("answer4") ? (
                      <p className="text-sm text-red-600">Answer is required</p>
                    ) : (
                      ""
                    )}
                  </div>
                </div>

                <div>
                  <div className="py-3">
                    <label
                      for="ques5"
                      class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                    >
                      Question-5
                    </label>
                    <input
                      type="text"
                      defaultValue={quiz?.question_5?.question}
                      id="ques5"
                      onKeyUp={errorHandler}
                      class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                      placeholder="Enter Question"
                      name="ques5"
                    />
                    {errors.includes("ques5") ? (
                      <p className="text-sm text-red-600">
                        Question is required
                      </p>
                    ) : (
                      ""
                    )}
                  </div>

                  <div className=" pb-3">
                    <label
                      for="options_5"
                      class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                    >
                      Options for question 5 (With Answer)
                    </label>
                    <div className="flex gap-2">
                      <div className="basis-[19%]">
                        <input
                          type="text"
                          onKeyUp={errorHandler}
                          defaultValue={quiz?.question_5?.options?.optiona}
                          id="option_5_a"
                          class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                          placeholder="Enter option 1"
                          name="option_5_a"
                        />
                        {errors.includes("option_5_a") ? (
                          <p className="text-sm text-red-600">
                            Option a is required
                          </p>
                        ) : (
                          ""
                        )}
                      </div>
                      <div className="basis-[19%]">
                        <input
                          type="text"
                          defaultValue={quiz?.question_5?.options?.optionb}
                          id="option_5_b"
                          onKeyUp={errorHandler}
                          class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                          placeholder="Enter option 2"
                          name="option_5_b"
                        />
                        {errors.includes("option_5_b") ? (
                          <p className="text-sm text-red-600">
                            Option b is required
                          </p>
                        ) : (
                          ""
                        )}
                      </div>
                      <div className="basis-[19%]">
                        <input
                          type="text"
                          onKeyUp={errorHandler}
                          defaultValue={quiz?.question_5?.options?.optionc}
                          id="option_5_c"
                          class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                          placeholder="Enter option 3"
                          name="option_5_c"
                        />
                        {errors.includes("option_5_c") ? (
                          <p className="text-sm text-red-600">
                            Option c is required
                          </p>
                        ) : (
                          ""
                        )}
                      </div>
                      <div className="basis-[19%]">
                        <input
                          type="text"
                          defaultValue={quiz?.question_5?.options?.optiond}
                          id="option_5_d"
                          onKeyUp={errorHandler}
                          class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                          placeholder="Enter option 4"
                          name="option_5_d"
                        />
                        {errors.includes("option_5_d") ? (
                          <p className="text-sm text-red-600">
                            Option d is required
                          </p>
                        ) : (
                          ""
                        )}
                      </div>
                    </div>
                  </div>

                  <div className=" pb-3">
                    <label
                      for="answer5"
                      class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                    >
                      Answer-5
                    </label>
                    <input
                      type="text"
                      onKeyUp={errorHandler}
                      defaultValue={quiz?.question_5?.answer}
                      id="answer5"
                      class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                      placeholder="Enter correct answer from the above options"
                      name="answer5"
                    />
                    {errors.includes("answer5") ? (
                      <p className="text-sm text-red-600">Answer is required</p>
                    ) : (
                      ""
                    )}
                  </div>
                </div>

                <div className="pb-3 pt-2">
                  <button
                    onClick={errorHandler}
                    class="block mb-2 text-sm font-medium text-white bg-[#374375] dark:text-white py-1.5 rounded px-3"
                  >
                    {updateId == "" ? "Create Quiz" : "Update Quiz"}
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
