import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import ResponsivePagination from 'react-responsive-pagination';

export default function Topics() {
  const [topics, setTopics] = useState([]);
  const [imagePath, setImagePath] = useState("");
  const [currentPage,setCurrentPage]=useState(1);
  const [totalPages,setTotalPages]=useState();

  const handlePageChange=(page)=>{
    setCurrentPage(page)
  }

  useEffect(() => {
    axios
      .post("http://localhost:5000/api/website/topics/view", {
        limit: 30,
      })
      .then((result) => {
        if (result.data._status == true) {
          setTopics(result.data._data);
          setImagePath(result.data.image_path);
          setTotalPages(result.data._pagination.total_pages)
        }
      })
      .catch(() => {
        toast.error("Something went wrong!!");
      });
  }, []);

  return (
    <>
      <div>
        <div className="flex gap-7 flex-wrap pb-5 pl-10">
          {topics.map((val, ind) => (
            <div
              key={val._id}
              className="basis-full  sm:basis-[calc(50%-12px)] lg:basis-[18%] bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 border-2 border-transparent hover:border-[#567C8D]"
            >
              <div className="overflow-hidden bg-gray-200 h-48">
                <img
                  src={`${imagePath}/${val.image}`}
                  alt=""
                  className="animate rounded w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h2 className="px-0 quote text-2xl font-semibold mb-3 text-[#567C8D]">
                  {val.name}
                </h2>
                <Link key={ind} to={`/quiz-topics/${val.slug}`}>
                  <button className="w-full uppercase py-3 px-4 text-sm font-bold text-white bg-gradient-to-r from-[#567C8D] to-[#2F4156] hover:from-[#2F4156] hover:to-[#567C8D] rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md">
                    Open
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="pb-5">
          <ResponsivePagination
      total={totalPages}
      current={currentPage}
      onPageChange={page => handlePageChange(page)}
      containerClassName="flex justify-center gap-1"
      pageItemClassName="inline-flex items-center rounded-md border text-sm"
      activeItemClassName="border-blue-700 bg-blue-700 text-white shadow-sm"
      inactiveItemClassName="border-slate-300 text-slate-600 shadow-sm hover:bg-blue-700 hover:text-white hover:shadow-lg"
      disabledItemClassName="pointer-events-none border-slate-300 text-slate-600 opacity-50"
      pageLinkClassName="px-3 py-2"
    />
        </div>
      </div>
    </>
  );
}
