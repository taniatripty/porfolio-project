import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Background from "../components/Background/Background";
import Mainlayout from "../components/Mainlayout/Mainlayout";
import Home from "../components/Home/Home";
import About from "../pages/About/About";
import Skills from "../pages/Skills/Skills";
import Projects from "../pages/Projects/Projects";
import ProjectDetails from "../pages/Projects/ProjectDetails";
import Contact from "../pages/Contact/Contact";
import HeroSection from "../components/HeroSection/HeroSection";

export const router = createBrowserRouter([
  {
    path: "/",
    Component:Mainlayout,
    children:[
        {
            index:true,
            Component:Home
        },
        {
          path:'home',
          Component:HeroSection
        },
        {
            path:'about',
            Component:About
        },
        {
            path:'skills',
            Component:Skills
        },
    {
        path:'projects',
        Component:Projects
    },
    {
        path:'projects/:id',
        Component:ProjectDetails
    },
    {
      path:'contact',
      Component:Contact
    }
    ]
  },
]);