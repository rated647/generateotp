import { use, useEffect, useState } from "react";

export default function Otpgenerator () {
  const [otp, setOtp] = useState(null);
  const [timer, setTimer] = useState(0);

  const countTime = timer > 0;
  const generateOtp = () => Math.floor(100000 + Math.random() * 900000);

  const handleGenerateOtp = () => {
    setOtp(generateOtp());
    setTimer(5);
  };

  useEffect(() => {
    if (!countTime) {
      return;
    }

    const intervalId = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [countTime]);

  return (
    <div className="container">
      <h1 id="otp-title">OTP Generator</h1>
      <h2 id="otp-display">
        {otp ? otp : "Click 'Generate OTP' to get a code"}
      </h2>
      <p id="otp-timer" aria-live="assertive">
        {countTime
          ? `Expires in: ${timer} seconds`
          : otp && "OTP expired. Click the button to generate a new OTP"}
      </p>
      <button
        id="generate-otp-button"
        disabled={timer}
        onClick={handleGenerateOtp}
      >
        Generate OTP
      </button>
    </div>
  );
};
