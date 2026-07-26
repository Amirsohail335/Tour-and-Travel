// const Button = ({
//     children,
//     variant = "primary",
//     className = "",
//     ...props
//   }) => {
//     const variants = {
//       primary:
//         "bg-[#0F4C81] text-white hover:bg-[#0b3d66]",
//       secondary:
//         "bg-[#F4A261] text-white hover:bg-[#e28d3b]",
//       outline:
//         "border border-[#0F4C81] text-[#0F4C81] hover:bg-[#0F4C81] hover:text-white",
//     };

//     return (
//       <button
//         className={`rounded-xl px-6 py-3 font-medium transition duration-300 ${variants[variant]} ${className}`}
//         {...props}
//       >
//         {children}
//       </button>
//     );
//   };

//   export default Button;
import clsx from "clsx";

const variants = {
  primary: "bg-[#0F4C81] text-white hover:bg-[#0B3B63]",

  secondary: "bg-[#F4A261] text-white hover:bg-[#E08C3E]",

  outline:
    "border border-[#0F4C81] text-[#0F4C81] hover:bg-[#0F4C81] hover:text-white",

  white: "bg-white text-[#0F4C81] hover:bg-gray-100",
};

const Button = ({
  children,
  variant = "primary",
  className = "",
  ...props
}) => {
  return (
    <button
      {...props}
      className={clsx(
        "rounded-xl px-6 py-3 font-semibold transition-all duration-300",
        variants[variant],
        className
      )}
    >
      {children}
    </button>
  );
};

export default Button;
