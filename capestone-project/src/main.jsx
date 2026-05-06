import { createRoot } from "react-dom/client";
import "../src/assets/css/style.css";
import "react-toastify/dist/ReactToastify.css";
import CommonLayout from "../Components/CommonLayout";
import { BrowserRouter, Route, Routes, useNavigate } from "react-router-dom";
import MyDashboard from "../Components/MyDashboard";
import ChangePassword from "../Components/ChangePassword";
import ForgotPassword from "../Components/ForgotPassword";
import ResetPassword from "../Components/ResetPassword";
import ViewProfile from "../Components/ViewProfile";
import QuizUi from "../Components/QuizUi";
import Login from "../Components/Login";
import Register from "../Components/Register";
import Home from "../Components/Home";
import QuizPage from "../Components/QuizPage";
import Cookies from "js-cookie";
import { Provider } from "react-redux";
import { reduxStore } from "../Redux Toolkit/reduxStore";
import Topics from "../Components/Topics";
import { ToastContainer } from "react-toastify";

const cookies = Cookies.get("user_login");
createRoot(document.getElementById("root")).render(
  <>
    <Provider store={reduxStore}>
    <BrowserRouter>
    <ToastContainer/>
        <Routes>
        <Route element={<CommonLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/my-dashboard" element={<MyDashboard />} />
          <Route path="/quiz-topics" element={<Topics />} />
          <Route path="/my-dashboard">
            <Route
              path="/my-dashboard/change-password"
              element={<ChangePassword />}
            />
            <Route
              path="/my-dashboard/view-profile"
              element={<ViewProfile />}
            />
          </Route>
          <Route path="/quiz-topics/:slug" element={<QuizUi />} />
          <Route path="quiz-topics/:slug">
            <Route path=":slug" element={<QuizPage />} />
          </Route>
          <Route path="/trending" element={<QuizUi />} />
          <Route path="trending">
            <Route path=":slug" element={<QuizPage/>}/>
          </Route>
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
      </Routes>
    </BrowserRouter>
    </Provider>
  </>,
);
