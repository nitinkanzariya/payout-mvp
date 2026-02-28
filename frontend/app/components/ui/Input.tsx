import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const Input: React.FC<InputProps> = ({ label, error, id, ...props }) => {
  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      <input id={id} {...props} />
      {error && (
        <span
          style={{
            color: "var(--danger)",
            fontSize: "0.8rem",
            marginTop: "0.25rem",
            display: "block",
          }}
        >
          {error}
        </span>
      )}
    </div>
  );
};

export default Input;
