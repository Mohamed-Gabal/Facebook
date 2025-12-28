import React from "react";
import "./login.css";

const Login = ({ setUser }) => {
  const signIn = () => {
    const dummyUser = {
      name: "Gabal",
      email: "gabal@example.com",
    };
    setUser(dummyUser);
  }

  return (
    <div className="login">
      <div className="login_box">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg"
          alt="Facebook logo"
          className="login_logo_img"
        />
        <p className="login_text">Facebook</p>

        <button className="login_button" onClick={signIn}>
          Sign In
        </button>
      </div>
    </div>
  );
};

export default Login;
