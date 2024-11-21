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
import AuthProvider from './Provider/AuthProvider.jsx';
import PrivateRoute from './PrivateRoute/PrivateRoute.jsx';
import Profile from './Pages/Profile.jsx';
import Update from './Pages/Update.jsx';
import DynamicTitle from './DynamicTitle.jsx';

const router = createBrowserRouter([
  <DynamicTitle></DynamicTitle>,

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
        element:<PrivateRoute><Details></Details></PrivateRoute>,
        loader:() => fetch('datas.json')
      },
      {
        path:'/profile',
        element:<PrivateRoute><Profile></Profile></PrivateRoute>
      },
      {
        path:'/update',
        element:<PrivateRoute><Update></Update></PrivateRoute>
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
        <AuthProvider>
      <RouterProvider router={router}>
      </RouterProvider>
   
    </AuthProvider>
  </StrictMode>,
)
