import { socialHandles } from "../../source";

import "./SocialHandles.css";

const SocialHandles = () => {
    return (
        <div className="flex social__handles">
            {socialHandles.map((handle, index) => (
                <a href={handle.link} target="_blank"
                    rel="noopener noreferrer"
                    className="icon__container handle"
                    key={index}
                    aria-label={handle.name}
                >
                    {handle.icon}
                </a>
            ))}
        </div>
    )
}
export default SocialHandles;