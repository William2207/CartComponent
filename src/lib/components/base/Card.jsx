import React from "react";

const Card = ({ children, className = "", hover = false }) => (
  <div
    className={`bg-white rounded-lg border border-gray-200 shadow-sm ${
      hover ? "hover:shadow-md transition-shadow duration-200" : ""
    } ${className}`}
  >
    {children}
  </div>
);

export default Card;
