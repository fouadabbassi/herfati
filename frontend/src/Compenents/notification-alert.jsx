const NotificationItem = ({ text, time, onAccept, onReject }) => (
    <div className="flex flex-col items-start justify-start p-3 md:px-6 gap-3 border-b border-[#e4e5e8] w-full hover:bg-gray-50 transition-colors last:border-0">
        <div className="flex flex-col items-start justify-start gap-1 w-full">
            <div className="text-black leading-6 text-sm font-medium w-full break-words">
                {text}
            </div>
            <div className="text-xs md:text-sm leading-5 text-[#767f8c]">
                {time}
            </div>
        </div>

        <div className="flex gap-3 mt-1">
            <button
                onClick={onAccept}
                className="px-4 py-2 bg-[#4CAF50] hover:bg-[#43a047] text-white text-sm rounded transition-colors shadow-sm"
            >
                قبول
            </button>
            <button
                onClick={onReject}
                className="px-4 py-2 bg-[#F44336] hover:bg-[#d32f2f] text-white text-sm rounded transition-colors shadow-sm"
            >
                رفض
            </button>
        </div>
    </div>
);

export default NotificationItem;