
import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/VerifyOTP.css";

function VerifyOTP() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(30);

  const inputRefs = useRef([]);
  const navigate = useNavigate();

  
  useEffect(() => {
    if (timer === 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  // Handle OTP input
  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  // Handle Backspace
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  // Resend OTP
  const handleResend = () => {
    if (timer !== 0) return;

    setOtp(["", "", "", "", "", ""]);
    setTimer(30);
    inputRefs.current[0].focus();

    alert("Demo OTP resent successfully!");
  };

  // Verify OTP
  const handleContinue = () => {
    const enteredOtp = otp.join("");

    if (enteredOtp.length !== 6) {
      alert("Please enter all 6 digits");
      return;
    }

    alert("OTP verified successfully!");
    navigate("/home");
  };

  return (
    <div className="otp-container">
      <div className="otp-content">

        <button
          className="otp-back"
          onClick={() => navigate("/")}
        >
          ←
        </button>

        <h2>6-digit code</h2>

        <p>Please enter the code we've sent to</p>
        <strong>+91 12345 67890</strong>

        <div className="otp-inputs">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              inputMode="numeric"
              maxLength="1"
              value={digit}
              onChange={(e) =>
                handleChange(e.target.value, index)
              }
              onKeyDown={(e) => handleKeyDown(e, index)}
            />
          ))}
        </div>

        <p className="resend-text">
          Didn't receive a code?{" "}
          {timer > 0 ? (
            <span>({timer}s)</span>
          ) : (
            <button onClick={handleResend}>Resend OTP</button>
          )}
        </p>

        <button
          className="continue-button"
          onClick={handleContinue}
        >
          Continue
        </button>

      </div>
    </div>
  );
}

export default VerifyOTP;
