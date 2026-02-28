import React from "react";

interface AlertProps {
  type: "error" | "success";
  message: string;
}

const Alert: React.FC<AlertProps> = ({ type, message }) => {
  if (!message) return null;

  return <div className={`alert alert-${type}`}>{message}</div>;
};

export default Alert;
