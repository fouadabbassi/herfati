const FooterLink = ({ text }) => {
  return (
    <div className="group w-auto min-w-[150px] box-border h-auto overflow-hidden text-center text-base font-inter cursor-pointer">
      <div className="flex flex-row items-center justify-start py-[6px] gap-1 text-[#9199a3] group-hover:text-white transition-colors duration-200">
        
        <img
          className="w-5 h-5 shrink-0 overflow-hidden hidden group-hover:block animate-fade-in"
          alt=""
          src="/arrow-forward.svg"
        />
        <div className="relative leading-6">
          {text}
        </div>
      </div>
    </div>
  );
};

export default FooterLink;