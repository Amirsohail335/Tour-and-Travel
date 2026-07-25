const Button = ({
    children,
    variant = "primary",
    className = "",
    ...props
  }) => {
    const variants = {
      primary:
        "bg-[#0F4C81] text-white hover:bg-[#0b3d66]",
      secondary:
        "bg-[#F4A261] text-white hover:bg-[#e28d3b]",
      outline:
        "border border-[#0F4C81] text-[#0F4C81] hover:bg-[#0F4C81] hover:text-white",
    };
  
    return (
      <button
        className={`rounded-xl px-6 py-3 font-medium transition duration-300 ${variants[variant]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  };
  
  export default Button;