import { createRoot } from "react-dom/client";
import "../src/assets/css/style.css";
import Dashboard from "./Components/Dashboard";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AdminListing from "./Components/AdminListing";
import UserListing from "./Components/UserListing";
import AddQuseAns from "./Components/AddQuiz";
import CommomLayout from "./Components/CommomLayout";
import Login from "./Components/Login";
import UserInfo from "./Components/UserInfo";
import AddAdmin from "./Components/AddAdmin";
import AddTopic from "./Components/AddTopic";
import ViewTopic from "./Components/ViewTopic";
import AddQuiz from "./Components/AddQuiz";
import ViewQuiz from "./Components/ViewQuiz";
import AdminProfile from "./Components/AdminProfile";
import AddTestimonial from "./Components/AddTestimonial";
import ViewTestimonial from "./Components/ViewTestimonial";
import AddWhyChooseUs from "./Components/AddWhyChooseUs";
import ViewWhyChooseUs from "./Components/ViewWhyChooseUs";
import Register from "./Components/Register";
import ChangePassword from "./Components/ChangePassword";
import ResetPassword from "./Components/ResetPassword";
import ForgotPassword from "./Components/ForgotPassword";
import { Provider } from "react-redux";
import { reduxStore } from "../Redux Toolkit/reduxStore";

createRoot(document.getElementById("root")).render(
  <>
    <BrowserRouter>
      <Provider store={reduxStore}>
        <Routes>
          <Route element={<CommomLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/user-listing" element={<UserListing />} />
            <Route path="/user-profile/:id" element={<UserInfo />} />
            <Route path="/profile" element={<AdminProfile />} />
            <Route path="profile">
              <Route path="change-password" element={<ChangePassword />} />
            </Route>
            <Route path="admin">
              <Route path="admin-listing" element={<AdminListing />} />
              <Route path="add" element={<AddAdmin />} />
              <Route path="update/:id" element={<AddAdmin />} />
            </Route>
            <Route path="topic">
              <Route path="add" element={<AddTopic />} />
              <Route path="view" element={<ViewTopic />} />
              <Route path="update/:id" element={<AddTopic />} />
            </Route>
            <Route path="testimonial">
              <Route path="add" element={<AddTestimonial />} />
              <Route path="view" element={<ViewTestimonial />} />
              <Route path="update/:id" element={<AddTestimonial />} />
            </Route>
            <Route path="why-choose-us">
              <Route path="add" element={<AddWhyChooseUs />} />
              <Route path="view" element={<ViewWhyChooseUs />} />
              <Route path="update/:id" element={<AddWhyChooseUs />} />
            </Route>
            <Route path="quiz">
              <Route path="add" element={<AddQuiz />} />
              <Route path="view" element={<ViewQuiz />} />
              <Route path="update/:id" element={<AddQuiz />} />
            </Route>
            <Route path="/add-quiz" element={<AddQuseAns />} />
          </Route>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
        </Routes>
      </Provider>
    </BrowserRouter>
  </>,
);
