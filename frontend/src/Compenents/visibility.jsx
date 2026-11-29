/* eslint-disable react/prop-types */
import { useState } from "react";

const Visibility = ({ onVisibilityChange }) => {
    const [visibility, setVisibility] = useState(true);

    const handleVisibilityToggle = () => {
        setVisibility((prev) => {
            const newVisibility = !prev;
            onVisibilityChange(newVisibility);
            return newVisibility;
        });
    };

    return (
        <div>
            <img
                className="w-6 h-6 cursor-pointer ml-2" 
                alt="visibility toggle"
                src={!visibility ? "/property-1show.svg" : "/visibility.svg"}
                onClick={handleVisibilityToggle}
            />
        </div>
    );
};

export default Visibility;