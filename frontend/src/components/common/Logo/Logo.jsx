import { Link } from "react-router-dom";
import { APP } from "../../../config/app";

const Logo = () => {
  return (
    <Link to="/" className="flex items-center gap-3">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0F4C81] text-white font-bold text-xl shadow-lg">
        DC
      </div>

      <div>
        <h2 className="font-['Poppins'] text-xl font-bold text-[#0F4C81]">
          {APP.name}
        </h2>

        <p className="text-xs text-gray-500">
          {APP.tagline}
        </p>
      </div>
    </Link>
  );
};

export default Logo;