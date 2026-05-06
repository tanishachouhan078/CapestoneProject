import React, { use, useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import { IoIosSearch } from "react-icons/io";
import { FaEye } from "react-icons/fa";
import axios from "axios";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import ResponsivePagination from "react-responsive-pagination";

export default function UsersListing() {
  const [updateId, setUpdateId] = useState("");
  const [totalPages,setTotalPages]=useState();
  const [currentPage,setCurrentPage]=useState(1);
  const [filterLogo, setFilterLogo] = useState(false);
  const [selectedRecords, setSelectedRecords] = useState([]);
  const [deleteField, setDeleteField] = useState(true);
  const [openDialouge, setOpenDialouge] = useState(false);
  const [imagePath,setImagePath]=useState('')
  const [users, setUsers] = useState([]);
  const [applyFilter, setApplyFilter] = useState("");

  const openPopUp = () => {
    setOpenDialouge(!openDialouge);
  };

  const handlePageChange=(page)=>{
    setCurrentPage(page)
  }

  const showFilter = (e) => {
    if(applyFilter!=""){
      setApplyFilter("")
    }
    setFilterLogo(!filterLogo);
  };

  const clearFilter=()=>{
    setApplyFilter("")
  }

  const filtered = (event) => {
    var filterData={}
    event.preventDefault();
    if (event.target.name.value != "" && event.target.name.value != undefined) {
      filterData = {
        name: event.target.name.value,
      };
    } else {
      filterData = {
        name: event.target.value,
      };
    }

    setApplyFilter(filterData);
    console.log(applyFilter)
  };

  const changeStatus = () => {
    axios
      .put("http://localhost:5000/api/admin/users/change-status", {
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
        toast.error("Something went wrong");
      });
  };

  const deleteAll = () => {
    axios
      .put("http://localhost:5000/api/admin/users/delete", {
        ids: selectedRecords,
      })
      .then((result) => {
        if (result.data._status == true) {
          toast.success(result.data._data);
          setSelectedRecords([]);
        } else {
          toast.error(result.data._message);
        }
      })
      .catch(() => {
        toast.error("Something went wrong!!");
      });
  };

  const allCheckSelect = (event) => {
    if (selectedRecords.length == users.length) {
      setSelectedRecords([]);
    } else {
      const selected = [];
      users.map((val, ind) => {
        selected.push(val._id);
      });
      setSelectedRecords(selected);
    }
  };

  const singleCheckSelect = (id) => {
    if (selectedRecords.includes(id)) {
      var updated = selectedRecords.filter((val) => {
        if (id != val) {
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
      .post("http://localhost:5000/api/admin/users/view", {
        name:applyFilter.name,
        page:currentPage,
      })
      .then((result) => {
        if (result.data._status == true) {
          setUsers(result.data._data);
          setTotalPages(result.data._pagination.total_pages);
        } else {
        }
      })
      .catch(() => {});
  }, [applyFilter,selectedRecords,currentPage,totalPages]);

  return (
    <>
      <div>
        {/* Section one started */}
        <section className="flex justify-between">
          <div className="basis-[18%] h-screen">
            <Sidebar />
          </div>
          <div className="basis-[82%]">
            <div className="">
              <h1 className="title mt-5 px-2 text-[#374375] text-xl border-l-2 ml-2 font-bold">
                Users Listing
              </h1>
              <p className="title my-1 px-2  text-sm  ml-2 font-bold">
                <a href="#" className="text-[#3E8EF7]">
                  Dashboard
                </a>
                / Users
              </p>
            </div>
            <div className="flex justify-end gap-3 px-7">
              <div className="">
                {filterLogo == 1 ? (
                  <span
                    className="bg-[#d0e3ff] p-1 text-[#374375]  cursor-pointer rounded-lg"
                    onClick={showFilter}
                  >
                    Remove Filter
                  </span>
                ) : (
                  <span
                    className="bg-[#d0e3ff] p-1 text-[#374375] cursor-pointer rounded-lg"
                    onClick={showFilter}
                  >
                    Apply Filter
                  </span>
                )}
              </div>
            </div>

            {/* filter and table section */}
            <div className="outerDiv ">
              {/* filter section */}

              {filterLogo == 1 ? (
                <form
                  onSubmit={filtered}
                  className="recent mx-7 mt-5 py-2 rounded-lg "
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
                      <button className="ml-10 bg-[#374375] text-white px-2 py-1 rounded">
                        {" "}
                        Filter Users{" "}
                      </button>
                      <button onClick={clearFilter} className="ml-5 bg-[#374375] text-white px-2 py-1 rounded">
                        {" "}
                        Clear
                      </button>
                    </div>
                  </div>
                </form>
              ) : (
                ""
              )}
              <div className="companyInfo1">
                <div className="recent m-7 rounded-lg tableSection">
                  <div className=" flex py-7 items-center px-6 justify-between">
                    <div className="flex gap-3 justify-between">
                      {selectedRecords.length > 0 ? (
                        <>
                          <button
                            onClick={deleteAll}
                            className="bg-red-700 py-1 px-3 text-white rounded-lg cursor-pointer"
                          >
                            Delete All
                          </button>
                          <button
                            onClick={changeStatus}
                            className="bg-green-700 py-1 px-3 text-white rounded-lg cursor-pointer"
                          >
                            Change Status
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            className="bg-red-700 py-1 px-3 text-white rounded-lg cursor-not-allowed"
                            disabled
                          >
                            Delete All
                          </button>
                          <button
                            className="bg-green-700 py-1 px-3 text-white rounded-lg cursor-not-allowed"
                            disabled
                          >
                            Change Status
                          </button>
                        </>
                      )}
                    </div>
                    <div className=" flex px-3 rounded-lg self-center py-1">
                      <form class="max-w-md mx-auto">
                        <label
                          for="default-search"
                          class="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white"
                        >
                          Search
                        </label>
                        <div class="relative">
                          <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            <svg
                              class="w-4 text-gray-500 dark:text-gray-400"
                              aria-hidden="true"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 20 20"
                            >
                              <path
                                stroke="currentColor"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="2"
                                d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                              />
                            </svg>
                          </div>
                          <input
                            type="search"
                            id="default-search"
                            onKeyUp={filtered}
                            class="block w-full p-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                            placeholder="Search Mockups, Logos..."
                            name="name"
                            required
                          />
                        </div>
                      </form>
                    </div>
                  </div>
                  <div className="">
                    <div class="relative mx-2 ">
                      <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                        <thead class="text-sm  text-gray-800 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                          <tr className="bg-blue-100 rounded">
                            <th scope="col" class="px-6 flex gap-2 py-3">
                              <input
                                type="checkbox"
                                onClick={allCheckSelect}
                                checked={
                                  selectedRecords.length > 0 &&
                                  selectedRecords.length == users.length
                                    ? true
                                    : false
                                }
                              />
                              <span>Selected</span>
                            </th>
                            <th scope="col" class="px-6 py-3">
                              Name
                            </th>
                            <th scope="col" class="px-6 py-3">
                              Email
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
                          {users.length > 0 ? (
                            users.map((val, ind) => {
                              return (
                                <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                                  <td class="px-6 py-4">
                                    <input
                                      type="checkbox"
                                      checked={
                                        selectedRecords.includes(val._id)
                                          ? true
                                          : false
                                      }
                                      onClick={() => singleCheckSelect(val._id)}
                                    />
                                  </td>
                                  <td
                                    scope="row"
                                    class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                                  >
                                    {val.name}
                                  </td>
                                  <td class="px-6 py-4">{val.email}</td>
                                  <td class="px-6 py-4">
                                    {
                                      val.image!=""
                                      ?
                                      <img src={`${imagePath}/${val.image}`} width="50px"/>
                                      :
                                      "N/A"
                                    }
                                  </td>
                                  <td class="px-6 py-4">
                                    {val.status == true ? (
                                      <span className="text-green-600 font-bold">
                                        Active
                                      </span>
                                    ) : (
                                      <span className="text-red-600 font-bold">
                                        Inactive
                                      </span>
                                    )}
                                  </td>
                                  <td class="px-9 py-4 text-lg">
                                    <Link to={`/user-profile/${val._id}`}><FaEye /></Link>
                                  </td>
                                </tr>
                              );
                            })
                          ) : (
                            <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                              <td
                                scope="row"
                                colSpan={6}
                                class="px-6 py-4 font-bold text-center text-gray-600 whitespace-nowrap dark:text-white"
                              >No Records Found!!</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div className="py-5 ">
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
          </div>
        </section>
        {/* Section one ended */}
      </div>
    </>
  );
}
