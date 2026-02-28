import React from "react";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  placeholder?: string;
}

const Select: React.FC<SelectProps> = ({
  label,
  options,
  placeholder,
  id,
  ...props
}) => {
  const selectElement = (
    <select id={id} {...props}>
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );

  if (label) {
    return (
      <div className="form-group">
        <label htmlFor={id}>{label}</label>
        {selectElement}
      </div>
    );
  }

  return selectElement;
};

export default Select;
