import React from "react";

export default function Input({ label, id, error, ...props }) {
  return (
    <div className="control no-margin">
      <label htmlFor={id}>Email</label>
      <input {...props} id={id} />
      <div className="control-error">
        <p>{error}</p>
      </div>
    </div>
  );
}
