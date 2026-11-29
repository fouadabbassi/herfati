import { useRef } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useMouseParallax } from "../hooks/useMouseParallax";
import Title from "../Compenents/title";

const LandingPage = () => {
    const isAuthenticated = useSelector((state) => state.auth.isLoggedIn);
    
    const ball1Ref = useRef(null);
    const ball2Ref = useRef(null);

    useMouseParallax([ball1Ref, ball2Ref]);

    return (
        <>
              <div className="fixed w-full h-full top-0 left-0 pointer-events-none">
                {/* الكرة 1: أعلى اليسار */}
                <div 
                    ref={ball1Ref}
                    className="absolute w-[400px] h-[400px] rounded-full bg-primary/20 will-change-transform"
                    style={{ top: '-10%', left: '-5%' }} 
                />
                 {/* الكرة 2: وسط اليمين */}
                 <div 
                    ref={ball2Ref}
                    className="absolute w-[300px] h-[300px] rounded-full bg-orange-400/20 will-change-transform"
                    style={{ top: '40%', right: '-5%' }}
                />
            </div>

            <div className="w-full relative min-h-[800px] xl:h-[800px] overflow-hidden font-inter z-10">
                <div className="w-full h-full flex flex-col xl:block">

                    <div className="relative w-full px-6 pt-10 xl:px-0 xl:pt-0 xl:absolute xl:w-[66.94%] xl:top-[57px] xl:right-[23.06%] xl:left-[10%] xl:h-[400px] z-20">
                        <div className="flex flex-col items-start justify-start gap-6 xl:absolute xl:top-0 xl:left-0">
                            
                            <Title />

                            <div className="w-full max-w-[710px] relative text-base md:text-[18px] leading-[28px] text-[#5e6670] inline-block">
                                <p>
                                    une plateforme innovante visant à faciliter la recherche d emploi et le recrutement. 
                                    Rejoignez-nous dès maintenant pour une expérience de recherche d emploi et de 
                                    recrutement unique et innovante
                                </p>
                            </div>

                            {!isAuthenticated && (
                                <Link to="/register" className="no-underline text-[#424242]">
                                    <div className="rounded-[15px] border border-[#0a65cc] overflow-hidden flex flex-row items-center justify-center text-base text-[#0a65cc]">
                                        <div className="rounded-[4px] bg-[#e7f0fa] flex flex-row items-center justify-center py-4 px-8 hover:bg-[#dbe9f9] transition-colors">
                                            <div className="relative leading-6 capitalize font-semibold">
                                                Register now
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            )}
                        </div>
                    </div>

                    <img
                        className="hidden xl:block absolute top-[4px] right-[144px] w-[265px] h-[507px] object-contain z-10"
                        alt=""
                        src="/pngpersonne@2x copy.png"
                    />

                    <div className="relative w-full mt-10 px-4 xl:px-0 xl:mt-0 xl:absolute xl:top-[417px] xl:left-0 xl:right-0 z-30">
                        <div className="flex flex-wrap justify-center gap-4 xl:block">
                            
                            <div className="group w-full sm:w-[48%] md:w-[45%] lg:w-[22%] xl:w-auto bg-white rounded-lg p-3 flex flex-row items-center gap-2 shadow-sm border border-gray-100/50 xl:absolute xl:top-0 xl:left-[144px] xl:py-[12px] xl:px-[5px] transition-all duration-300 hover:shadow-[0px_12px_48px_rgba(0,44,109,0.1)] hover:-translate-y-1 cursor-default">
                                <div className="rounded-[4px] bg-[#e7f0fa] p-3 xl:p-4 flex items-start justify-start transition-colors duration-300 group-hover:bg-[#0a65cc]">
                                    <img className="w-8 h-8 xl:w-10 xl:h-10 shrink-0 transition-all duration-300 group-hover:brightness-0 group-hover:invert" alt="" src="./buildingsduotone-1 copy.svg" />
                                </div>
                                <div className="flex flex-col items-start justify-start gap-1 xl:gap-[6px]">
                                    <div className="xl:w-[180px] text-lg xl:text-2xl font-medium text-[#18191c]">175,324</div>
                                    <div className="xl:w-[180px] text-sm xl:text-base text-[#767f8c]">Live Job</div>
                                </div>
                            </div>

                            <div className="group w-full sm:w-[48%] md:w-[45%] lg:w-[22%] xl:w-auto bg-white rounded-lg p-3 flex flex-row items-center gap-2 shadow-sm border border-gray-100/50 xl:absolute xl:top-0 xl:left-[438px] xl:py-[12px] xl:px-[5px] transition-all duration-300 hover:shadow-[0px_12px_48px_rgba(0,44,109,0.1)] hover:-translate-y-1 cursor-default">
                                <div className="rounded-[4px] bg-[#e7f0fa] p-3 xl:p-4 flex items-start justify-start transition-colors duration-300 group-hover:bg-[#0a65cc]">
                                    <img className="w-8 h-8 xl:w-10 xl:h-10 shrink-0 transition-all duration-300 group-hover:brightness-0 group-hover:invert" alt="" src="/buildingsduotone-1.svg" />
                                </div>
                                <div className="flex flex-col items-start justify-start gap-1 xl:gap-[6px]">
                                    <div className="xl:w-[180px] text-lg xl:text-2xl font-medium text-[#18191c]">97,354</div>
                                    <div className="xl:w-[180px] text-sm xl:text-base text-[#767f8c]">Companies</div>
                                </div>
                            </div>

                            <div className="group w-full sm:w-[48%] md:w-[45%] lg:w-[22%] xl:w-auto bg-white rounded-lg p-3 flex flex-row items-center gap-2 shadow-sm border border-gray-100/50 xl:absolute xl:top-0 xl:left-[732px] xl:py-[12px] xl:px-[5px] transition-all duration-300 hover:shadow-[0px_12px_48px_rgba(0,44,109,0.1)] hover:-translate-y-1 cursor-default">
                                <div className="rounded-[4px] bg-[#e7f0fa] p-3 xl:p-4 flex items-start justify-start transition-colors duration-300 group-hover:bg-[#0a65cc]">
                                    <img className="w-8 h-8 xl:w-10 xl:h-10 shrink-0 transition-all duration-300 group-hover:brightness-0 group-hover:invert" alt="" src="/usersduotone-1.svg" />
                                </div>
                                <div className="flex flex-col items-start justify-start gap-1 xl:gap-[6px]">
                                    <div className="xl:w-[180px] text-lg xl:text-2xl font-medium text-[#18191c]">847,154</div>
                                    <div className="xl:w-[180px] text-sm xl:text-base text-[#767f8c]">Candidates</div>
                                </div>
                            </div>

                            <div className="group w-full sm:w-[48%] md:w-[45%] lg:w-[22%] xl:w-auto bg-white rounded-lg p-3 flex flex-row items-center gap-2 shadow-sm border border-gray-100/50 xl:absolute xl:top-0 xl:left-[1026px] xl:py-[12px] xl:px-[5px] transition-all duration-300 hover:shadow-[0px_12px_48px_rgba(0,44,109,0.1)] hover:-translate-y-1 cursor-default">
                                <div className="rounded-[4px] bg-[#e7f0fa] p-3 xl:p-4 flex items-start justify-start transition-colors duration-300 group-hover:bg-[#0a65cc]">
                                    <img className="w-8 h-8 xl:w-10 xl:h-10 shrink-0 transition-all duration-300 group-hover:brightness-0 group-hover:invert" alt="" src="/briefcaseduotone-1.svg" />
                                </div>
                                <div className="flex flex-col items-start justify-start gap-1 xl:gap-[6px]">
                                    <div className="xl:w-[180px] text-lg xl:text-2xl font-medium text-[#18191c]">7,532</div>
                                    <div className="xl:w-[180px] text-sm xl:text-base text-[#767f8c]">New Jobs</div>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </>
    );
};

export default LandingPage;