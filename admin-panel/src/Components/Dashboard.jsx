import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Cookies from "js-cookie";
import { toast } from "react-toastify";
import axios from "axios";
import { Link, Navigate, useNavigate } from "react-router-dom";
import ResponsivePagination from "react-responsive-pagination";
import { FaEye } from "react-icons/fa";

export default function Dashboard() {
  const [details, setDetails] = useState("");
  const [users, setUsers] = useState([]);
  const [quiz, setQuiz] = useState([]);
  const [totalRecords,setTotalRecords]=useState();
  const [topics, setTopics] = useState([]);
  const [imagePath, setImagePath] = useState("");
  const [totalPages, setTotalPages] = useState(20);
  const [currentPage, setCurrentPage] = useState(1);

  const handlePageChange=(page)=>{
    setCurrentPage(page)
  }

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
        } else {
          // toast.error(result.data._message);
        }
      })
      .catch(() => {
        // toast.error("Something went wrong!!");
      });

    axios
      .post("http://localhost:5000/api/admin/users/view")
      .then((result) => {
        if (result.data._status == true) {
          setUsers(result.data._data);
        } else {
          toast.error(result.data._data);
        }
      })
      .catch(() => {
        toast.error("Something went wrong!!");
      });

    axios
      .post("http://localhost:5000/api/admin/quizs/view", {
        limit: 5,
        page:currentPage
      })
      .then((result) => {
        if (result.data._status == true) {
          setQuiz(result.data._data);
          setTotalRecords(result.data._pagination.total_records);
          setTotalPages(result.data._pagination.total_pages);
          setImagePath(result.data.image_path);
        } else {
          toast.error(result.data._message);
        }
      })
      .catch(() => {
        toast.error("Something went wrong!!");
      });

    axios
      .post("http://localhost:5000/api/admin/topics/view")
      .then((result) => {
        if (result.data._status == true) {
          setTopics(result.data._data);
        } else {
          toast.error(result.data._message);
        }
      })
      .catch(() => {
        toast.error("Something went wrong!!");
      });
  }, [currentPage,totalPages]);
  return (
    <>
      <div className="flex">
        <div className="basis-[18%]">
          <Sidebar />
        </div>
        <div className=" basis-[82%]">
          <div>
            <h1 className="title my-5 px-2 text-[#374375] text-xl border-l-2 ml-2 font-bold">
              Dashboard
            </h1>
            <div className=" px-25 pb-10">
              <div className="welcomecard bg-[#fffcf5]  h-[150px] mb-5">
                <h2 className="text-3xl pt-5 px-5 font-bold underline  text-[#081f5c]">
                  Welcome{" "}
                  {details != "" && details != undefined
                    ? details.name
                    : "User"}
                  !
                </h2>
                <p className="px-5 py-1">
                  Create, view, and update the quiz and quiz's topics.
                </p>
              </div>
              <div className=" flex justify-between gap-2">
                <div className=" welcomecard basis-[31%] bg-[#d0e3ff] text-[#374375] p-5 font-bold shadow-xl h-[160px] rounded-md">
                  <h3 className="text-2xl  underline">Total Users :</h3>
                  <p className="text-6xl py-2 title">{users.length}</p>
                </div>
                <div className=" welcomecard basis-[31%] bg-[#d0e3ff] text-[#374375] p-5 font-bold shadow-xl h-[160px] rounded-md">
                  <h3 className="  text-2xl underline">Total Topics :</h3>
                  <p className="text-6xl py-2 title">{topics.length}</p>
                </div>
                <div className="welcomecard basis-[31%] bg-[#d0e3ff] text-[#374375] p-5 font-bold shadow-xl h-[160px] rounded-md">
                  <h3 className="text-2xl underline">Total Quiz :</h3>
                  <p className="text-6xl py-2 title">{totalRecords}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mx-5 ">
            <h3 className="title mt-5 px-20 text-[#081f5c] text-md uppercase font-bold">
              recent updates :
            </h3>
            <hr className="mx-20 mb-5 mt-2 text-[#D2D2D2]" />
            <div className="recent mx-20 p-3 ">
              <div class="relative overflow-x-auto">
                <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                  <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                    <tr className="bg-blue-100 rounded">
                      <th scope="col" class="px-6 py-3">
                        Quiz name
                      </th>
                      <th scope="col" class="px-6 py-3">
                        Topic
                      </th>
                      <th scope="col" class="px-6 py-3">
                        Created By
                      </th>
                      <th scope="col" class="px-6 py-3">
                        Image
                      </th>
                      <th scope="col" class="px-6 py-3">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-[#fffcf5] ">
                    {quiz.length > 0 ? (
                      quiz.map((val, ind) => {
                        return (
                          <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                            <td
                              scope="row"
                              class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                            >
                              {val.name}
                            </td>
                            <td class="px-6 py-4">{val.topic_id.name}</td>

                            <td class="px-6 py-4">{val.created_by}</td>
                            <td class="px-6 py-4">
                              {val.image != "" ? (
                                <img
                                  src={`${imagePath}/${val.image}`}
                                  className="h-[50px]"
                                  width="50px"
                                />
                              ) : (
                                "N/A"
                              )}
                            </td>
                            <td class="px-6 py-4">
                              <Link to={`/quiz/update/${val._id}`}>
                                <FaEye />
                              </Link>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                        <td
                          scope="row"
                          colSpan={5}
                          class="px-6 py-4 text-center font-bold text-gray-500 whitespace-nowrap dark:text-white"
                        >
                          No Records Found!!
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="py-3">
              <ResponsivePagination
                total={totalPages}
                current={currentPage}
                onPageChange={(page) => handlePageChange(page)}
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
    </>
  );
}
