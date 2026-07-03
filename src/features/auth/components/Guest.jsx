import React from "react";
import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router";
import AuthLoader from "./AuthLoader";

const Guest = ({ children }) => {
    const { loading, initializing, user } = useAuth();

    if (initializing) {
        return <AuthLoader title="Loading..." subtitle="Please wait" />;
    }

    if (user) {
        return <Navigate to="/" replace />;
    }

    return children;
};

export default Guest;
