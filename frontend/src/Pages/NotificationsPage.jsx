/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    getNotifications,
    markNotificationRead,
    markAllNotificationsRead,
} from "../redux/notificationSlice";
import PageHeader from "../Compenents/PageHeader";
import NotificationItem from "../Compenents/notification-alert";

const NotificationsPage = () => {
    const dispatch = useDispatch();
    const notifications = useSelector((state) => state.notification.notifications);
    const unreadCount = useSelector((state) => state.notification.unreadCount);
    const loading = useSelector((state) => state.notification.loading);

    useEffect(() => {
        dispatch(getNotifications());
    }, [dispatch]);

    const handleMarkRead = (notification) => {
        if (!notification.read_at) {
            dispatch(markNotificationRead(notification.id));
        }
    };

    const handleMarkAllRead = () => {
        dispatch(markAllNotificationsRead());
    };

    // ── Extract human-readable text from notification ──
    const getNotificationText = (notification) => {
        return (
            notification.message ||
            notification.body ||
            notification.title ||
            "Notification"
        );
    };

    // ── Relative time helper ──
    const getNotificationTime = (notification) => {
        if (!notification.created_at) return "";
        const date = new Date(notification.created_at);
        const now = new Date();
        const diffMs = now - date;
        const diffMins = Math.floor(diffMs / 60000);
        if (diffMins < 1) return "Just now";
        if (diffMins < 60) return `${diffMins} mins ago`;
        const diffHours = Math.floor(diffMins / 60);
        if (diffHours < 24) return `${diffHours} hours ago`;
        const diffDays = Math.floor(diffHours / 24);
        if (diffDays < 7) return `${diffDays} days ago`;
        return date.toLocaleDateString();
    };

    return (
        <div className="w-full bg-white overflow-hidden text-left font-sans min-h-[80vh]">
            <PageHeader title="Notifications" crumb="Notifications" />

            <div className="mx-4 md:mx-[12%] my-8 min-h-[400px]">
                {/* ── Toolbar ── */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 p-4 bg-background-muted rounded-lg border border-border">
                    <div className="flex items-center gap-3">
                        <span className="text-xl">🔔</span>
                        <span className="text-lg font-semibold text-text">
                            Notifications
                        </span>
                        {unreadCount > 0 && (
                            <span className="bg-danger text-white rounded-full px-2.5 py-0.5 text-xs font-semibold">
                                {unreadCount} unread
                            </span>
                        )}
                    </div>

                    {notifications.length > 0 && unreadCount > 0 && (
                        <button
                            onClick={handleMarkAllRead}
                            className="px-6 py-2.5 bg-primary hover:bg-primary-dark text-white rounded text-sm font-semibold transition-all cursor-pointer active:scale-95"
                        >
                            Mark All as Read
                        </button>
                    )}
                </div>

                {/* ── Notifications list ── */}
                {loading ? (
                    <div className="text-center py-16 text-base text-primary">
                        Loading notifications...
                    </div>
                ) : notifications.length > 0 ? (
                    <div className="flex flex-col gap-0 border border-border rounded-lg overflow-hidden bg-white">
                        {notifications.map((notification) => (
                            <NotificationItem
                                key={notification.id}
                                text={getNotificationText(notification)}
                                time={getNotificationTime(notification)}
                                onAccept={() => handleMarkRead(notification)}
                                onReject={() => {}}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-lg border border-border">
                        <div className="text-5xl mb-4">🔔</div>
                        <div className="text-xl font-semibold text-text mb-2">
                            No Notifications Yet
                        </div>
                        <div className="text-sm text-text-muted">
                            You don&apos;t have any notifications right now.
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default NotificationsPage;
