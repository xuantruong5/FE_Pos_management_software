
"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Search, Send, Paperclip, Phone, Video, MoreHorizontal, CheckCheck, Loader2, MessageCircle, RefreshCw, UserRound, Clock, Info, X } from "lucide-react";
import { makeEcho } from "@/lib/realtime";
import { apiFetch } from "@/lib/api";

interface Customer {
    id: number;
    name: string;
    email?: string;
    phone?: string;
    avatar?: string | null;
}

interface ChatRoom {
    id: number;
    uuid: string;
    client: Customer;
    last_message?: string | null;
    last_message_at?: string | null;
    unread_count: number;
}

interface Message {
    id: number;
    text: string;
    isSent: boolean;
    timestamp: string;
    sender_type?: number;
}

interface ApiResponse<T> {
    status: boolean;
    message?: string;
    data: T;
}

const getInitials = (name?: string) => {
    if (!name) return "KH";
    return name.trim().split(/\s+/).slice(-2).map(x => x[0]).join("").toUpperCase();
};

const formatTime = (value?: string | null) => {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleTimeString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
    });
};

export default function ChatPage() {
    const [rooms, setRooms] = useState<ChatRoom[]>([]);
    const [selectedRoom, setSelectedRoom] = useState<ChatRoom | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [search, setSearch] = useState("");
    const [messageText, setMessageText] = useState("");
    const [loadingRooms, setLoadingRooms] = useState(true);
    const [loadingMessages, setLoadingMessages] = useState(false);
    const [sending, setSending] = useState(false);
    const [status, setStatus] = useState("Đang kết nối...");
    const [error, setError] = useState("");

    const scrollRef = useRef<HTMLDivElement>(null);
    const echoRef = useRef<any>(null);

    // Lấy danh sách phòng chat của nhân viên
    const loadRooms = useCallback(async () => {
        try {
            const response = await apiFetch<ApiResponse<any[]>>(
                "chat/rooms"
            );

            if (!response.status) {
                throw new Error(response.message || "Không lấy được danh sách chat");
            }

            const data: ChatRoom[] = (response.data || []).map(item => ({
                id: item.room_id,
                uuid: item.room_uuid,

                client: {
                    id: item.client_id,
                    name: item.full_name,
                    email: item.email,
                    phone: item.phone_number,
                    avatar: item.avatar,
                },

                last_message: item.last_message || null,
                last_message_at: item.last_message_at || null,
                unread_count: item.unread_count || 0,
            }));

            setRooms(data);

            setSelectedRoom(current => {
                if (!current) return current;
                return data.find(room => room.uuid === current.uuid) || current;
            });

            setError("");

        } catch (err) {
            console.error("LOAD CHAT ROOMS:", err);
            setError("Không thể tải danh sách cuộc trò chuyện.");
        } finally {
            setLoadingRooms(false);
        }
    }, []);

    // Lấy lịch sử tin nhắn
    const loadMessages = useCallback(async (roomUUID: string) => {
        try {
            setLoadingMessages(true);

            const response = await apiFetch<ApiResponse<Message[]>>(
                "chat/room/history-message",
                {
                    method: "POST",
                    body: JSON.stringify({ room_uuid: roomUUID }),
                }
            );

            if (!response.status) {
                throw new Error(response.message || "Không lấy được tin nhắn");
            }

            setMessages(response.data || []);
        } catch (err) {
            console.error("LOAD MESSAGES:", err);
            setMessages([]);
        } finally {
            setLoadingMessages(false);
        }
    }, []);

    // Khởi tạo trang và cập nhật danh sách định kỳ
    useEffect(() => {
        loadRooms();

        const interval = setInterval(() => {
            loadRooms();
        }, 15000);

        return () => clearInterval(interval);
    }, [loadRooms]);

    // Chọn phòng: tải lịch sử và đăng ký realtime
    useEffect(() => {
        if (!selectedRoom?.uuid) {
            setMessages([]);
            return;
        }

        let mounted = true;
        const roomUUID = selectedRoom.uuid;
        let echo: any = null;

        const init = async () => {
            await loadMessages(roomUUID);

            if (!mounted) return;

            try {
                setStatus("Đang kết nối realtime...");

                echo = makeEcho(true);
                if (!echo || !mounted) return;

                echoRef.current = echo;

                const channel = echo.private(`room.${roomUUID}`);

channel
    .subscribed(() => {
        console.log("SUBSCRIBED STAFF:", roomUUID);

        if (mounted) {
            setStatus("Đã kết nối realtime");
        }
    })
    .error((error: any) => {
        console.error("STAFF CHANNEL AUTH ERROR:", error);

        if (mounted) {
            setStatus("Lỗi xác thực realtime");
        }
    })
    .listen(".sentMessageSingle", async (event: any) => {
        console.log("STAFF RECEIVED MESSAGE:", event);

        if (!mounted) return;

        await loadMessages(roomUUID);
        await loadRooms();
    });
            } catch (err) {
                console.error("REALTIME ERROR:", err);
                setStatus("Không kết nối được realtime");
            }
        };

        init();

        return () => {
            mounted = false;

            if (echo) {
                echo.leave(`room.${roomUUID}`);
            }

            echoRef.current = null;
        };
    }, [selectedRoom?.uuid, loadMessages, loadRooms]);

    // Tự động cuộn xuống cuối đoạn chat
    useEffect(() => {
        scrollRef.current?.scrollTo({
            top: scrollRef.current.scrollHeight,
            behavior: "smooth",
        });
    }, [messages]);

    // Gửi tin nhắn
    const handleSend = async () => {
        if (!messageText.trim() || !selectedRoom || sending) return;

        try {
            setSending(true);

            await apiFetch("chat/room/sent-message", {
                method: "POST",
                body: JSON.stringify({
                    room_uuid: selectedRoom.uuid,
                    message: messageText.trim(),
                }),
            });

            setMessageText("");

            await loadMessages(selectedRoom.uuid);
            await loadRooms();
        } catch (err) {
            console.error("SEND MESSAGE:", err);
            setError("Gửi tin nhắn thất bại. Vui lòng thử lại.");
        } finally {
            setSending(false);
        }
    };

    // Tìm kiếm khách hàng
    const filteredRooms = useMemo(() => {
        const keyword = search.trim().toLowerCase();

        if (!keyword) return rooms;

        return rooms.filter(room =>
            room.client?.name?.toLowerCase().includes(keyword) ||
            room.client?.phone?.toLowerCase().includes(keyword) ||
            room.client?.email?.toLowerCase().includes(keyword)
        );
    }, [rooms, search]);

    const totalUnread = rooms.reduce(
        (total, room) => total + (room.unread_count || 0),
        0
    );

    return (
        <div className="flex h-[calc(100vh-32px)] min-h-[600px] overflow-hidden rounded-xl border border-gray-200 bg-white text-gray-800 shadow-sm">

            {/* CỘT TRÁI: DANH SÁCH CUỘC TRÒ CHUYỆN */}
            <aside className="flex w-[320px] shrink-0 flex-col border-r border-gray-200 bg-white">

                <div className="border-b border-gray-100 p-5">
                    <div className="mb-5 flex items-center justify-between">
                        <div>
                            <h1 className="text-xl font-bold text-gray-900">
                                Tin nhắn
                            </h1>
                            <p className="mt-1 text-xs text-gray-500">
                                Quản lý tư vấn khách hàng
                            </p>
                        </div>

                        <button
                            onClick={loadRooms}
                            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                            title="Tải lại"
                        >
                            <RefreshCw size={18} />
                        </button>
                    </div>

                    <div className="relative">
                        <Search
                            size={17}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Tìm kiếm khách hàng..."
                            className="h-10 w-full rounded-lg border border-gray-200 bg-gray-50 pl-9 pr-9 text-sm outline-none focus:border-blue-400 focus:bg-white"
                        />
                        {search && (
                            <button
                                onClick={() => setSearch("")}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                            >
                                <X size={15} />
                            </button>
                        )}
                    </div>

                    <div className="mt-4 flex items-center justify-between text-xs">
                        <span className="font-medium text-gray-500">
                            Tất cả cuộc trò chuyện
                        </span>
                        <span className="rounded-full bg-blue-50 px-2.5 py-1 font-semibold text-blue-600">
                            {rooms.length}
                        </span>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto">
                    {loadingRooms ? (
                        <div className="flex justify-center py-16">
                            <Loader2 className="animate-spin text-blue-500" />
                        </div>
                    ) : error && rooms.length === 0 ? (
                        <div className="px-5 py-12 text-center text-sm text-red-500">
                            {error}
                        </div>
                    ) : filteredRooms.length === 0 ? (
                        <div className="px-5 py-16 text-center">
                            <MessageCircle className="mx-auto mb-3 text-gray-300" size={32} />
                            <p className="text-sm text-gray-500">
                                Chưa có cuộc trò chuyện
                            </p>
                        </div>
                    ) : (
                        filteredRooms.map(room => {
                            const active = selectedRoom?.uuid === room.uuid;

                            return (
                                <button
                                    key={room.uuid}
                                    onClick={() => {
                                        setSelectedRoom(room);
                                        setError("");
                                    }}
                                    className={`flex w-full items-center gap-3 border-b border-gray-50 px-4 py-4 text-left transition hover:bg-gray-50 ${active ? "bg-blue-50/80" : ""
                                        }`}
                                >
                                    <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
                                        {room.client?.avatar ? (
                                            <img
                                                src={room.client.avatar}
                                                alt=""
                                                className="h-full w-full rounded-full object-cover"
                                            />
                                        ) : (
                                            getInitials(room.client?.name)
                                        )}
                                        <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center justify-between gap-2">
                                            <p className="truncate text-sm font-semibold text-gray-800">
                                                {room.client?.name || "Khách hàng"}
                                            </p>
                                            <span className="shrink-0 text-[10px] text-gray-400">
                                                {formatTime(room.last_message_at)}
                                            </span>
                                        </div>

                                        <div className="mt-1 flex items-center justify-between gap-2">
                                            <p className="truncate text-xs text-gray-500">
                                                {room.last_message || "Chưa có tin nhắn"}
                                            </p>

                                            {room.unread_count > 0 && (
                                                <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 px-1.5 text-[10px] font-semibold text-white">
                                                    {room.unread_count}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </button>
                            );
                        })
                    )}
                </div>

                <div className="border-t border-gray-100 px-5 py-3">
                    <p className="text-xs text-gray-400">
                        {totalUnread} tin nhắn chưa đọc
                    </p>
                </div>
            </aside>

            {/* CỘT GIỮA: NỘI DUNG CHAT */}
            <main className="flex min-w-0 flex-1 flex-col bg-[#f8fafc]">

                {selectedRoom ? (
                    <>
                        <header className="flex h-[76px] shrink-0 items-center justify-between border-b border-gray-200 bg-white px-6">
                            <div className="flex min-w-0 items-center gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
                                    {getInitials(selectedRoom.client?.name)}
                                </div>

                                <div className="min-w-0">
                                    <h2 className="truncate font-semibold text-gray-900">
                                        {selectedRoom.client?.name || "Khách hàng"}
                                    </h2>
                                    <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-500">
                                        <span className="h-2 w-2 rounded-full bg-green-500" />
                                        {status}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-1">
                                <button className="rounded-lg p-2.5 text-gray-500 hover:bg-gray-100">
                                    <Phone size={19} />
                                </button>
                                <button className="rounded-lg p-2.5 text-gray-500 hover:bg-gray-100">
                                    <Video size={20} />
                                </button>
                                <button className="rounded-lg p-2.5 text-gray-500 hover:bg-gray-100">
                                    <MoreHorizontal size={21} />
                                </button>
                            </div>
                        </header>

                        <div
                            ref={scrollRef}
                            className="flex-1 overflow-y-auto px-6 py-6"
                        >
                            {loadingMessages ? (
                                <div className="flex justify-center py-16">
                                    <Loader2 className="animate-spin text-blue-500" />
                                </div>
                            ) : messages.length === 0 ? (
                                <div className="flex h-full items-center justify-center">
                                    <div className="text-center">
                                        <MessageCircle className="mx-auto mb-3 text-gray-300" size={38} />
                                        <p className="text-sm text-gray-400">
                                            Chưa có tin nhắn. Hãy bắt đầu trò chuyện!
                                        </p>
                                    </div>
                                </div>
                            ) : (
                                <div className="mx-auto flex max-w-3xl flex-col gap-5">
                                    {messages.map(message => (
                                        <div
                                            key={message.id}
                                            className={`flex ${message.isSent
                                                    ? "justify-end"
                                                    : "justify-start"
                                                }`}
                                        >
                                            <div className="max-w-[75%]">
                                                <div
                                                    className={`rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm ${message.isSent
                                                            ? "rounded-br-sm bg-blue-600 text-white"
                                                            : "rounded-bl-sm border border-gray-100 bg-white text-gray-800"
                                                        }`}
                                                >
                                                    <p className="whitespace-pre-wrap break-words">
                                                        {message.text}
                                                    </p>
                                                </div>

                                                <div className={`mt-1.5 flex items-center gap-1 text-[10px] text-gray-400 ${message.isSent ? "justify-end" : "justify-start"
                                                    }`}>
                                                    {message.timestamp}
                                                    {message.isSent && (
                                                        <CheckCheck size={13} className="text-blue-500" />
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {error && (
                            <div className="px-6 pb-2 text-xs text-red-500">
                                {error}
                            </div>
                        )}

                        <div className="border-t border-gray-200 bg-white p-4">
                            <div className="mx-auto flex max-w-3xl items-end gap-3">
                                <button className="mb-2 text-gray-400 hover:text-blue-600">
                                    <Paperclip size={21} />
                                </button>

                                <textarea
                                    value={messageText}
                                    onChange={e => setMessageText(e.target.value)}
                                    onKeyDown={e => {
                                        if (e.key === "Enter" && !e.shiftKey) {
                                            e.preventDefault();
                                            handleSend();
                                        }
                                    }}
                                    placeholder="Nhập tin nhắn..."
                                    rows={1}
                                    className="max-h-32 min-h-11 flex-1 resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-blue-400 focus:bg-white"
                                />

                                <button
                                    onClick={handleSend}
                                    disabled={!messageText.trim() || sending}
                                    className="mb-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-700 disabled:bg-gray-300"
                                >
                                    {sending ? (
                                        <Loader2 size={18} className="animate-spin" />
                                    ) : (
                                        <Send size={18} />
                                    )}
                                </button>
                            </div>
                            <p className="mt-2 text-center text-[10px] text-gray-400">
                                Enter để gửi · Shift + Enter để xuống dòng
                            </p>
                        </div>
                    </>
                ) : (
                    <div className="flex flex-1 flex-col items-center justify-center text-center">
                        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 text-blue-500">
                            <MessageCircle size={36} />
                        </div>
                        <h2 className="font-semibold text-gray-800">
                            Hộp thư tư vấn khách hàng
                        </h2>
                        <p className="mt-2 text-sm text-gray-400">
                            Chọn một khách hàng bên trái để xem cuộc trò chuyện.
                        </p>
                    </div>
                )}
            </main>

            {/* CỘT PHẢI: THÔNG TIN KHÁCH HÀNG */}
            <aside className="hidden w-[260px] shrink-0 flex-col border-l border-gray-200 bg-white xl:flex">
                {selectedRoom ? (
                    <>
                        <div className="border-b border-gray-100 px-5 py-6 text-center">
                            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-xl font-semibold text-blue-700">
                                {selectedRoom.client?.avatar ? (
                                    <img
                                        src={selectedRoom.client.avatar}
                                        alt=""
                                        className="h-full w-full rounded-full object-cover"
                                    />
                                ) : (
                                    getInitials(selectedRoom.client?.name)
                                )}
                            </div>

                            <h3 className="font-semibold text-gray-900">
                                {selectedRoom.client?.name || "Khách hàng"}
                            </h3>
                            <p className="mt-1 text-xs text-gray-400">
                                Khách hàng
                            </p>
                        </div>

                        <div className="border-b border-gray-100 p-5">
                            <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold">
                                <Info size={16} className="text-gray-400" />
                                Thông tin liên hệ
                            </h4>

                            <div className="space-y-4 text-xs">
                                <div>
                                    <p className="mb-1 text-gray-400">Số điện thoại</p>
                                    <p className="font-medium text-gray-700">
                                        {selectedRoom.client?.phone || "Chưa cập nhật"}
                                    </p>
                                </div>

                                <div>
                                    <p className="mb-1 text-gray-400">Email</p>
                                    <p className="break-all font-medium text-gray-700">
                                        {selectedRoom.client?.email || "Chưa cập nhật"}
                                    </p>
                                </div>

                                <div>
                                    <p className="mb-1 text-gray-400">Mã phòng chat</p>
                                    <p className="break-all font-medium text-gray-700">
                                        {selectedRoom.uuid}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="p-5">
                            <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                                <Clock size={16} className="text-gray-400" />
                                Trạng thái cuộc trò chuyện
                            </h4>
                            <span className="inline-flex rounded-full bg-green-50 px-3 py-1.5 text-xs font-medium text-green-700">
                                Đang hoạt động
                            </span>
                        </div>
                    </>
                ) : (
                    <div className="flex flex-1 items-center justify-center px-5 text-center text-sm text-gray-400">
                        <div>
                            <UserRound className="mx-auto mb-2" size={28} />
                            Chọn khách hàng để xem thông tin
                        </div>
                    </div>
                )}
            </aside>
        </div>
    );
}
