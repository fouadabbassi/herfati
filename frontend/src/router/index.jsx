import { createBrowserRouter, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import EmployeurList from "../Pages/EmployeurList";
import FreeJobList from "../Pages/FreeJobList";
import CompanyList from "../Pages/CompanyList";
import CompanyCreate from "../Pages/CompanyCreate";
import TeamList from "../Pages/TeamList";
import Chat from "../Pages/Chat";
import Dashboard from "../Pages/Dashboard";
import AdminDashboard from "../Pages/AdminDashboard";
import FreeJobShow from "../Pages/FreeJobShow";
import JobsSearch from "../Pages/JobsSearch";
import CompanyShow from "../Pages/CompanyShow";
import EmployeurShow from "../Pages/EmployeurShow";
import TeamShow from "../Pages/TeamShow";
import TeamCreate from "../Pages/TeamCreate";
import PostJob from "../Pages/PostJob";
import Profile from "../Pages/Profile";
import SavedJobs from "../Pages/SavedJobs";
import MyApplications from "../Pages/MyApplications";
import NotificationsPage from "../Pages/NotificationsPage";
import PageNotFound from "../Pages/PageNotFound";
import AuthLayout from "../layouts/authLayout";
import GeustLayout from "../layouts/geustLayout";
import DashboardLayout from "../layouts/dashboardLayout";
import LoginRegesterLayout from "../layouts/loginRegesterLayout";
import LandingPage from "../Pages/LandingPage";
import AuthPage from "../Compenents/AuthPage";

// Admin-only guard: non-admins are sent back to the normal dashboard.
function RequireAdmin({ children }) {
    const isAdmin = useSelector((state) => state.auth.user?.role === "admin");
    return isAdmin ? children : <Navigate to="/dashboard" replace />;
}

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
                path: "/freejobs/:id",
                element: <FreeJobShow />,
            },
            {
                path: "/search",
                element: <JobsSearch />,
            },
            {
                path: "/candidats",
                element: <EmployeurList />,
            },
            {
                path: "/candidats/:id",
                element: <EmployeurShow />,
            },
            {
                path: "/companys",
                element: <CompanyList />,
            },
            {
                path: "/companys/create",
                element: <CompanyCreate />,
            },
            {
                path: "/companys/:id",
                element: <CompanyShow />,
            },
            {
                path: "/teams",
                element: <TeamList />,
            },
            {
                path: "/teams/create",
                element: <TeamCreate />,
            },
            {
                path: "/teams/:id",
                element: <TeamShow />,
            },
            {
                path: "/chat",
                element: <Chat />,
            },
            {
                path: "/chat/:userId",
                element: <Chat />,
            },
            {
                path: "/post-job",
                element: <PostJob />,
            },
            {
                path: "/saved-jobs",
                element: <SavedJobs />,
            },
            {
                path: "/my-applications",
                element: <MyApplications />,
            },
            {
                path: "/profile",
                element: <Profile />,
            },
            {
                path: "/notifications",
                element: <NotificationsPage />,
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
            {
                path: "/admin",
                element: (
                    <RequireAdmin>
                        <AdminDashboard />
                    </RequireAdmin>
                ),
            },
        ],
    },
]);
