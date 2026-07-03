import { createBrowserRouter } from "react-router";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import Protected from "./features/auth/components/Protected";
import Guest from "./features/auth/components/Guest";
import Home from "./features/interview/pages/Home";
import Interview from "./features/interview/pages/Interview";
import NotFound from "./features/auth/pages/NotFound";


export const router = createBrowserRouter([
    {
        path: "/login",
        element: <Guest><Login /></Guest>
    },
    {
        path: "/register",
        element: <Guest><Register /></Guest>
    },
    {
        path: "/",
        element: <Protected><Home /></Protected>
    },
    {
        path: "/interview/:interviewId",
        element: <Protected><Interview /></Protected>
    },
    {
        path: "*",
        element: <NotFound />
    }
])