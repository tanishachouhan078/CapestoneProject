import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";

export default function QuizUi() {
  const params = useParams();
  const [topicId, setTopicId] = useState("");
  const [quiz, setQuiz] = useState("");
  const [parentSlug, setParentSlug] = useState("");
  const [imagePath, setImagePath] = useState("");
  useEffect(() => {
    if (params) {
      if (params.slug != "" && params.slug != undefined) {
        axios
          .post("http://localhost:5000/api/website/topics/view", {
            slug: params.slug,
          })
          .then((result) => {
            if (result.data._status == true) {
              setTopicId(result.data._data[0]._id);
            } else {
              toast.error(result.data._message);
            }
          })
          .catch(() => {
            toast.error("Something went wrong!!");
          });
      }
       else{
      axios
        .post("http://localhost:5000/api/website/quiz/view")
        .then((result) => {
          if (result.data._status == true) {
            setQuiz(result.data._data);
            setImagePath(result.data.image_path);
          } else {
            toast.error(result.data._message);
          }
        })
        .catch(() => {
          toast.error("Something went wrong!!");
        });
    }
    }
   
  }, [params.slug]);

  useEffect(() => {
    if (topicId != "" && topicId != undefined) {
      axios
        .post("http://localhost:5000/api/website/quiz/view", {
          topic_id: topicId,
        })
        .then((result) => {
          if (result.data._status == true) {
            setQuiz(result.data._data);
            setImagePath(result.data.image_path);
          } else {
            toast.error(result.data._message);
          }
        })
        .catch(() => {
          toast.error("Something went wrong!!");
        });
    }
  }, [topicId]);

  return (
    <>
      <div className="main min-h-screen">
        <section className="submain ">

          <div className="w-[100%] m-auto my-5 flex flex-wrap  gap-4 rounded-md ">
            {quiz.length > 0 ? (
              quiz.map((val, ind) => {
                return (
                  <div className=" bg-white border border-gray-200 rounded-lg basis-full sm:basis-1/2 lg:basis-1/4 shadow-sm dark:bg-gray-800 dark:border-gray-700">
                    <Link to="#">
                      <img
                        className="rounded-t-lg w-full h-64 sm:h-72 lg:h-80 object-cover"
                        src={`${imagePath}/${val.image}`}
                        alt=""
                      />
                    </Link>
                    <div className="p-5">
                      <Link to="#">
                        <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                          {val.name}
                        </h5>
                      </Link>
                      <p className="text-sm mb-3 ">
                        Click the button below to play.
                      </p>
                      <Link
                        to={`${val.slug}`}
                        className="inline-flex w-full justify-center items-center px-5 font-bold py-2 text-sm text-center text-white bg-[#2F4156] rounded-lg focus:ring-4 focus:outline-none "
                      >
                        Play
                      </Link>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="font-bold text-xl text-gray-600">
                No Records Found!!
              </p>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
