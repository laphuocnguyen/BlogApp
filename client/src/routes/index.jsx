import React, { lazy } from "react";
import { Routes, Route } from "react-router-dom";
const Signup = lazy(() => import("../pages/Signup/index"));
const Login = lazy(() => import("../pages/Login/index"));
const Home = lazy(() => import("../pages/Home/index"));
import ProtectedRoute from "../component/ProtectedRoute";
import Category from "../pages/Category";
import CreateBlog from "../pages/CreateBlog";
import Blog from "../pages/Blog";
import Profile from "../pages/Profile/index";
import SingleCategoryList from "../pages/Category/SigleCategoryList";
import SinglePost from "../pages/SinglePost";
import About from "../pages/About";
import Contact from "../pages/Contact";

const index = () => {
  const allRoutes = [
    {
      path: "/",
      component: <Home />,
    },
    {
      path: "/blog",
      component: <Blog />,
    },
    {
      path: "/about",
      component: <About />,
    },
    {
      path: "/contact",
      component: <Contact />,
    },
    {
      path: "/blog/post",
      component: <SinglePost />,
    },
    {
      path: "/category",
      component: <Category />,
    },
    {
      path: "/category/:catt",
      component: <SingleCategoryList />,
    },
    {
      path: "/category/:catt/post",
      component: <SinglePost />,
    },
    {
      path: "/createblog",
      component: <CreateBlog />,
    },
    {
      path: "/profile",
      component: <Profile />,
    },
  ];

  return (
    <Routes>
      <Route path="/signup" element={<Signup />}></Route>
      <Route path="/login" element={<Login />}></Route>
      <Route element={<ProtectedRoute />}>
        {allRoutes?.map((route, ind) => {
          return (
            <Route
              path={route.path}
              element={route.component}
              key={ind}
            ></Route>
          );
        })}
      </Route>
    </Routes>
  );
};

export default index;
