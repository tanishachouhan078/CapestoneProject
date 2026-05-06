import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import userImg from "../assets/images/userImage.jpeg";
import axios from "axios";
import Cookies from "js-cookie";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import ResponsivePagination from "react-responsive-pagination";

export default function AdminProfile() {
  var count=1
  const [selectedImage, setSelectedImage] = useState("");
  const [details, setDetails] = useState("");
  const [topics, setTopics] = useState([]);
  const [errors, setErrors] = useState([]);
  const [createdTopics, setCreatedTopics] = useState([]);
  const [createdQuiz, setCreatedQuiz] = useState([]);
  const [selectedgender, setSelectedGender] = useState("");
  const [totalPagesTopics,setTotalPagesTopics]=useState();
  const [currentPageTopics,setCurrentPageTopics]=useState(1);
  const [totalPagesQuiz,setTotalPagesQuiz]=useState();
  const [currentPageQuiz,setCurrentPageQuiz]=useState(1);
  const [skipTopic,setSkipTopic]=useState(0);
  const [skipQuiz,setSkipQuiz]=useState(0)
  const navigate = useNavigate();
  const dispatch = useDispatch();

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

  const handlePageChangeTopic=(page)=>{
    var limit=5;
    var skip=(page-1)*limit;
    setSkipTopic(skip)
    setCurrentPageTopics(page)

  }
  const handlePageChangeQuiz=(page)=>{
    var limit=5;
    var skip=(page-1)*limit;
    setCurrentPageQuiz(page)
    setSkipQuiz(skip)

  }

   const logoutHandler=(event)=>{
    dispatch(logout());
    var cookies = Cookies.get("admin_login");
        if(cookies=='' || cookies==undefined){
          toast.success("Logout Successfully!!")
            navigate('/login')
        }
    }


  const errorHandler = (event) => {
    var fieldName = event.target.name;

    if (errors.includes(fieldName)) {
      var updated = errors.filter((val) => {
        if (val != event.target.name) {
          return val;
        }
      });
      setErrors(updated);
    } else {
      setErrors([...errors, event.target.name]);
    }
  };

  useEffect(() => {
    axios
      .post("http://localhost:5000/api/admin/topics/view")
      .then((result) => {
        if (result.data._status == true) {
          setTopics(result.data._data);
        } else {
          toast.error(result.data._message);
        }
      })
      .catch((error) => {
        toast.error("Somethng went wrong!!");
      });
  }, []);

  useEffect(() => {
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
          setDetails(result.data._data);
          setSelectedGender(result.data._data.gender);
          setCreatedTopics(result.data._data.created_topics);
          setTotalPagesTopics(Math.ceil(result.data._data.created_topics.length/5))
          setCreatedQuiz(result.data._data.created_quizes);
          setTotalPagesQuiz(Math.ceil(result.data._data.created_quizes.length/5))
        } else {
          toast.error(result.data._message);
        }
      })
      .catch(() => {
        toast.error("Something went wrong!!");
      });
  }, []);

  const updatehandler = (event) => {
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

    console.log(newErrors)
    if (newErrors.length == 0) {
      console.log("hii")
      axios
        .put(
          "http://localhost:5000/api/admin/admin-login/update-profile",event.target,
          {
            headers: {
              Authorization: `Bearer ${Cookies.get("admin_login")}`,
            },
          },
        )
        .then((result) => {
          if (result.data._status == true) {
            navigate("/profile");
            toast.success(result.data._message);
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
    <>
      <section className="flex justify between">
        <div className="basis-[18%]">
          <Sidebar />
        </div>
        <div className="basis-[82%]">
          <div className="">
            <h1 className="title mt-5 px-2 text-[#374375] text-xl border-l-2 ml-2 font-bold">
              Profile
            </h1>
            <p className="title my-1 px-2  text-sm  ml-2 font-bold">
              <a href="#" className="text-[#3E8EF7]">
                Dashboard
              </a>
              / Profile
            </p>
          </div>
          <div>
            <button
              onClick={logoutHandler}
              className=" py-1 px-3 rounded font-bold ml-280  bg-red-600 text-white"
            >
              Logout
            </button>
          </div>
          <div className="p-5">
            <div className="recent p-5  flex justify between gap-5 mb-5">
              <div className="basis-[35%]  rounded ">
                <h3 className="text-center pb-2 font-bold underline uppercase title text-[#374375]">
                  Created Topics
                </h3>
                <div class="relative mx-2 ">
                  <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead class="text-sm  text-gray-800 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                      <tr className="bg-blue-100 rounded">
                        <th scope="col" class="px-6 py-3">
                          Topic Name
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {createdTopics.length > 0 ? 
                        createdTopics.map((val, ind) => {
                          if(ind>=skipTopic){
                            if(count<=5){
                              count++;
                              return(
                            <tr class="bg-white capitalize border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                              <td
                                scope="row"
                                class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                              >
                                {val}
                              </td>
                            </tr>
                             )
                            }
                          }
                        })
                       : 
                        <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                          <td
                            scope="row"
                            class="px-6 py-4 font-bold text-center text-gray-500 whitespace-nowrap dark:text-white"
                          >
                            No Records Found!!
                          </td>
                        </tr>
                      }
                    </tbody>
                  </table>
                  <div className="py-4">
                      <ResponsivePagination 
                      total={totalPagesTopics}
                      current={currentPageTopics}
                      onPageChange={(page) => handlePageChangeTopic(page)}
                      containerClassName="flex justify-center gap-x-1"
                      pageItemClassName="inline-flex items-center rounded-lg border border-transparent text-sm text-gray-800 focus:bg-gray-100 focus:outline-hidden dark:text-white dark:focus:bg-white/10"
                      activeItemClassName="bg-gray-200 hover:bg-gray-100 dark:bg-neutral-600 dark:hover:bg-white/10"
                      inactiveItemClassName="hover:bg-gray-100 dark:hover:bg-white/10"
                      disabledItemClassName="pointer-events-none opacity-50"
                      pageLinkClassName="px-3 py-2 focus:z-20"
                    />
                  </div>
                </div>
              </div>
              <div className="basis-[65%] rounded">
                <h3 className="text-center pb-2 font-bold uppercase title underline text-[#374375]">
                  Created Quiz
                </h3>
                <div class="relative mx-2 ">
                  <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead class="text-sm  text-gray-800 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                      <tr className="bg-blue-100 rounded">
                        <th scope="col" class="px-6 py-3">
                          Quiz Name
                        </th>
                        <th scope="col" class="px-6 py-3">
                          Topic
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {createdQuiz.length > 0 ? (
                        createdQuiz.map((val, ind) => {
                          if(ind>=skipQuiz){
                            
                          return (
                            <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                              <td
                                scope="row"
                                class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                              >
                                {" "}
                                {val.quiz_name}
                              </td>
                              {topics.length > 0
                                ? topics.map((value, ind) => {
                                    return val.quiz_topic == value._id ? (
                                      <td class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">{value.name}</td>
                                    ) : (
                                      ""
                                    );
                                  })
                                : ""}
                            </tr>
                          );
                          }
                          
                        })
                      ) : (
                        <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                          <td
                            scope="row"
                            colSpan={2}
                            class="px-6 py-4 font-bold text-gray-500 text-center whitespace-nowrap dark:text-white"
                          >
                            No Records Found!!
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                  <div className="py-4">
                    <ResponsivePagination 
                      total={totalPagesQuiz}
                      current={currentPageQuiz}
                      onPageChange={(page) => handlePageChangeQuiz(page)}
                      containerClassName="flex justify-center gap-x-1"
                      pageItemClassName="inline-flex items-center rounded-lg border border-transparent text-sm text-gray-800 focus:bg-gray-100 focus:outline-hidden dark:text-white dark:focus:bg-white/10"
                      activeItemClassName="bg-gray-200 hover:bg-gray-100 dark:bg-neutral-600 dark:hover:bg-white/10"
                      inactiveItemClassName="hover:bg-gray-100 dark:hover:bg-white/10"
                      disabledItemClassName="pointer-events-none opacity-50"
                      pageLinkClassName="px-3 py-2 focus:z-20"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="recent p-3">
              <h2 className="pt-2 font-bold uppercase text-lg">
                Your Details :
              </h2>
              <hr className="pb-2" />
              <form className="py-2" onSubmit={updatehandler}>
                <div className="w-[25%] rounded py-5 bg-[#374375] mb-5">
                  <div className="w-[70%] m-auto ">
                    {selectedImage && (
                      <label for="dropzone-file" class="">
                        <img
                          src={selectedImage}
                          className="rounded-[50%]  h-52"
                        />
                      </label>
                    )}
                    {!selectedImage && (
                      <label for="dropzone-file">
                        <img src={userImg} className="rounded-[50%] " />
                      </label>
                    )}

                    <label
                      for="dropzone-file"
                      class="w-[20px] h-4 cursor-pointer underline text-center pl-15 text-md text-white font-bold"
                    >
                      Edit Image
                    </label>
                    <div class="flex items-center justify-center w-full">
                      <input
                        id="dropzone-file"
                        onChange={handleimagechange}
                        accept="image/*"
                        type="file"
                        name="image"
                        class="hidden"
                      />
                    </div>
                  </div>
                </div>
                <div className="">
                  <label
                    for="name"
                    class="block mb-2 text-sm font-medium text-gray-900 dark:text-white pl-1"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    defaultValue={details.name}
                    id="name"
                    class="shadow-xs w-[70%] border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block  p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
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
                    defaultValue={details.email}
                    id="email"
                    class="shadow-xs  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-[70%] p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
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
                    defaultValue={details.mobile_number}
                    id="mobile_number"
                    class="shadow-xs mb-2 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-[70%] p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                    placeholder="Mobile Number"
                    name="mobile_number"
                  />
                </div>
                <div class="">
                  <label
                    for="gender"
                    class="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >
                    Gender
                  </label>
                  <div className="flex gap-10 ">
                    <div className="flex gap-2 pl-2">
                      <input
                        type="radio"
                        checked={selectedgender == "Male"}
                        onChange={(event) =>
                          setSelectedGender(event.target.value)
                        }
                        id="gender"
                        class="radioInput shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                        name="gender"
                        required
                        placeholder=""
                        value="Male"
                      />
                      Male
                    </div>

                    <br />
                    <div className="flex gap-2">
                      <input
                        type="radio"
                        checked={selectedgender == "Female"}
                        onChange={(event) =>
                          setSelectedGender(event.target.value)
                        }
                        id="gender"
                        class="radioInput shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                        name="gender"
                        required
                        placeholder=""
                        value="Female"
                      />
                      Female
                    </div>
                  </div>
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
                    defaultValue={details.address}
                    class="shadow-xs resize-none border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-[70%] p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
                    placeholder="Address"
                    name="address"
                  ></textarea>
                </div>
                <div className="pb-3 pt-5">
                  <button class="block mb-2 text-sm font-medium text-white bg-[#374375] dark:text-white py-1.5 rounded px-3">
                    Update
                  </button>
                </div>
              </form>
            </div>

            {/* Change Password Section */}
            <div className="recent p-3 mt-5">
              <Link>
                <h2  className="pt-2 font-bold uppercase text-lg text-[#374375]">
                  Change Password
                </h2>
              </Link>
              <hr className="pb-2" />
              <p className="text-sm text-gray-700 mb-4">
                Update your password to keep your account secure.
              </p>
              <Link
                to="/profile/change-password"
                className="inline-block px-4 py-2 bg-[#374375] text-white text-sm font-medium rounded-lg hover:bg-[#2d3560] transition"
              >
                Change Password
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
