import React from "react";

interface SpinnerProps {
  fullPage?: boolean;
}

const Spinner: React.FC<SpinnerProps> = ({ fullPage = false }) => {
  return (
    <div
      className="loading-container"
      style={fullPage ? { minHeight: "100vh" } : { minHeight: "200px" }}
    >
      <div className="spinner"></div>
    </div>
  );
};

export default Spinner;
