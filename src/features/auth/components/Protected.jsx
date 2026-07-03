import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router";
import React from 'react'
import AuthLoader from "./AuthLoader";

const Protected = ({ children }) => {
    const { loading, initializing, user } = useAuth()

    if (initializing) {
        return <AuthLoader title="Loading..." subtitle="Please wait" />;
    }

    if (!user) {
        return <Navigate to={'/login'} />
    }

    return children
}

export default Protected