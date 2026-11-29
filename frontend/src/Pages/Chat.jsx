/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
    getConversations,
    getMessagesWithUser,
    sendMessage,
    setActiveChat,
} from "../redux/messageSlice";
import PageHeader from "../Compenents/PageHeader";

const Chat = () => {
    const { userId } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const conversations = useSelector((state) => state.message.conversations);
    const activeMessages = useSelector((state) => state.message.activeMessages);
    const activeChatUser = useSelector((state) => state.message.activeChatUser);
    const loadingConversations = useSelector((state) => state.message.loadingConversations);
    const loadingMessages = useSelector((state) => state.message.loadingMessages);
    const sendingMessage = useSelector((state) => state.message.sendingMessage);
    const currentUser = useSelector((state) => state.auth.user);

    const [messageText, setMessageText] = useState("");
    const messagesEndRef = useRef(null);

    // ── Fetch conversation list on mount ──
    useEffect(() => {
        dispatch(getConversations());
    }, [dispatch]);

    // ── When a userId is in the URL, open that conversation ──
    useEffect(() => {
        if (userId && conversations.length > 0) {
            const conv = conversations.find((c) => {
                return (
                    c.sender?.id === Number(userId) ||
                    c.receiver?.id === Number(userId)
                );
            });
            const otherUser = conv
                ? conv.sender?.id === Number(userId)
                    ? conv.sender
                    : conv.receiver
                : { id: Number(userId) };

            dispatch(setActiveChat(otherUser));
            dispatch(getMessagesWithUser(userId));
        }
    }, [userId, conversations, dispatch]);

    // ── Auto-scroll when new messages arrive ──
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [activeMessages]);

    // ── Helpers ──
    const getOtherUser = (conversation) => {
        if (!currentUser) return conversation.sender || conversation.receiver;
        return conversation.sender?.id === currentUser.id
            ? conversation.receiver
            : conversation.sender;
    };

    const handleSelectConversation = (conversation) => {
        const otherUser = getOtherUser(conversation);
        if (otherUser?.id) {
            dispatch(setActiveChat(otherUser));
            dispatch(getMessagesWithUser(otherUser.id));
            navigate(`/chat/${otherUser.id}`);
        }
    };

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!messageText.trim() || !activeChatUser?.id) return;
        dispatch(
            sendMessage({ receiver_id: activeChatUser.id, message: messageText })
        );
        setMessageText("");
    };

    // ── Render ──
    return (
        <div className="w-full bg-white overflow-hidden text-left font-sans min-h-[80vh]">
            <PageHeader title="Messages" crumb="Messages" />

            <div className="mx-4 md:mx-[8%] my-6 flex flex-col md:flex-row gap-4 min-h-[600px]">
                {/* ── LEFT PANE: Conversation List ── */}
                <div className="w-full md:w-80 flex-shrink-0 border border-border rounded-lg bg-white shadow-card overflow-hidden flex flex-col">
                    <div className="px-4 py-4 border-b border-border text-base font-semibold text-text">
                        Conversations
                    </div>

                    <div className="flex-1 overflow-y-auto max-h-[560px]">
                        {loadingConversations && (
                            <div className="p-5 text-center text-sm text-primary">
                                Loading...
                            </div>
                        )}

                        {!loadingConversations && conversations.length === 0 && (
                            <div className="p-5 text-center text-sm text-text-muted">
                                No conversations yet.
                            </div>
                        )}

                        {conversations.map((conversation) => {
                            const otherUser = getOtherUser(conversation);
                            const otherId = otherUser?.id;
                            const active = Number(userId) === Number(otherId);

                            return (
                                <div
                                    key={otherId || conversation.id}
                                    onClick={() =>
                                        handleSelectConversation(conversation)
                                    }
                                    className={`p-3.5 cursor-pointer border-b border-gray-100 flex items-center gap-3 transition-all ${
                                        active
                                            ? "bg-primary/5"
                                            : "bg-white hover:bg-background-muted"
                                    }`}
                                >
                                    {/* Avatar */}
                                    {otherUser?.profile_image ? (
                                        <img
                                            src={otherUser.profile_image}
                                            alt={otherUser.name}
                                            className="w-11 h-11 rounded-full object-cover shrink-0"
                                        />
                                    ) : (
                                        <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-lg shrink-0">
                                            {otherUser?.name?.[0]?.toUpperCase() ||
                                                "U"}
                                        </div>
                                    )}

                                    {/* Name + last message + unread badge */}
                                    <div className="flex-1 overflow-hidden min-w-0">
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-[15px] font-medium text-text truncate">
                                                {otherUser?.name ||
                                                    `User #${otherId}`}
                                            </span>
                                            {conversation.unread_count > 0 && (
                                                <span className="shrink-0 min-w-[20px] h-5 rounded-full bg-danger text-white text-[11px] font-semibold flex items-center justify-center px-1.5">
                                                    {conversation.unread_count}
                                                </span>
                                            )}
                                        </div>
                                        {conversation.last_message && (
                                            <div className="text-[13px] text-text-muted truncate mt-0.5">
                                                {typeof conversation.last_message ===
                                                "string"
                                                    ? conversation.last_message
                                                    : conversation.last_message
                                                          .message || ""}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* ── RIGHT PANE: Active Chat Thread ── */}
                <div className="flex-1 border border-border rounded-lg bg-white shadow-card overflow-hidden flex flex-col">
                    {/* Chat header */}
                    <div className="px-5 py-4 border-b border-border flex items-center gap-3">
                        {activeChatUser?.profile_image ? (
                            <img
                                src={activeChatUser.profile_image}
                                alt={activeChatUser.name}
                                className="w-10 h-10 rounded-full object-cover"
                            />
                        ) : (
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                                {activeChatUser?.name?.[0]?.toUpperCase() || "U"}
                            </div>
                        )}
                        <div className="text-base font-semibold text-text">
                            {activeChatUser?.name || "Select a conversation"}
                        </div>
                    </div>

                    {/* Messages area */}
                    <div className="flex-1 overflow-y-auto p-5 bg-background-muted max-h-[440px] min-h-[300px]">
                        {loadingMessages && (
                            <div className="text-center text-sm text-primary py-5">
                                Loading messages...
                            </div>
                        )}

                        {!loadingMessages && !activeChatUser && (
                            <div className="text-center text-sm text-text-muted py-10">
                                Select a conversation to start messaging.
                            </div>
                        )}

                        {activeChatUser &&
                            !loadingMessages &&
                            activeMessages.length === 0 && (
                                <div className="text-center text-sm text-text-muted py-10">
                                    No messages in this conversation yet.
                                </div>
                            )}

                        {activeMessages.map((msg) => {
                            const isMine = msg.sender_id === currentUser?.id;
                            return (
                                <div
                                    key={msg.id}
                                    className={`flex mb-3 ${
                                        isMine ? "justify-end" : "justify-start"
                                    }`}
                                >
                                    <div
                                        className={`max-w-[70%] px-4 py-2.5 text-sm leading-5 whitespace-pre-wrap break-words ${
                                            isMine
                                                ? "bg-primary text-white rounded-xl rounded-br-sm shadow-sm"
                                                : "bg-white text-text rounded-xl rounded-bl-sm shadow-sm border border-border-light"
                                        }`}
                                    >
                                        {msg.message || msg.body || ""}
                                        <div
                                            className={`text-[11px] mt-1 ${
                                                isMine
                                                    ? "text-white/70"
                                                    : "text-text-muted"
                                            }`}
                                        >
                                            {msg.created_at
                                                ? new Date(
                                                      msg.created_at
                                                  ).toLocaleTimeString([], {
                                                      hour: "2-digit",
                                                      minute: "2-digit",
                                                  })
                                                : ""}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Composer */}
                    {activeChatUser && (
                        <form
                            onSubmit={handleSendMessage}
                            className="px-4 py-3.5 border-t border-border flex items-end gap-3"
                        >
                            <textarea
                                value={messageText}
                                onChange={(e) => setMessageText(e.target.value)}
                                placeholder="Type your message..."
                                rows={2}
                                className="flex-1 p-3 border border-border rounded-lg text-sm font-sans resize-none outline-none focus:border-primary transition-colors"
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" && !e.shiftKey) {
                                        e.preventDefault();
                                        handleSendMessage(e);
                                    }
                                }}
                            />
                            <button
                                type="submit"
                                disabled={sendingMessage || !messageText.trim()}
                                className={`px-6 py-3 rounded-lg text-sm font-semibold transition-all self-stretch ${
                                    sendingMessage || !messageText.trim()
                                        ? "bg-primary/50 text-white/70 cursor-not-allowed"
                                        : "bg-primary hover:bg-primary-dark text-white cursor-pointer active:scale-95"
                                }`}
                            >
                                {sendingMessage ? "Sending..." : "Send"}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Chat;
