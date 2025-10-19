import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import './App.scss';
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Payment from "./pages/Payment";
import Withdraw from "./pages/Withdraw";
import History from "./pages/History";
import Auth from './pages/Auth';

const Layout = () => {
  return (
    <div id="app-container" className="app-container">
      <Sidebar />
      <div className="main-content">
        <div className="header">
          <h1 className="page-title" id="page-title">Dashboard</h1>
          <div className="user-menu">
            <div className="user-avatar">JD</div>
          </div>
        </div>
        <Outlet />
      </div>
    </div>
  )
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Dashboard />
      },
      {
        path: "/profile",
        element: <Profile />
      },
      {
        path: "/deposit",
        element: <Payment />
      },
      {
        path: "/withdraw",
        element: <Withdraw />
      },
      {
        path: "/history",
        element: <History />
      },
      {
        path: "/settings",
        element: <div>settings</div>
      },
      {
        path: "/login",
        element: <Auth/>
      },
    ]
  },
]);


function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;