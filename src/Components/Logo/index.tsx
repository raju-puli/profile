import { logo } from "../../assets";

import "./Logo.css";

const Logo = () => {
    return (
        <div className="flex__center logo">
            <img src={logo} alt="" />
        </div>
    )
};

export default Logo;