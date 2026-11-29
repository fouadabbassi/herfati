import { Link } from "react-router-dom";

const Logo = () => {
    return (
        <Link to="/" className="no-underline">
            <div className="w-[117.5px] flex flex-row items-center justify-center relative gap-1">
                <img
                    className="w-10 h-10 object-cover z-0 relative"
                    alt="Logo Icon"
                    src="/my-logo@2x.png"
                />
                <div className="flex-1 flex flex-col items-center justify-center z-10">
                    <div className="w-[73.5px] h-[44.2px] flex flex-col items-center justify-end">
                        <div className="flex flex-col items-center justify-center px-[2px] relative gap-[1px]">
                            <img
                                className="w-[67.4px] h-[20.7px] z-0 relative"
                                alt=""
                                src="/group.svg"
                            />
                            <img
                                className="w-1 h-1 absolute -top-[6px] right-[1.4px] z-10"
                                alt=""
                                src="/vector.svg"
                            />
                        </div>
                        <div className="self-stretch h-[17px] flex flex-row items-center justify-center gap-1">
                            <img
                                className="w-[18.4px] h-px relative"
                                alt=""
                                src="/vector1.svg"
                            />
                            <div className="flex flex-col items-center justify-center">
                                <img
                                    className="w-[24.8px] h-[12.1px] relative"
                                    alt=""
                                    src="/group1.svg"
                                />
                            </div>
                            <img
                                className="w-[18.4px] h-px relative"
                                alt=""
                                src="/vector2.svg"
                            />
                        </div>
                    </div>
                </div>
                <img
                    className="w-[11.8px] h-[23.6px] absolute top-[10.9px] left-[8.2px] z-20"
                    alt=""
                    src="/ellipse-15.svg"
                />
            </div>
        </Link>
    );
};

export default Logo;