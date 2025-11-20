import React from "react";
import { useNavigate } from "react-router-dom";
function Dashboard() {
    const navigate = useNavigate()
    function LogOut() {
        localStorage.removeItem("token")
        navigate("/login")
    }
    return (
        <>
            <h1>Dashboard</h1>
            <button onClick={LogOut}>LogOut</button>
        </>
    )
}
export default Dashboard;