import {
  createBrowserRouter,
} from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home/Home";
import Register from "../pages/Register/Register";
import Error from "../pages/Error";
import Login from "../pages/Login/Login";
import About from "../pages/about";
import JobDetails from "../pages/shared/jobDetails";
import Jobs from "../pages/Jobs";
import AddJobs from "../pages/AddJobs";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    errorElement: <Error></Error>,
    children:[
      {
        path: '/',
        element: <Home></Home>
      },
      {
        path: 'register',
        element: <Register></Register>
      },
      {
        path: 'login',
        element: <Login></Login>
      },
      {
        path: 'about',
        element: <About></About>
      },
      {
        path:"job/:id",
        element: <JobDetails></JobDetails>
      },
      {
        path: 'jobs',
        element: <Jobs></Jobs>
      },
      {
        path: '/addJobs',
        element: <AddJobs></AddJobs>
      }
    ]
  },
]);
export default router;