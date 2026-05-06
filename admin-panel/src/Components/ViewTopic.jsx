import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import { FaEye } from "react-icons/fa";
import axios from "axios";
import { toast } from "react-toastify";
import { IoIosSearch } from "react-icons/io";
import { Link } from "react-router-dom";
import ResponsivePagination from "react-responsive-pagination";

export default function ViewTopic() {
  const [topics, setTopics] = useState([]);
  const [selectedRecords, setSelectedRecords] = useState([]);
  const [filter, setFilter] = useState("");
  const [filterLogo, setFilterLogo] = useState(false);
  const [openDialouge, setOpenDialouge] = useState(false);
  const [imagePath, setImagePath] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState();

  const openPopUp = (id) => {
    setOpenDialouge(!openDialouge);
    setErrors([]);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const clearFilter = () => {
    setFilter("");
  };

  const filtered = (event) => {
    event.preventDefault();
    const filterData = {
      name: event.target.name.value,
    };
    setFilter(filterData);
  };

  const showFilter = (e) => {
    if (filter != "") {
      setFilter("");
    }
    setFilterLogo(!filterLogo);
  };

  const allCheckselect = () => {
    if (selectedRecords.length == topics.length) {
      setSelectedRecords([]);
    } else {
      var updated = [];
      topics.map((val) => {
        updated = [...updated, val._id];
      });
      setSelectedRecords(updated);
    }
  };

  const deleteRecords = () => {
    axios
      .put("http://localhost:5000/api/admin/topics/delete", {
        ids: selectedRecords,
      })
      .then((result) => {
        if (result.data._status == true) {
          toast.success(result.data._message);
          setSelectedRecords([]);
        } else {
          toast.error(result.data._message);
        }
      })
      .catch(() => {
        toast.error("Something went wrong.");
      });
  };

  const changeStatus = () => {
    axios
      .put("http://localhost:5000/api/admin/topics/change-status", {
        ids: selectedRecords,
      })
      .then((result) => {
        if (result.data._status == true) {
          toast.success(result.data._message);
          setSelectedRecords([]);
        } else {
          toast.error(result.data._message);
        }
      })
      .catch(() => {
        toast.error("Something went wrong!!");
      });
  };

  const singleCheckSelect = (id) => {
    if (selectedRecords.includes(id)) {
      const updated = selectedRecords.filter((val) => {
        if (val != id) {
          return val;
        }
      });
      setSelectedRecords(updated);
    } else {
      setSelectedRecords([...selectedRecords, id]);
    }
  };

  useEffect(() => {
    axios
      .post("http://localhost:5000/api/admin/topics/view", {
        name: filter.name,
        page: currentPage,
      })
      .then((result) => {
        if (result.data._status == true) {
          setTopics(result.data._data);
          setImagePath(result.data.image_path);
          setTotalPages(result.data._pagination.total_pages);
        } else {
          toast.error(result.data._message);
        }
      })
      .catch(() => {
        toast.error("Something went wrong!!");
      });
  }, [selectedRecords, filter,currentPage,totalPages]);

  return (
    <>
      <section className="flex justify between">
        <div className="basis-[18%] h-screen">
          <Sidebar />
        </div>
        <div className="basis-[82%]">
          <div className="">
            <h1 className="title mt-5 px-2 text-[#374375] text-xl border-l-2 ml-2 font-bold">
              View Topics
            </h1>
            <p className="title my-1 px-2  text-sm  ml-2 font-bold">
              <a href="#" className="text-[#3E8EF7]">
                Dashboard
              </a>
              / View Topics
            </p>
          </div>
          <div className="flex justify-end gap-3 pr-9 ">
            <div className="">
              {filterLogo == 1 ? (
                <button
                  type="button"
                  className="bg-[#d0e3ff] cursor-pointer py-1.5 px-3 text-[#374375] font-bold text-sm rounded"
                  onClick={showFilter}
                >
                  Remove Filter
                </button>
              ) : (
                <button
                  type="button"
                  className="bg-[#d0e3ff] cursor-pointer py-1.5 px-3 text-[#374375] font-bold text-sm rounded"
                  onClick={showFilter}
                >
                  Apply Filter
                </button>
              )}
            </div>
            <div>
              <button
                className="bg-[#d0e3ff] cursor-pointer py-1.5 px-2 text-[#374375] font-bold text-sm rounded"
                onClick={showFilter}
              >
                <Link to={"/topic/add"}>Create Topic</Link>
              </button>
            </div>
          </div>
          <div className="py-5 px-7">
            {filterLogo == 1 ? (
              <form
                onSubmit={filtered}
                className="recent mx-2.5 mt-5 mb-5 py-2 rounded "
              >
                <div className="filterSection mx-2 ">
                  <h2 className="title text-xl">FILTERS</h2>
                  <div className="">
                    <input
                      type="text"
                      className="border pl-1 rounded border-gray-500 py-1 pr-20 my-3"
                      placeholder="Name"
                      name="name"
                    />
                    <button
                      type="submit"
                      className="ml-10 bg-[#374375] text-white px-2 py-1 rounded"
                    >
                      Filter Topics
                    </button>
                    <button
                      onClick={clearFilter}
                      type="reset"
                      className="ml-5 bg-[#374375] text-white px-2 py-1 rounded"
                    >
                      Clear
                    </button>
                  </div>
                </div>
              </form>
            ) : (
              ""
            )}
            <div className="">
              <div className="  my-2 mx-2.5 rounded tableSection">
                <div className=" flex py-2 px-6 justify-between">
                  <div className="flex gap-3 justify-between">
                    {selectedRecords.length > 0 ? (
                      <button
                        className="bg-red-700 px-3 text-white rounded-lg "
                        onClick={deleteRecords}
                      >
                        Delete All
                      </button>
                    ) : (
                      <button
                        className="bg-red-700 px-3 text-white rounded-lg cursor-not-allowed"
                        disabled
                      >
                        Delete All
                      </button>
                    )}

                    {selectedRecords.length > 0 ? (
                      <button
                        className="bg-green-700 px-3 text-white rounded-lg"
                        onClick={changeStatus}
                      >
                        Change Status
                      </button>
                    ) : (
                      <button
                        className="bg-green-700 px-3 text-white rounded-lg cursor-not-allowed"
                        disabled
                      >
                        Change Status
                      </button>
                    )}
                  </div>
                  <div className=" flex recent px-3 rounded-lg self-center py-1">
                    <input type="text" placeholder="Search..." />
                    <IoIosSearch className="text-xl" />
                  </div>
                </div>
              </div>
            </div>
            <div class="relative mx-2 recent p-5 rounded ">
              <table class=" p-5 w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                <thead class="text-sm  text-gray-800 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                  <tr className="bg-blue-100 rounded">
                    <th scope="col" class="px-6 py-3">
                      <input
                        type="checkbox"
                        checked={
                          selectedRecords.length > 0 &&
                          selectedRecords.length == topics.length
                            ? true
                            : false
                        }
                        onClick={allCheckselect}
                      />
                      <span className=" pl-2 font-bold">SELECT</span>
                    </th>
                    <th scope="col" class="px-6 py-3">
                      Name
                    </th>
                    <th scope="col" class="px-6 py-3">
                      Order
                    </th>
                    <th scope="col" class="px-6 py-3">
                      Image
                    </th>
                    <th scope="col" class="px-6 py-3">
                      Status
                    </th>
                    <th scope="col" class="px-6 py-3">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {topics.length > 0 ? (
                    topics.map((value, index) => {
                      return (
                        <tr
                          key={index}
                          class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200"
                        >
                          <td scope="col" class="px-6 py-3">
                            <input
                              type="checkbox"
                              onClick={() => singleCheckSelect(value._id)}
                              checked={
                                selectedRecords.includes(value._id)
                                  ? true
                                  : false
                              }
                            />
                          </td>
                          <td
                            scope="row"
                            class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                          >
                            {value.name}
                          </td>
                          <td class="px-6 py-4">{value.order}</td>
                          <td class="px-6 py-4">
                            {value.image != "" ? (
                              <img
                                src={`${imagePath}/${value.image}`}
                                width="50px"
                                className="h-[50px]"
                              />
                            ) : (
                              "N/A"
                            )}
                          </td>
                          <td class="px-6 py-4">
                            {value.status == 1 ? (
                              <p className="text-green-600 font-bold">Active</p>
                            ) : (
                              <p className="text-red-600 font-bold">Inactive</p>
                            )}
                          </td>
                          <td class="px-9 py-4 text-lg">
                            <Link to={`/topic/update/${value._id}`}>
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
                        class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white text-center font-bold"
                        colSpan={6}
                      >
                        No Record Found!!
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
              <div className="py-5">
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
      </section>
    </>
  );
}
