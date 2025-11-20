import React from "react";
import { Link } from "react-router-dom";
function Home() {
    return (
        <>
            <h1>Home Page</h1>

            <p>Welcome! Please login before accessing the Dashboard.</p>
            <Link to="/login">Login</Link>
            <Link to="/dashboard">Dashboard</Link>
        </>
    )
}
export default Home