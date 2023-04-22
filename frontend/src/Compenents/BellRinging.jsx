import { useEffect, useRef, useState } from "react";
import { MessageAlert } from "./message-alert";
import NotificationItem from "./notification-alert";

const BellRinging = ({ unread = 0, onClick }) => {
  const [isNotificationsVisible, setIsNotificationsVisible] = useState(false);
  const [isMessagesVisible, setIsMessagesVisible] = useState(false);
  const [unreadNotifications] = useState(true);
  const [unreadMessages] = useState(false);

  const handleNotificationClick = () => {
    setIsNotificationsVisible(!isNotificationsVisible);
    setIsMessagesVisible(false);
    if (onClick) {
      onClick();
    }
  };

  const handleMessagesClick = () => {
    setIsMessagesVisible(!isMessagesVisible);
    setIsNotificationsVisible(false);
  };

  const notificationRef = useRef(null);
  useEffect(() => {
    function handleClickOutside(event) {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setIsNotificationsVisible(false);
        setIsMessagesVisible(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);


  return (
    <div className="relative flex flex-row items-center justify-end gap-6 z-50" ref={notificationRef}>
      <div className="relative">
        <div onClick={handleNotificationClick} className="cursor-pointer">
          <img
            className="w-6 h-6 object-contain"
            alt="Notifications"
            src={unreadNotifications ? "/property-1true.svg" : "/property-1false.svg"}
          />
          {unread > 0 && (
            <span
              className="absolute -top-1 -right-1 flex items-center justify-center min-w-[18px] h-[18px] rounded-full bg-[#ff4f4f] text-white text-[11px] font-semibold leading-none px-1"
            >
              {unread > 99 ? "99+" : unread}
            </span>
          )}
        </div>

        {isNotificationsVisible && (
          <div className="absolute top-full mt-4 -right-[128px] md:right-0 w-[320px] md:w-[404px] h-[516px] max-h-[80vh] bg-white rounded shadow-xl border border-gray-100 overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#e4e5e8]">
              <span className="text-lg font-medium text-[#18191C]">Notifications</span>
              <span className="text-sm text-[#5e6670] cursor-pointer hover:text-blue-600 transition">
                Mark all as read
              </span>
            </div>
            {/* Content */}
            <NotificationItem
              text="David applied for your Technical Support position"
              time="12 mins ago"
              onAccept={() => alert("Accepted")}
              onReject={() => alert("Rejected")}
            />
            <NotificationItem
              text="David applied for your Technical Support position"
              time="12 mins ago"
              onAccept={() => alert("Accepted")}
              onReject={() => alert("Rejected")}
            />
          </div>
        )}
      </div>

      <div className="relative">
        <div onClick={handleMessagesClick} className="cursor-pointer">
          <img
            className="w-6 h-6 object-contain"
            alt="Messages"
            src={unreadMessages ? "/bellringing1.svg" : "/bellringing.svg"}
          />
        </div>

        {isMessagesVisible && (
          <div className="absolute top-full mt-4 -right-20 md:right-0 w-[320px] md:w-[404px] h-[516px] bg-white rounded shadow-xl border border-gray-100 overflow-y-auto ">
             {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#e4e5e8]">
              <span className="text-lg font-medium text-[#18191C]">Messages</span>
              <span className="text-sm text-[#5e6670] cursor-pointer hover:text-blue-600 transition">
                Mark all as read
              </span>
            </div>
            {/* Content */}
            <MessageAlert
              imageSrc="/ellipse-21@2x.png"
              message="Twitter shortlisted you in their job UI/UX Designer"
              time="57 mins ago"
            />
            <MessageAlert
              imageSrc="/ellipse-21@2x.png"
              message="Twitter shortlisted you in their job UI/UX Designer"
              time="57 mins ago"
            />
          </div>
        )}
      </div>

    </div>
  );
};

export default BellRinging;
