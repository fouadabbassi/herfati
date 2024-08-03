const LinkItem = ({ text }) => {
  return (
    <div className="group flex cursor-pointer flex-row items-center justify-center gap-2 w-auto py-2">
      <div className="relative flex flex-col items-center justify-between">
        <div className="relative z-0 font-medium leading-6 tracking-[0.5px] text-[#424242] transition-colors group-hover:text-[#424242]/75">
          {text}
        </div>
        <div className="absolute top-full mt-0.5 h-[2px] bg-[#037DC2] transition-all duration-500 ease-out w-0 group-hover:w-full"></div>
        
      </div>
    </div>
  );
};

export default LinkItem;