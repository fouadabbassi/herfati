export const MessageAlert = ({ imageSrc, message, time, isJobAlert }) => (
    <div className="flex flex-row items-start justify-start p-3 md:px-6 gap-3 hover:bg-gray-50 transition-colors cursor-pointer border-b border-gray-100 last:border-0 w-full">
        
        <img
            className={`
                object-cover shrink-0
                ${isJobAlert ? "w-6 h-6 rounded-none" : "w-12 h-12 rounded-full"}
            `}
            alt=""
            src={imageSrc}
        />
        <div className="flex flex-col items-start justify-start gap-1 w-full">
            <div className="text-black leading-6 text-sm font-medium w-full break-words">
                {message}
            </div>
            <div className="text-xs md:text-sm leading-5 text-gray-500">
                {time}
            </div>
        </div>
    </div>
);