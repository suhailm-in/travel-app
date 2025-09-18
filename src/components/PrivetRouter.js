import React from "react";
import { useLocation, Navigate } from "react-router-dom";

function PrivetRouter({Component}){
    const user_data = JSON.parse(localStorage.getItem("user_data"));
    const location = useLocation();

    if (user_data?.access) {
        return <Component />
    } else {
        return <Navigate to={`/auth/login?next=${location.pathname}`} replace />
    }
}

export default PrivetRouter;
