import React from "react";
import HouseIcon from "@mui/icons-material/House";
import WbCloudyIcon from "@mui/icons-material/WbCloudy";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="pt-10 pl-16">
      <ul className="flex ml-12">
        <li className="flex flex-col-reverse text-white gap-1 text-2xl font-bold items-center">
          <Link to="/">Home</Link>
          <HouseIcon style={{ height: "24px", width: "24px" }} />
        </li>
        <li className="flex flex-col-reverse text-white gap-1 text-2xl font-bold ml-10 items-center">
          <Link to="/forecast">ForeCast</Link>
          <WbCloudyIcon style={{ height: "24px", width: "24px" }} />
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
