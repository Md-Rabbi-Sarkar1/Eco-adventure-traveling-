import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Layout from './Layout/Layout.jsx';
import ErrorElement from './ErrorElement.jsx';
import Home from './Pages/Home.jsx'
import Register from './Pages/Register.jsx';
import Login from './Pages/Login.jsx';
import Data from './Pages/Data.jsx';
import Details from './Pages/Details.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout></Layout>,
    errorElement:<ErrorElement></ErrorElement>,
    children:[
      {
        path:'/',
        element: <Home></Home>,
        loader:() => fetch('datas.json')
      },
      {
        path:'login',
        element:<Login></Login>
      },
      {
        path:'register',
        element:<Register></Register>
      },
      {
        path:'/details/:ids',
        element:<Details></Details>,
        loader:() => fetch('datas.json')
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
