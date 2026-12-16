
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Signup.css";

function Signup() {
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

 const handleGetOTP = () => {
  if (phone.length !== 10) {
    alert("Please enter a valid 10-digit mobile number");
    return;
  }

  navigate("/verify-otp");
};

  return (
    <div className="signup-container">
      <div className="signup-content">
        <button className="back-button">←</button>

        <h2>Sign Up to Fastor</h2>

        <p>
          Let us know your mobile number and we
          will send you an OTP for verification.
        </p>

        <div className="phone-input">
          <span>+91</span>
          <input
            type="tel"
            placeholder="00000 00000"
            maxLength="10"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value.replace(/\D/g, ""))
            }
          />
        </div>

        <button className="otp-button" onClick={handleGetOTP}>
          Get OTP
        </button>

        <small>
          By clicking, I accept the Terms & Conditions
          and Privacy Policy
        </small>
      </div>
    </div>
  );
}

export default Signup;
