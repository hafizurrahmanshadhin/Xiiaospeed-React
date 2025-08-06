import React from "react";

const Button = ({ buttonText, className }) => {
  return (
    <button
      className={`love-font mx-auto md:mx-0 text-white font-bold uppercase py-2 px-4 rounded w-fit ${
        className ? className : "bg-blue-500 hover:bg-blue-700"
      }`}
    >
      {buttonText}
    </button>
  );
};

export default Button;
