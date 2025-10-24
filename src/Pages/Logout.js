import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout() {
  const nav = useNavigate();
  useEffect(() => {
    localStorage.removeItem("kc_user");
    localStorage.removeItem("kc_logged_in");
    setTimeout(() => nav("/login"), 500);
  }, [nav]);

  return (
    <div className="container d-flex justify-content-center py-5">
      <div className="card p-4 text-center" style={{ maxWidth: 420, width: "100%" }}>
        <h3>Logging Out...</h3>
        <p className="text-muted">Please wait, you will be redirected shortly.</p>
      </div>
    </div>
  );
}

export default Logout;
