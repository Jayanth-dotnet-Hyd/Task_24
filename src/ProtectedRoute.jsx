import React from "react";
import { Navigate } from "react-router-dom";
function ProtectedRoute({children}){
    const islogged=localStorage.getItem("token")
     if (!islogged){
        return <Navigate to="/login" replace/>
     }
     return children
}
export default ProtectedRoute;