import React, { useEffect, useState } from 'react'
import { MdOutlineNavigateNext } from "react-icons/md";
import { FaUser, FaTimes } from "react-icons/fa";
import { FaComments } from "react-icons/fa6";
import { FaRegFileAlt } from "react-icons/fa";
import { FaChevronDown } from "react-icons/fa";
import { MdQuiz } from "react-icons/md";
import { FaRegLightbulb } from "react-icons/fa6";
import { FaHandPointUp } from "react-icons/fa";
import { FaCommentDots } from "react-icons/fa";
import { GrUserAdmin } from "react-icons/gr";
import { Link } from 'react-router-dom';

export default function Sidebar() {
  const closeSidebar = () => {
    document.body.classList.remove('mobile-sidebar-open');
  };

  useEffect(() => {
    return () => {
      document.body.classList.remove('mobile-sidebar-open');
    };
  }, []);

  const [whyChooseUs, setWhyChooseUs] = useState(false);
  const [quiz, setQuiz] = useState(false);
  const [testimonial, setTestimonial] = useState(false);
  const [productCatalog, setProductCatalog] = useState(false);
  const [enquiry, setEnquiry] = useState(false);

    return (
        <>
            <aside
                id="default-sidebar"
                className="text-[#374375] bg-[#fffcf5] shadow-xl h-full content-stretch"
                aria-label="Sidebar"
            >
                <div className="h-full px-2 py-4 content-stretch">
                    <div className='flex items-center justify-between px-2 py-2 lg:hidden'>
                      <span className='font-bold text-[#374375]'>Menu</span>
                      <button type='button' onClick={closeSidebar} className='p-2 rounded-md bg-[#374375] text-white'>
                        <FaTimes />
                      </button>
                    </div>
                    <ul className="space-y-2 font-medium">
                        <li className='flex'>
                            <Link
                                to='/'
                                onClick={closeSidebar}
                                className="activeColor flex items-center px-2 py-1 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group"
                            >
                                <svg className="w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6.025A7.5 7.5 0 1 0 17.975 14H10V6.025Z" /><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.5 3c-.169 0-.334.014-.5.025V11h7.975c.011-.166.025-.331.025-.5A7.5 7.5 0 0 0 13.5 3Z" /></svg>
                                <span className="ms-3 font-bold">Dashboard</span>
                            </Link>
                        </li>
                         <li className='flex'>
                            <Link
                                to="/admin/admin-listing"
                                onClick={closeSidebar}
                                className="flex items-center px-2 py-1 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group"
                            >
                                <GrUserAdmin />
                                <span className="flex-1 ms-3 whitespace-nowrap font-bold">Admins</span>
                            </Link>
                        </li>
                         <li className='flex'>
                            <Link
                                to="/user-listing"
                                onClick={closeSidebar}
                                className="flex items-center px-2 py-1 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group"
                            >
                                <FaUser />
                                <span className="flex-1 ms-3 whitespace-nowrap font-bold">Users</span>
                            </Link>
                        </li>
                        <li className=''>
                            <div className='subUl flex items-center justify-between'>
                                <button
                                    type='button'
                                    onClick={() => setTestimonial(!testimonial)}
                                    className="flex items-center px-2 py-1 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group w-full text-left"
                                >
                                    <FaCommentDots />
                                    <span className="flex-1 ms-3 whitespace-nowrap font-bold">Testimonial</span>
                                </button>
                                <button type='button' className='navDown p-2' onClick={() => setTestimonial(!testimonial)}>
                                    {testimonial ? <FaChevronDown className='w-3'/> : <MdOutlineNavigateNext />}
                                </button>
                            </div>
                            {testimonial && (
                                <ul className='pl-12 font-bold'>
                                    <li className='flex'><Link to="/testimonial/add" onClick={closeSidebar}>Add</Link></li>
                                    <li className='flex'><Link to="/testimonial/view" onClick={closeSidebar}>View</Link></li>
                                </ul>
                            )}
                        </li>
                        <li className=''>
                            <div className='subUl flex items-center justify-between'>
                                <button
                                    type='button'
                                    onClick={() => setWhyChooseUs(!whyChooseUs)}
                                    className="flex items-center px-2 py-1 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group w-full text-left"
                                >
                                    <FaHandPointUp />
                                    <span className="flex-1 ms-3 whitespace-nowrap font-bold">Why Choose Us</span>
                                </button>
                                <button type='button' className='navDown p-2' onClick={() => setWhyChooseUs(!whyChooseUs)}>
                                    {whyChooseUs ? <FaChevronDown className='w-3'/> : <MdOutlineNavigateNext />}
                                </button>
                            </div>
                            {whyChooseUs && (
                                <ul className='pl-12 font-bold'>
                                    <li className='flex'><Link to="/why-choose-us/add" onClick={closeSidebar}>Add</Link></li>
                                    <li className='flex'><Link to="/why-choose-us/view" onClick={closeSidebar}>View</Link></li>
                                </ul>
                            )}
                        </li>
                        <li className=''>
                            <div className='subUl flex items-center justify-between'>
                                <button
                                    type='button'
                                    onClick={() => setProductCatalog(!productCatalog)}
                                    className="flex items-center px-2 py-1 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group w-full text-left"
                                >
                                    <FaRegLightbulb />
                                    <span className="flex-1 ms-3 whitespace-nowrap font-bold">Topic</span>
                                </button>
                                <button type='button' className='navDown p-2' onClick={() => setProductCatalog(!productCatalog)}>
                                    {productCatalog ? <FaChevronDown className='w-3'/> : <MdOutlineNavigateNext />}
                                </button>
                            </div>
                            {productCatalog && (
                                <ul className='subSubUl pl-12 font-bold'>
                                    <li className='flex'><Link to="/topic/add" onClick={closeSidebar}>Add</Link></li>
                                    <li className='flex'><Link to="/topic/view" onClick={closeSidebar}>View</Link></li>
                                </ul>
                            )}
                        </li>
                        <li className=''>
                            <div className='subUl flex items-center justify-between'>
                                <button
                                    type='button'
                                    onClick={() => setQuiz(!quiz)}
                                    className="flex items-center px-2 py-1 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group w-full text-left"
                                >
                                    <MdQuiz />
                                    <span className="flex-1 ms-3 whitespace-nowrap font-bold">Quiz</span>
                                </button>
                                <button type='button' className='navDown p-2' onClick={() => setQuiz(!quiz)}>
                                    {quiz ? <FaChevronDown className='w-3'/> : <MdOutlineNavigateNext />}
                                </button>
                            </div>
                            {quiz && (
                                <ul className='subSubUl pl-12 font-bold'>
                                    <li className='flex'><Link to="/quiz/add" onClick={closeSidebar}>Add</Link></li>
                                    <li className='flex'><Link to="/quiz/view" onClick={closeSidebar}>View</Link></li>
                                </ul>
                            )}
                        </li>
                    </ul>
                </div>
            </aside>
            <div className='mobile-sidebar-overlay' onClick={closeSidebar}></div>
        </>
    )
}
