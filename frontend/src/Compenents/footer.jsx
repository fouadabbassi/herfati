import Logo from "./logo.jsx";
import FooterLink from "./footer-link.jsx";

const Footer = () => {
  return (
    <footer className="w-full bg-[#18191c] text-[#5e6670] font-inter text-lg flex flex-col items-center ">
      
      <div className="w-full max-w-[1440px] px-6 lg:px-36 py-12 box-border">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-10 lg:gap-0">
          
          <div className="flex flex-col items-start gap-6 w-full lg:w-[268px]">
            <Logo />
            <div className="flex flex-col gap-3 w-full">
              <div className="flex items-start gap-1">
                <span className="leading-7">Call now:</span>
                <span className="leading-7 font-medium text-white">
                  +112 634 798 215
                </span>
              </div>
              <p className="text-sm leading-5 text-[#767f8c] max-w-[268px]">
                Elgin St. Dallas, Delaware 26000, Settat Sity, Maroc
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 w-full lg:w-auto mt-8 lg:mt-0">
            
            {/* Quick Link */}
            <div className="flex flex-col items-start gap-4">
              <h3 className="text-white text-xl font-medium">Quick Link</h3>
              <div className="flex flex-col gap-1 text-base text-[#9199a3]">
                <FooterLink text="About" />
                <FooterLink text="Pricing" />
                <FooterLink text="Contact" />
                <FooterLink text="Blog" />
              </div>
            </div>

            {/* Candidate */}
            <div className="flex flex-col items-start gap-4">
              <h3 className="text-white text-xl font-medium">Candidate</h3>
              <div className="flex flex-col gap-1 text-base text-[#9199a3]">
                <FooterLink text="Create Team" />
                <FooterLink text="Browser" />
                <FooterLink text="Dashboard" />
                <FooterLink text="Saved Jobs" />
              </div>
            </div>

            {/* Support */}
            <div className="flex flex-col items-start gap-4">
              <h3 className="text-white text-xl font-medium">Support</h3>
              <div className="flex flex-col gap-1 text-base text-[#9199a3]">
                <FooterLink text="Faqs" />
                <FooterLink text="Privacy Policy" />
                <FooterLink text="Terms Conditions" />
              </div>
            </div>

            {/* Companies */}
            <div className="flex flex-col items-start gap-4">
              <h3 className="text-white text-xl font-medium">Companies</h3>
              <div className="flex flex-col gap-1 text-base text-[#9199a3]">
                <FooterLink text="Post a Job" />
                <FooterLink text="Browser" />
                <FooterLink text="Dashboard" />
                <FooterLink text="Save Candidate" />
              </div>
            </div>

          </div>
        </div>
      </div>

      <div className="w-full border-t border-[#2f3338] bg-[#18191c]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-[300px] py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#767f8c]">
          
          <div className="leading-5 text-center md:text-left">
            @ 2024 Herfati - All rights Reserved
          </div>

          <div className="flex items-center gap-5">
            <img className="w-[10px] h-5" alt="Facebook" src="/vector3.svg" />
            <img className="w-5 h-5 shrink-0" alt="Youtube" src="/youtube-1.svg" />
            <img className="w-5 h-5 shrink-0" alt="Instagram" src="/instagram-1.svg" />
            <img className="w-5 h-5 shrink-0" alt="Twitter" src="/twitter-1.svg" />
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;