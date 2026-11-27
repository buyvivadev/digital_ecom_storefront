import React from "react";

// required -> red "*" after the label (only when there is a label to mark)
const Label = ({ label, required = false }) => {
  return (
    <label className="mb-2.5 block text-sm font-medium leading-none text-gray-300">
      {label}
      {required && label ? (
        <span className="ml-0.5 text-red-500" aria-hidden="true">
          *
        </span>
      ) : null}
    </label>
  );
};

export default Label;
