const MenuItem = ({ text, onSelect, checked, setChecked }) => {
  
  const handleClick = () => {
    onSelect(text);
    setChecked(text);
  };

  return (
    <div
      onClick={handleClick}
      className={`
        w-[200px] rounded cursor-pointer py-2 px-[46px] flex items-center transition-all duration-200
        ${checked 
          ? "bg-[#d0d0d0] justify-between font-medium text-[#18191C]" 
          : "justify-start hover:bg-[#f1f2f4] text-gray-600"
        }
      `}
    >
      <div className={`${checked ? "font-bold" : "font-normal"}`}>
        {text}
      </div>
      
      {checked && (
        <img
          className="w-4 h-4"
          alt="Selected"
          src="/check.svg"
        />
      )}
    </div>
  );
};

export default MenuItem;