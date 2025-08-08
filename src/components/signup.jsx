import React, { useState } from 'react';
import './signup.css';

const Signup = ({ onSignupSuccess }) => {
  const [action, setAction] = useState("Sign Up");

  const handleSubmit = () => {
    if (action === "Sign Up") {
      onSignupSuccess();
    } else {
      alert("Signin Successfully!");
    }
  };

  return (
    <div className='container'>
      <div className="header">
        <div className="text"> {action} </div>
        <div className="underline"></div>
      </div>

      <div className="inputs">
        <div className="input">
          <input type="text" placeholder="Username" />
        </div>

        <div className="input">
          {action === "Login" ? <div></div> : <input type="e-mail" placeholder="Email" />}
        </div>

        <div className="input">
          <input type="password" placeholder="Password" />
        </div>
      </div>

      {action === "Sign Up" ? (
        <div></div>
      ) : (
        <div className="forgot-password">
          Forgot Password?<span>Click Here!</span>
        </div>
      )}

      <div className="submit-container">
        <div className={action === "Sign Up" ? "submit gray" : "submit"} onClick={() => setAction ("Sign Up")}>
         Login
        </div>
        <div className={action === "Login" ? "submit gray" : "submit"} onClick={() => handleSubmit("Login")}>
          Sign Up
        </div>
        
      </div>
    </div>
  );
};

export default Signup;



// ahsarism
// JujAeqlwgnUi1jge