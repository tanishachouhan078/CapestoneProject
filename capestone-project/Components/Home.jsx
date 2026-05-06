import React, { useEffect, useState } from "react";
import { GiProgression } from "react-icons/gi";
import { LuTimer } from "react-icons/lu";
import { FaRegQuestionCircle } from "react-icons/fa";
import axios from "axios";
import Cookies from "js-cookie"
import { Link, Navigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Home() {

  const [testimonial,setTestimonial]=useState([]);
  const [whyChooseUs,setWhyChooseUs]=useState([]);
  const [topics,setTopics]=useState([]);
  const [imagePath,setImagePath]=useState('');
  const [whyChooseUsImagePath,setWhyChooseUsImagePath]=useState("");
  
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
        toast.error("Something went wrong!!")
      })
  },[])

  useEffect(()=>{
    axios.post('http://localhost:5000/api/website/testimonial/view',{
      limit:5,
    })
      .then((result)=>{
        if(result.data._status==true){
          setTestimonial(result.data._data)
        }
      })
      .catch(()=>{
        toast.error("Something went wrong!!")
      })
  },[])

   useEffect(()=>{
    axios.post('http://localhost:5000/api/website/why-choose-us/view',{
      limit:5,
    })
      .then((result)=>{
        if(result.data._status==true){
          setWhyChooseUs(result.data._data)
          setWhyChooseUsImagePath(result.data.image_path)
        }
      })
      .catch(()=>{
        toast.error("Something went wrong!!")
      })
  },[])


  return (
    <>
      <div className="main mb-8">
        {/* Banner section start */}
        <div className="submain bannerSection p-5 rounded-2xl flex flex-col lg:flex-row justify-between text-white">
          <div className="basis-full lg:basis-[50%] pt-8 lg:pt-12 flex flex-col justify-center">
            <h1 className="title text-5xl lg:text-6xl font-bold text-[#2F4156] mb-6 drop-shadow-lg">
              Trivia Trail
            </h1>
            <p className="py-2 quote text-xl lg:text-2xl font-semibold text-black mb-6">
              Challenge Your Mind. Compete. Win. Repeat.
            </p>
            <p className="mb-6 text-gray-700 leading-relaxed text-base lg:text-lg">
              Think you're smarter than your friends? Put your knowledge to the
              test with thousands of exciting quizzes across every topic
              imaginable.
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Play for fun and learn at your own pace</li>
              <li>Compete on leaderboards and challenge your friends</li>
              <li>Learn something new every single day</li>
            </ul>
          </div>
          <div className="basis-full lg:basis-[50%]">
            <img
              src="../src/assets/images/banner.jpeg"
              alt="Trivia Trail Banner"
              className="banner rounded-lg w-full h-auto shadow-md object-cover"
            />
          </div>
        </div>
        {/* Banner section ends */}

        {/* Quiz Categories Section start */}
        <section className="mb-12 py-12 w-full bg-gradient-to-b from-gray-50 to-white">
          <div className="submain">
            <h2 className="text-4xl lg:text-5xl font-bold title text-center text-[#567C8D] mb-3">
              Choose Your Quiz Category
            </h2>
            <p className="text-center text-gray-600 mb-10 text-lg max-w-2xl mx-auto">
              Pick your favorite topic and start learning today
            </p>
            <div className="flex gap-6 justify-center flex-wrap py-6">
            {topics.map((category) => (
              <div
                key={category._id}
                className="basis-full sm:basis-[calc(50%-12px)] lg:basis-[18%] bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 border-2 border-transparent hover:border-[#567C8D]"
              >
                <div className="overflow-hidden bg-gray-200 h-48">
                  <img
                    src={`${imagePath}/${category.image}`}
                    alt=''
                    className="animate rounded w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h2 className="px-0 quote text-2xl font-semibold mb-3 text-[#567C8D]">
                    {category.name}
                  </h2>
                  <Link to={`/quiz-topics/${category.slug}`}><button className="w-full uppercase py-3 px-4 text-sm font-bold text-white bg-gradient-to-r from-[#567C8D] to-[#2F4156] hover:from-[#2F4156] hover:to-[#567C8D] rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md"> 
                     
                    Open
                  </button></Link>
                  
                </div>
              </div>
            ))}
            </div>
          </div>
        </section>
        {/* Quiz Categories Section end */}

        {/* Why Choose Us section start */}
        <section className="pt-16 pb-16 bg-gradient-to-b from-[#e8f4f8] via-[#dceef3] to-[#d0e8ee]">
          <div className="submain">
            <h2 className="text-5xl lg:text-6xl text-[#041a38] font-bold title text-center mb-4">
              Why Choose Us?
            </h2>
            <p className="text-center text-[#333] mb-12 max-w-3xl mx-auto px-4 text-lg">
              Discover the features that make Trivia Trail the ultimate learning experience
            </p>
            <div className="py-4 flex flex-col lg:flex-row justify-around gap-8 lg:gap-6">
            {whyChooseUs.map((feature, index) => (
              <div
                key={index}
                className="basis-full lg:basis-[30%] text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-[#567C8D]"
              >
                <div className="w-full py-6 flex justify-center">
                  <div className="w-28 h-28  p-4 rounded-full flex items-center justify-center bg-gradient-to-br from-[#c5dfe8] to-[#a8d0df] transform hover:scale-110 transition-transform">
                    <img src={`${whyChooseUsImagePath}/${feature.image}`} className="max-w-[120px] h-[120px] rounded-[50%]  border-4 border-[#567C8D]"/>
                  </div>
                </div>
                <h3 className="font-bold text-lg text-[#041a38] mb-2 capitalized">
                  {feature.name}
                </h3>
                <p className="text-gray-600 text-base leading-relaxed">{feature.reason}</p>
              </div>
            ))}
            </div>
          </div>
        </section>
        {/* Why choose us section ends */}

        {/* Smart Insights Section */}
        <section className="py-16 bg-gradient-to-b from-white to-gray-50">
          <div className="submain flex flex-col lg:flex-row justify-center gap-12 items-center py-8">
            <div className="basis-full lg:basis-[40%]">
              <img
                src="../src/assets/images/image6.jpeg"
                alt="Analytics and Insights"
                className="imageSection rounded-lg shadow-lg w-full"
              />
            </div>
            <div className="basis-full lg:basis-[45%]">
              <h2 className="quote text-4xl lg:text-5xl py-4 mb-8 text-[#567C8D] font-bold">
                Smart Insights, Real Improvement
              </h2>
              <ul className="text-base lg:text-lg space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="mr-3 text-[#2F4156] font-bold">✓</span>
                  <span>Track accuracy & speed with detailed analytics</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-[#2F4156] font-bold">✓</span>
                  <span>Analyze weak topics and focus on improvement areas</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-[#2F4156] font-bold">✓</span>
                  <span>Monitor progress over time with visual charts</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-[#2F4156] font-bold">✓</span>
                  <span>Get personalized recommendations for better learning</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
        {/* Smart Insights Section ends */}

        {/* Testimonials section */}
        <section className="submain banner mt-12 rounded-2xl pt-12 pb-12 ">
          <h2 className="py-6 text-4xl lg:text-5xl text-[#2f4156] font-bold quote text-center mb-3">
            What Our Users Say
          </h2>
          <p className="text-center text-gray-700 mb-12 text-lg max-w-2xl mx-auto">
            Join thousands of satisfied learners sharing their success stories
          </p>
          <div className="submain grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
            {testimonial.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-7 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-3 border-l-4 border-yellow-400"
              >
                <div className="flex mb-3">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={i < testimonial.rating ? "text-yellow-400" : "hidden"}
                    >
                      ⭐
                    </span>
                  ))}
                </div>
                <h3 className="font-bold text-base py-3 text-[#2f4156] hover:text-[#567C8D]">
                  "{testimonial.caption}"
                </h3>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  "{testimonial.message}"
                </p>
                <div className="border-t pt-3">
                  <p className="font-semibold text-sm text-[#2f4156]">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-gray-500">{testimonial.profession}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        {/* Testimonials section ends */}
      </div>
    </>
  );
}