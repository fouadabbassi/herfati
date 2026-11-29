import { createBrowserRouter } from "react-router-dom";
import EmployeurList from "../Pages/EmployeurList";
import FreeJobList from "../Pages/FreeJobList";
import CompanyList from "../Pages/CompanyList";
import TeamList from "../Pages/TeamList";
import Chat from "../Pages/Chat";
import Dashboard from "../Pages/Dashboard";
import FreeJobShow from "../Pages/FreeJobShow";
import CompanyShow from "../Pages/CompanyShow";
import EmployeurShow from "../Pages/EmployeurShow";
import TeamShow from "../Pages/TeamShow";
import PageNotFound from "../Pages/PageNotFound";
import AuthLayout from "../layouts/authLayout";
import GeustLayout from "../layouts/geustLayout";
import DashboardLayout from "../layouts/dashboardLayout";
import LoginRegesterLayout from "../layouts/loginRegesterLayout";
import LandingPage from "../Pages/LandingPage";
import AuthPage from "../Compenents/AuthPage";
export const router = createBrowserRouter([
    {
        element: <GeustLayout />,
        children: [
            { path: "/", element: <LandingPage /> },
        ],
    },
    {
        element: <LoginRegesterLayout />,
        children: [
            { path: "/login", element: <AuthPage /> },
            { path: "/register", element: <AuthPage /> },
            { path: "*", element: <PageNotFound /> },
        ],
    },
    {
        element: <AuthLayout />,
        children: [
            {
                path: "/freejobs",
                element: <FreeJobList />,
            },
            {
                path: "/freejobs/{id}",
                element: <FreeJobShow data={"id"} />,
            },
            {
                path: "/candidats",
                element: <EmployeurList />,
            },
            {
                path: "/candidats/{id}",
                element: <EmployeurShow data={"id"} />,
            },
            {
                path: "/companys",
                element: <CompanyList />,
            },
            {
                path: "/companys/{id}",
                element: <CompanyShow data={"id"} />,
            },
            {
                path: "/teams",
                element: <TeamList />,
            },
            {
                path: "/teams/{id}",
                element: <TeamShow data={"id"} />,
            },
            {
                path: "/chat",
                element: <Chat />,
            },
        ],
    },

    {
        element: <DashboardLayout />,
        children: [
            {
                path: "/dashboard",
                element: <Dashboard />,
            },
        ],
    },
]);
