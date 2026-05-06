import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

export default function Footer() {
  const [topics,setTopics]=useState([]);

  useEffect(()=>{
    axios.post('http://localhost:5000/api/website/topics/view',{
      limit:5,
    })
      .then((result)=>{
        if(result.data._status==true){
          setTopics(result.data._data)
          setImagePath(result.data.image_path)
        }
      })
      .catch(()=>{
        // toast.error("Something went wrong!!")
      })
  },[])

  return (
    <footer className="bg-[#2F4156] text-white">
      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h2 className="text-2xl font-bold">Trivia Trails</h2>
            <p className="mt-4 text-sm leading-6 text-slate-200">
              Build your knowledge with curated quizzes, helpful tips, and a
              modern learning experience for every topic.
            </p>
          </div>

          <div>
            <h3 className="font-semibold uppercase tracking-wide text-slate-100">
              Topics
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              {
                topics.length>0
                ?
                topics.map((val,ind)=>{
                  return(
                    <Link to={`/quiz-topics/${val.slug}`}><li className="">{val.name}</li></Link>
                  )
                })
                :
                ""
              }
              
            </ul>
          </div>

          <div>
            <h3 className="font-semibold uppercase tracking-wide text-slate-100">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              <li>Address: Ratanada</li>
              <li>Phone: 123-456-7890</li>
              <li>Email: test@gmail.com</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-500 pt-6 text-sm text-slate-300 sm:flex sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Trivia Trails. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
