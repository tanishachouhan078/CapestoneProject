import axios from "axios";
import React, { useEffect, useState } from "react";
import { PiNumberSquareOneBold } from "react-icons/pi";
import { PiNumberSquareTwoBold } from "react-icons/pi";
import { PiNumberSquareThreeBold } from "react-icons/pi";
import { PiNumberSquareFourBold } from "react-icons/pi";
import { PiNumberSquareFiveBold } from "react-icons/pi";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Cookies from "js-cookie";

export default function QuizPage() {
  const params = useParams();
  const [performance, setPerformance] = useState(0);
  const [currentPerformance, setCurrentPerformance] = useState(0);
  const [ques1, setQues1] = useState("");
  const [ques2, setQues2] = useState("");
  const [ques3, setQues3] = useState("");
  const [ques4, setQues4] = useState("");
  const [ques5, setQues5] = useState("");
  const [score, setScore] = useState(0);
  const [outOf, setOutOf] = useState(10);
  const [currentOutOf, setCurrentOutOf] = useState();
  const [quizName,setQuizName]=useState('');
  const [currentScore, setCurrentScore] = useState();
  const [currentQuiz, setCurrentQuiz] = useState(1);
  const [playedQuestions, setPlayedQuestions] = useState([]);
  const [quiz, setQuiz] = useState("");
  const [quizSubmit, setQuizSubmit] = useState(false);


  useEffect(() => {
    if (params) {
      if (params.slug != "" && params.slug != undefined) {
        axios
          .post("http://localhost:5000/api/website/quiz/view", {
            slug: params.slug,
          })
          .then((result) => {
            if (result.data._status == true) {
              setQuiz(result.data._data);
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
      .post(
        "http://localhost:5000/api/website/user-login/view-profile",
        {},
        {
          headers: {
            Authorization: `Bearer ${Cookies.get("user_login")}`,
          },
        },
      )
      .then((result) => {
        if (result.data._status == true) {
          setCurrentScore(result.data._data.score_history);
          setCurrentOutOf(result.data._data.out_of);
          setQuizName(result.data._data.name);
        } else {
          toast.error(result.data._message);
        }
      })
      .catch(() => {
        toast.error("Something went wrong!!");
      });
  }, []);

  const checkQues1 = (event) => {
    if (
      event.target.value.trim() == quiz[0]?.quiz?.question_1?.answer.trim() &&
      !playedQuestions.includes("question1")
    ) {
      const currentScore = score + 2;
      setScore(currentScore);
      toast.success("Correct Answer!!");
      setQues1("true");
      
    } else {
      if (!playedQuestions.includes("question1")) {
        setQues1("false");
        toast.error("Incorrect Answer!!");
      }
    }

    if (!playedQuestions.includes("question1")) {
      setPlayedQuestions([...playedQuestions, "question1"]);
    }
  };

  const checkQues2 = (event) => {
    if (
      event.target.value.trim() == quiz[0]?.quiz?.question_2?.answer.trim() &&
      !playedQuestions.includes("question2")
    ) {
      const currentScore = score + 2;
      setScore(currentScore);
      toast.success("Correct Answer!!");
      setQues2("true");
    } else {
      setQues2("false");
      toast.error("Incorrect Answer!!");
    }

    if (!playedQuestions.includes("question2")) {
      setPlayedQuestions([...playedQuestions, "question2"]);
    }
  };

  const checkQues3 = (event) => {
    if (
      event.target.value.trim() == quiz[0]?.quiz?.question_3?.answer.trim() &&
      !playedQuestions.includes("question3")
    ) {
      const currentScore = score + 2;
      setScore(currentScore);
      toast.success("Correct Answer!!");
      setQues3("true");
    } else {
      if (!playedQuestions.includes("question3")) {
        setQues3("false");
        toast.error("Incorrect Answer!!");
      }
    }
    if (!playedQuestions.includes("question3")) {
      setPlayedQuestions([...playedQuestions, "question3"]);
    }
  };

  const checkQues4 = (event) => {
    if (
      event.target.value.trim() == quiz[0]?.quiz?.question_4?.answer.trim() &&
      !playedQuestions.includes("question4")
    ) {
      const currentScore = score + 2;
      setScore(currentScore);
      toast.success("Correct Answer!!");
      setQues4("true");
    } else {
      if (!playedQuestions.includes("question4")) {
        setQues4("false");
        toast.error("Incorrect Answer!!");
      }
    }

    if (!playedQuestions.includes("question4")) {
      setPlayedQuestions([...playedQuestions, "question4"]);
    }
  };

  const checkQues5 = (event) => {
    if (
      event.target.value.trim() == quiz[0]?.quiz?.question_5?.answer.trim() &&
      !playedQuestions.includes("question5")
    ) {
      const currentScore = score + 2;
      setScore(currentScore);
      toast.success("Correct Answer!!");
      setQues5("true");
    } else {
      if (!playedQuestions.includes("question5")) {
        setQues5("false");
        toast.error("Incorrect Answer!!");
      }
    }

    if (!playedQuestions.includes("question5")) {
      setPlayedQuestions([...playedQuestions, "question5"]);
    }
  };

  const next = (event) => {
    if (currentQuiz == 5) {
    } else {
      var updated = currentQuiz + 1;
      setCurrentQuiz(updated);
    }
  };

  const previous = (event) => {
    if (currentQuiz == 1) {
    } else {
      var updated = currentQuiz - 1;
      setCurrentQuiz(updated);
    }
  };

  const submit = (event) => {

    var p=(score/outOf)*100;
    setPerformance(p);
    setQuizSubmit(!quizSubmit);
    var updatedScore=score+currentScore;
    var updatedOutOf=outOf+currentOutOf;
    var updatedPerformance=(updatedScore/updatedOutOf)*100;

    
    axios
      .put(
        "http://localhost:5000/api/website/user-login/update-profile",
        {
          performance: updatedPerformance,
          score_history: currentScore + score,
          out_of: currentOutOf + outOf,
          quiz_palyed:quizName,
        },
        {
          headers: {
            Authorization: `Bearer ${Cookies.get("user_login")}`,
          },
        },
      )
      .then((result) => {
        if (result.data._status == true) {
          
        }
      })
      .catch(() => {});
  };

  return (
    <>
      <div className="relative main">
        <div className=" flex flex-col lg:flex-row">
          {
            quizSubmit==true
            ?
            ""
            :
              <>
              <div className=" basis-full lg:basis-[75%] ">
            <div className="py-3 text-center px-2 text-2xl uppercase text-[#2F4156] font-bold underline">
              {quiz[0]?.name}
            </div>

            <div className=" mx-4 p-4  rounded">
              <div className="banner py-3">
                <div className="">
                  <form className={`${currentQuiz == 1 ? "p-6" : "hidden"}`}>
                    <div className="pt-2">
                      <div className="">
                        <div className="pb-3">
                          <label className="">
                            <span className="font-bold">Question-1 : </span>{" "}
                            {quiz[0]?.quiz?.question_1?.question}
                          </label>
                        </div>
                        <div className="mr-2">
                          <div className="pb-3">
                            <label className="font-bold">Options :</label>
                          </div>
                          <div className="p-2 mb-2 cursor-pointer ">
                            <label
                              for="ques1_optiona"
                              className="p-2"
                            >
                              <span className="font-bold">a. </span>{" "}
                              {quiz[0]?.quiz?.question_1?.options?.optiona}
                            </label>
                            <input
                              id="ques1_optiona"
                              value={
                                quiz[0]?.quiz?.question_1?.options?.optiona
                              }
                              onChange={checkQues1}
                              className="hidden"
                              name="ques1-option"
                              type="radio"
                            />
                          </div>
                          <div className="p-2 cursor-pointer mb-2  ">
                            <label
                              for="ques1_optionb"
                              className="p-2"
                            >
                              <span className="font-bold">b.</span>{" "}
                              {quiz[0]?.quiz?.question_1?.options?.optionb}
                            </label>
                            <input
                              id="ques1_optionb"
                              value={
                                quiz[0]?.quiz?.question_1?.options?.optionb
                              }
                              className="hidden"
                              onChange={checkQues1}
                              name="ques1-option"
                              type="radio"
                            />
                          </div>
                          <div className="p-2 cursor-pointer mb-2  ">
                            <label
                              for="ques1_optionc"
                              className="p-2 "
                            >
                              <span className="font-bold">c. </span>
                              {quiz[0]?.quiz?.question_1?.options?.optionc}
                            </label>
                            <input
                              id="ques1_optionc"
                              onChange={checkQues1}
                              value={
                                quiz[0]?.quiz?.question_1?.options?.optionc
                              }
                              className="hidden"
                              name="ques1-option"
                              type="radio"
                            />
                          </div>
                          <div className="p-2 cursor-pointer mb-2 ">
                            <label
                              for="ques1_optiond"
                              className="p-2"
                            >
                              <span className="font-bold">d. </span>
                              {quiz[0]?.quiz?.question_1?.options?.optiond}
                            </label>
                            <input
                              id="ques1_optiond"
                              onChange={checkQues1}
                              value={
                                quiz[0]?.quiz?.question_1?.options?.optiond
                              }
                              className="hidden"
                              name="ques1-option"
                              type="radio"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </form>
                  <form className={`${currentQuiz == 2 ? "p-6" : "hidden"}`}>
                    <div className="pt-2">
                      <div className="">
                        <div className="pb-3">
                          <label className="">
                            <span className="font-bold">Question-2 : </span>
                            {quiz[0]?.quiz?.question_2?.question}
                          </label>
                        </div>
                        <div className="mr-2">
                          <div className="pb-3">
                            <label className="font-bold">Options :</label>
                          </div>
                          <div className="p-2 mb-2 cursor-pointer ">
                            <label
                              for="ques2_optiona"
                              className="p-2"
                            >
                              <span className="font-bold">a. </span>
                              {quiz[0]?.quiz?.question_2?.options?.optiona}
                            </label>
                            <input
                              onChange={checkQues2}
                              value={
                                quiz[0]?.quiz?.question_2?.options?.optiona
                              }
                              id="ques2_optiona"
                              className="hidden"
                              name="ques1-option"
                              type="radio"
                            />
                          </div>
                          <div className="p-2 cursor-pointer mb-2 ">
                            <label
                              for="ques2_optionb"
                              className="p-2"
                            >
                              <span className="font-bold">b. </span>
                              {quiz[0]?.quiz?.question_2?.options?.optionb}
                            </label>
                            <input
                              onChange={checkQues2}
                              value={
                                quiz[0]?.quiz?.question_2?.options?.optionb
                              }
                              id="ques2_optionb"
                              className="hidden"
                              name="ques1-option"
                              type="radio"
                            />
                          </div>
                          <div className="p-2 cursor-pointer mb-2 ">
                            <label
                              for="ques2_optionc"
                              className="p-2"
                            >
                              <span className="font-bold">c. </span>
                              {quiz[0]?.quiz?.question_2?.options?.optionc}
                            </label>
                            <input
                              onChange={checkQues2}
                              value={
                                quiz[0]?.quiz?.question_2?.options?.optionc
                              }
                              id="ques2_optionc"
                              className="hidden"
                              name="ques1-option"
                              type="radio"
                            />
                          </div>
                          <div className="p-2 cursor-pointer mb-2  ">
                            <label
                              for="ques2_optiond"
                              className="p-2"
                            >
                              <span className="font-bold">d. </span>
                              {quiz[0]?.quiz?.question_2?.options?.optiond}
                            </label>
                            <input
                              onChange={checkQues2}
                              value={
                                quiz[0]?.quiz?.question_2?.options?.optiond
                              }
                              id="ques2_optiond"
                              className="hidden"
                              name="ques1-option"
                              type="radio"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </form>
                  <form className={`${currentQuiz == 3 ? "p-6" : "hidden"}`}>
                    <div className="pt-2">
                      <div className="">
                        <div className="pb-3">
                          <label className="">
                            <span className="font-bold">Question-3 : </span>
                            {quiz[0]?.quiz?.question_3?.question}
                          </label>
                        </div>
                        <div className="mr-2">
                          <div className="pb-3">
                            <label className="font-bold">Options :</label>
                          </div>
                          <div className="p-2 mb-2 cursor-pointer ">
                            <label
                              for="ques3_optiona"
                              className="p-2"
                            >
                              <span className="font-bold">a. </span>
                              {quiz[0]?.quiz?.question_3?.options?.optiona}
                            </label>
                            <input
                              onChange={checkQues3}
                              value={
                                quiz[0]?.quiz?.question_3?.options?.optiona
                              }
                              id="ques3_optiona"
                              className="hidden"
                              name="ques1-option"
                              type="radio"
                            />
                          </div>
                          <div className="p-2 cursor-pointer mb-2 ">
                            <label
                              for="ques3_optionb"
                              className="p-2"
                            >
                              <span className="font-bold">b. </span>
                              {quiz[0]?.quiz?.question_3?.options?.optionb}
                            </label>
                            <input
                              onChange={checkQues3}
                              value={
                                quiz[0]?.quiz?.question_3?.options?.option2
                              }
                              id="ques3_optionb"
                              className="hidden"
                              name="ques1-option"
                              type="radio"
                            />
                          </div>
                          <div className="p-2 cursor-pointer mb-2 ">
                            <label
                              for="ques3_optionc"
                              className="p-2"
                            >
                              <span className="font-bold">c. </span>
                              {quiz[0]?.quiz?.question_3?.options?.optionc}
                            </label>
                            <input
                              onChange={checkQues3}
                              value={
                                quiz[0]?.quiz?.question_3?.options?.optionc
                              }
                              id="ques3_optionc"
                              className="hidden"
                              name="ques1-option"
                              type="radio"
                            />
                          </div>
                          <div className="p-2 cursor-pointer mb-2 ">
                            <label
                              for="ques3_optiond"
                              className="p-2"
                            >
                              <span className="font-bold">d. </span>
                              {quiz[0]?.quiz?.question_3?.options?.optiond}
                            </label>
                            <input
                              onChange={checkQues3}
                              value={
                                quiz[0]?.quiz?.question_3?.options?.optiond
                              }
                              id="ques3_optiond"
                              className="hidden"
                              name="ques1-option"
                              type="radio"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </form>
                  <form className={`${currentQuiz == 4 ? "p-6" : "hidden"}`}>
                    <div className="pt-2">
                      <div className="">
                        <div className="pb-3">
                          <label className="">
                            <span className="font-bold">Question-4 : </span>
                            {quiz[0]?.quiz?.question_4?.question}
                          </label>
                        </div>
                        <div className="mr-2">
                          <div className="pb-3">
                            <label className="font-bold">Options :</label>
                          </div>
                          <div className="p-2 mb-2 cursor-pointer ">
                            <label
                              for="ques4_optiona"
                              className="p-2"
                            >
                              <span className="font-bold">a. </span>
                              {quiz[0]?.quiz?.question_4?.options?.optiona}
                            </label>
                            <input
                              onChange={checkQues4}
                              value={
                                quiz[0]?.quiz?.question_4?.options?.optiona
                              }
                              id="ques4_optiona"
                              className="hidden"
                              name="ques1-option"
                              type="radio"
                            />
                          </div>
                          <div className="p-2 cursor-pointer mb-2  ">
                            <label
                              for="ques4_optionb"
                              className="p-2"
                            >
                              <span className="font-bold">b. </span>
                              {quiz[0]?.quiz?.question_4?.options?.optionb}
                            </label>
                            <input
                              onChange={checkQues4}
                              value={
                                quiz[0]?.quiz?.question_4?.options?.optionb
                              }
                              id="ques4_optionb"
                              className="hidden"
                              name="ques1-option"
                              type="radio"
                            />
                          </div>
                          <div className="p-2 cursor-pointer mb-2 ">
                            <label
                              for="ques4_optionc"
                              className="p-2"
                            >
                              <span className="font-bold">c. </span>
                              {quiz[0]?.quiz?.question_4?.options?.optionc}
                            </label>
                            <input
                              onChange={checkQues4}
                              value={
                                quiz[0]?.quiz?.question_4?.options?.optionc
                              }
                              id="ques4_optionc"
                              className="hidden"
                              name="ques1-option"
                              type="radio"
                            />
                          </div>
                          <div className="p-2 cursor-pointer mb-2 ">
                            <label
                              for="ques4_optiond"
                              className="p-2"
                            >
                              <span className="font-bold">d. </span>
                              {quiz[0]?.quiz?.question_4?.options?.optiond}
                            </label>
                            <input
                              onChange={checkQues4}
                              value={
                                quiz[0]?.quiz?.question_4?.options?.optiond
                              }
                              id="ques4_optiond"
                              className="hidden"
                              name="ques1-option"
                              type="radio"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </form>
                  <form className={`${currentQuiz == 5 ? "p-6" : "hidden"}`}>
                    <div className="pt-2">
                      <div className="">
                        <div className="pb-3">
                          <label className="">
                            <span className="font-bold">Question-5 : </span>
                            {quiz[0]?.quiz?.question_5?.question}
                          </label>
                        </div>
                        <div className="mr-2">
                          <div className="pb-3">
                            <label className="font-bold">Options :</label>
                          </div>
                          <div className="p-2 mb-2 cursor-pointer ">
                            <label
                              for="ques5_optiona"
                              className="p-2"
                            >
                              <span className="font-bold">a. </span>
                              {quiz[0]?.quiz?.question_5?.options?.optiona}
                            </label>
                            <input
                              onChange={checkQues5}
                              value={
                                quiz[0]?.quiz?.question_5?.options?.optiona
                              }
                              id="ques5_optiona"
                              className="hidden"
                              name="ques1-option"
                              type="radio"
                            />
                          </div>
                          <div className="p-2 cursor-pointer mb-2 ">
                            <label
                              for="ques5_optionb"
                              className="p-2"
                            >
                              <span className="font-bold">b. </span>
                              {quiz[0]?.quiz?.question_5?.options?.optionb}
                            </label>
                            <input
                              onChange={checkQues5}
                              value={
                                quiz[0]?.quiz?.question_5?.options?.optionb
                              }
                              id="ques5_optionb"
                              className="hidden"
                              name="ques1-option"
                              type="radio"
                            />
                          </div>
                          <div className="p-2 cursor-pointer mb-2  ">
                            <label
                              for="ques5_optionc"
                              className="p-2"
                            >
                              <span className="font-bold">c. </span>
                              {quiz[0]?.quiz?.question_5?.options?.optionc}
                            </label>
                            <input
                              onChange={checkQues5}
                              value={
                                quiz[0]?.quiz?.question_5?.options?.optionc
                              }
                              id="ques5_optionc"
                              className="hidden"
                              name="ques1-option"
                              type="radio"
                            />
                          </div>
                          <div className="p-2 cursor-pointer mb-2  ">
                            <label
                              for="ques5_optiond"
                              className="p-2"
                            >
                              <span className="font-bold">d. </span>
                              {quiz[0]?.quiz?.question_5?.options?.optiond}
                            </label>
                            <input
                              onChange={checkQues5}
                              value={
                                quiz[0]?.quiz?.question_5?.options?.optiond
                              }
                              id="ques5_optiond"
                              className="hidden"
                              name="ques1-option"
                              type="radio"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
                <div className="flex justify-center gap-3">
                  <div>
                    {currentQuiz != 1 ? (
                      <button
                        onClick={previous}
                        className="py-1.5 px-3 rounded-lg text-white font-bold bg-gradient-to-r from-[#567C8D] to-[#2F4156] cursor-pointer transition-all duration-300 shadow-lg "
                      >
                        Previous
                      </button>
                    ) : (
                      <button
                        className="py-1.5 px-3 rounded-lg text-white font-bold cursor-not-allowed bg-gradient-to-r from-[#567C8D] to-[#2F4156] transition-all duration-300 shadow-lg "
                        disabled
                      >
                        Previous
                      </button>
                    )}
                  </div>
                  <div>
                    {currentQuiz != 5 ? (
                      <button
                        onClick={next}
                        className="py-1.5 px-3 rounded-lg text-white font-bold bg-gradient-to-r from-[#567C8D] to-[#2F4156] cursor-pointer transition-all duration-300 shadow-lg "
                      >
                        Next
                      </button>
                    ) : (
                      <button
                        className="py-1.5 px-3 cursor-not-allowed rounded-lg text-white font-bold bg-gradient-to-r from-[#567C8D] to-[#2F4156] transition-all duration-300 shadow-lg "
                        disabled
                      >
                        Next
                      </button>
                    )}
                  </div>
                  <div>
                    <button
                      onClick={submit}
                      className=" py-1.5 px-3 rounded-lg text-white font-bold bg-gradient-to-r from-[#567C8D] to-[#2F4156] cursor-pointer transition-all duration-300 shadow-lg"
                    >
                      Submit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className=" basis-full lg:basis-[25%] font-bold pt-20 px-3 h-full shadow">
            <p className="text-[17px] uppercase ">Score Board :</p>

            <div className="my-4 flex content-center gap-4 p-4 h-15 rounded-lg banner">
              <div
                className={
                  ques1 == ""
                    ? "text-3xl text-[#2F4156]"
                    : ques1 == "true"
                      ? "text-green-600 text-3xl"
                      : "text-red-600 text-3xl"
                }
              >
                <PiNumberSquareOneBold />
              </div>
              <div
                className={
                  ques1 == ""
                    ? ""
                    : ques1 == "true"
                      ? "text-green-600"
                      : "text-red-600"
                }
              >
                Question-1
              </div>
            </div>
            <div className="my-4 flex content-center gap-4 p-4 h-15 rounded-lg banner">
              <div
                className={
                  ques2 == ""
                    ? "text-3xl text-[#2F4156]"
                    : ques2 == "true"
                      ? "text-green-600 text-3xl"
                      : "text-red-600 text-3xl"
                }
              >
                <PiNumberSquareTwoBold />
              </div>
              <div
                className={
                  ques2 == ""
                    ? ""
                    : ques2 == "true"
                      ? "text-green-600"
                      : "text-red-600"
                }
              >
                Question-2
              </div>
            </div>
            <div className="my-4 flex content-center gap-4 p-4 h-15 rounded-lg banner">
              <div
                className={
                  ques3 == ""
                    ? "text-3xl text-[#2F4156]"
                    : ques3 == "true"
                      ? "text-green-600 text-3xl"
                      : "text-red-600 text-3xl"
                }
              >
                <PiNumberSquareThreeBold />
              </div>
              <div
                className={
                  ques3 == ""
                    ? ""
                    : ques3 == "true"
                      ? "text-green-600"
                      : "text-red-600"
                }
              >
                Question-3
              </div>
            </div>
            <div className="my-4 flex content-center gap-4 p-4 h-15 rounded-lg banner">
              <div
                className={
                  ques4 == ""
                    ? "text-3xl text-[#2F4156]"
                    : ques4 == "true"
                      ? "text-green-600 text-3xl"
                      : "text-red-600 text-3xl"
                }
              >
                <PiNumberSquareFourBold />
              </div>
              <div
                className={
                  ques4 == ""
                    ? ""
                    : ques4 == "true"
                      ? "text-green-600"
                      : "text-red-600"
                }
              >
                Question-4
              </div>
            </div>
            <div className="my-4 flex content-center gap-4 p-4 h-15 rounded-lg banner">
              <div
                className={
                  ques5 == ""
                    ? "text-3xl text-[#2F4156]"
                    : ques5 == "true"
                      ? "text-green-600 text-3xl"
                      : "text-red-600 text-3xl"
                }
              >
                <PiNumberSquareFiveBold />
              </div>
              <div
                className={
                  ques5 == ""
                    ? ""
                    : ques5 == "true"
                      ? "text-green-600"
                      : "text-red-600"
                }
              >
                Question-5
              </div>
            </div>
            {/* Total Score */}
            <div className="mb-4 text-[17px] font-bold h-15 uppercase underline ">
              Total Score: {`${score}/${outOf}`}
            </div>
          </div>
              </>
          }
          
        </div>

        <div className={quizSubmit==true?"absolute top-20 sm:top-24 left-1/2 sm:left-1/2 transform -translate-x-1/2 w-full sm:w-[60%] h-auto border bg-white rounded text-center font-bold text-2xl p-8 sm:p-10 rounded-lg text-white bg-gradient-to-r from-[#567C8D] to-[#2F4156] transition-all duration-300 shadow-lg":"hidden" }>
                <div className="pt-6 pb-2">
                  
                <p className="">Total Correct Answers : {score/2}</p>
                </div>
                <div>
                  <p>Performance : {`${performance}%`}</p>
                </div>
        </div>
      </div>
    </>
  );
}
