import React, { use, useEffect, useState } from "react";
import { IoIosSearch } from "react-icons/io";
import Sidebar from "./Sidebar";
import { FaEye } from "react-icons/fa";
import axios from "axios";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import ResponsivePagination from "react-responsive-pagination";

export default function AdminsListing() {
  const [filterLogo, setFilterLogo] = useState(false);
  const [selectedRecords, setSelectedRecords] = useState([]);
  const [deleteField, setDeleteField] = useState(true);
  const [activeStatus, setActiveStatus] = useState(true);
  const [openDialouge, setOpenDialouge] = useState(false);
  const [imagePath, setImagePath] = useState("");
  const [admins, setAdmins] = useState([]);
  const [totalPages, setTotalPages] = useState();
  const [currentPage, setCurrentPage] = useState(1);
  const [applyFilter, setApplyFilter] = useState("");
  const [details, setDetails] = useState(true);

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

  const clearFilter = () => {
    setApplyFilter("");
  };

  const openPopUp = (id) => {
    setOpenDialouge(!openDialouge);
    setDetails(!details);
  };

  const filtered = (event) => {
    event.preventDefault();
    if (filterLogo == true) {
      var filterData = {
        name: event.target.name.value,
      };
      setApplyFilter(filterData);
    } else {
      var filterData = {
        name: event.target.value,
      };
      setApplyFilter(filterData);
      console.log(event.target.value);
    }
  };

  const showFilter = (e) => {
    if (applyFilter != "") {
      setApplyFilter("");
    }
    setFilterLogo(!filterLogo);
  };

  const singleCheckSelect = (id) => {
    if (selectedRecords.includes(id)) {
      const updated = selectedRecords.filter((val) => {
        if (val !== id) {
          return val;
        }
      });
      setSelectedRecords(updated);
    } else {
      setSelectedRecords([...selectedRecords, id]);
    }
  };

  const allSelect = () => {
    if (selectedRecords.length == admins.length) {
      setSelectedRecords([]);
    } else {
      const selected = [];
      admins.map((val) => {
        selected.push(val._id);
      });
      setSelectedRecords(selected);
    }
  };

  const deleteRecords = () => {
    axios
      .put("http://localhost:5000/api/admin/admins/delete", {
        ids: selectedRecords,
      })
      .then((result) => {
        if (result.data._status == true) {
          toast.success(result.data._message);
          setDeleteField(!deleteField);
          setSelectedRecords([]);
        } else {
          toast.error(result.data._message);
        }
      })
      .catch(() => {
        toast.error("Something went wrong!!");
      });
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const changeStatus = () => {
    axios
      .put("http://localhost:5000/api/admin/admins/change-status", {
        ids: selectedRecords,
      })
      .then((result) => {
        if (result.data._status == true) {
          toast.success(result.data._message);
          setActiveStatus(!activeStatus);
          setSelectedRecords([]);
        } else {
          toast.error(result.data._message);
        }
      })
      .catch(() => {
        toast.error("Something went wrong!! ");
      });
  };

  useEffect(() => {
    axios
      .post("http://localhost:5000/api/admin/admins/view", {
        name: applyFilter.name,
        page: currentPage,
      })
      .then((result) => {
        if (result.data._status == true) {
          setAdmins(result.data._data);
          setTotalPages(result.data._pagination.total_pages);
          setImagePath(result.data.image_path);
          // setCurrentPage(result.data._pagination.current_page)
        } else {
          toast.error(result.data._message);
        }
      })
      .catch(() => {
        // toast.error("Something went wrong!!");
      });
  }, [deleteField, activeStatus, applyFilter, currentPage, totalPages]);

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
                Admins Listing
              </h1>
              <p className="title my-1 px-2  text-sm  ml-2 font-bold">
                <a href="#" className="text-[#3E8EF7]">
                  Dashboard
                </a>
                / Admins
              </p>
            </div>
            <div className="flex justify-end gap-3 px-3">
              <div className="">
                {filterLogo == 1 ? (
                  <button
                    className="bg-[#d0e3ff] p-1 text-[#374375] cursor-pointer rounded-lg"
                    onClick={showFilter}
                  >
                    Remove Filter
                  </button>
                ) : (
                  <button
                    className="bg-[#d0e3ff] cursor-pointer p-1 text-[#374375] rounded-lg"
                    onClick={showFilter}
                  >
                    Apply Filter
                  </button>
                )}
              </div>
              <div>
                <button
                  className="bg-[#d0e3ff] cursor-pointer p-1 mr-5 text-[#374375] rounded-lg"
                  onClick={openPopUp}
                >
                  <Link to="/admin/add">Create Admin</Link>
                </button>
              </div>
            </div>

            {/* filter and table section */}
            <div className="outerDiv ">
              {/* filter section */}

              {filterLogo == 1 ? (
                <form
                  onSubmit={filtered}
                  autoComplete="off"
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
                        Filter Admins
                      </button>
                      <button
                        onClick={clearFilter}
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
              <div className="companyInfo1">
                <div className="recent m-7 rounded-lg tableSection">
                  <div className=" flex py-7 px-6 justify-between">
                    <div className="flex gap-3 items-center  justify-between">
                      {selectedRecords.length == 0 ? (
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
                      ) : (
                        <>
                          <button
                            className="bg-red-700 px-3 py-1 text-white rounded-lg"
                            onClick={deleteRecords}
                          >
                            Delete All
                          </button>
                          <button
                            className="bg-green-700 px-3 py-1 text-white rounded-lg"
                            onClick={changeStatus}
                          >
                            Change Status
                          </button>
                        </>
                      )}
                    </div>
                    <div className=" flex  px-3 rounded-lg self-center py-1">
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
                            <th scope="col" class="px-6 py-3">
                              <input
                                type="checkbox"
                                className="mr-2"
                                onClick={allSelect}
                                checked={
                                  selectedRecords.length > 0 &&
                                  selectedRecords.length == admins.length
                                    ? true
                                    : false
                                }
                              />
                              SELECT
                            </th>
                            <th scope="col" class="px-6 py-3">
                              Name
                            </th>
                            <th scope="col" class="px-6 py-3">
                              Email
                            </th>
                            <th scope="col" class="px-6 py-3">
                              Gender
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
                          {admins.length > 0 ? (
                            admins.map((val, ind) => {
                              return (
                                <tr
                                  class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200"
                                  key={ind}
                                >
                                  <td class="px-6 py-4">
                                    <input
                                      type="checkbox"
                                      checked={selectedRecords.includes(
                                        val._id,
                                      )}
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
                                  <td class="px-6 py-4">{val.gender}</td>
                                  <td class="px-6 py-4">
                                    {val.image != "" ? (
                                      <img
                                        src={`${imagePath}/${val.image}`}
                                        width="50px"
                                      />
                                    ) : (
                                      "N/A"
                                    )}
                                  </td>
                                  <td class="px-6 py-4">
                                    {val.status == true ? (
                                      <p className="text-green-600 font-bold">
                                        Active
                                      </p>
                                    ) : (
                                      <p className="text-red-600 font-bold">
                                        Inactive
                                      </p>
                                    )}
                                  </td>
                                  <td class="px-9 py-4 text-lg">
                                    <Link to={`/admin/update/${val._id}`}>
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
                                class="px-6 py-4 font-medium text-center font-bold text-gray-900 whitespace-nowrap dark:text-white"
                                colSpan={6}
                              >
                                No Records Found!!
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div className="py-5 m-auto">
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
