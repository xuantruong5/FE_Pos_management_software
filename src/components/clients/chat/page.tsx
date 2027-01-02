
"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ArrowLeft, Send, Paperclip, Phone, Video, MoreVertical, CheckCheck, Loader2 } from "lucide-react";
import { makeEcho } from "@/lib/realtime";
import { apiFetch } from "@/lib/api";

interface Message {
    id: number;
    text: string;
    isSent: boolean;
    timestamp: string;
}

interface ApiResponse<T> {
    status: boolean;
    message: string;
    data: T;
}

// Lấy lịch sử tin nhắn
const getMessages = (roomUUID: string) =>
    apiFetch<ApiResponse<Message[]>>("client/room/history-message", {
        method: "POST",
        body: JSON.stringify({ room_uuid: roomUUID }),
    });

export default function ChatPage() {
    const router = useRouter();

    // client nhắn client 
    // const params = useSearchParams();
    // const userId = params.get("userId");
    // const userName = params.get("name") || "Người dùng";
    // const avatar = params.get("avatar") || "/images/default-avatar.png";


    const userName = "Tư vấn khách hàng";
    const avatar = "/images/default-avatar.png";




    const [uuid, setUUID] = useState("");
    const [messages, setMessages] = useState<Message[]>([]);
    const [messageText, setMessageText] = useState("");
    const [status, setStatus] = useState("Đang kết nối...");
    const [loading, setLoading] = useState(true);
    const [sending, setSending] = useState(false);

    const echoRef = useRef<any>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Khởi tạo phòng chat và realtime client nhắn client 
    // useEffect(() => {
    //     console.log("========== CHAT INIT ==========");
    //     console.log("URL:", window.location.href);
    //     console.log("USER ID:", userId);
    //     console.log("TOKEN:", localStorage.getItem("token") ? "CÓ" : "KHÔNG");

    //     if (!userId) {
    //         console.error("Không tìm thấy userId trên URL");
    //         setLoading(false);
    //         return;
    //     }

    //     let mounted = true;
    //     let echo: any = null;
    //     let roomUUID = "";

    //     const init = async () => {
    //         try {
    //             console.log("Đang gọi API lấy phòng...");

    //             const res = await apiFetch<any>(
    //                 `client/room/${userId}`
    //             );

    //             console.log("========== ROOM API ==========");
    //             console.log("Response:", res);
    //             console.log("Data:", res.data);
    //             console.log("UUID:", res.data?.uuid);

    //             roomUUID = res.data?.uuid;

    //             if (!roomUUID) {
    //                 throw new Error("Không tìm thấy UUID trong response");
    //             }

    //             if (!mounted) return;

    //             setUUID(roomUUID);

    //             console.log("Đã lưu UUID:", roomUUID);

    //             const history = await getMessages(roomUUID);

    //             if (!mounted) return;

    //             setMessages(history.data || []);

    //             echo = makeEcho();

    //             if (!echo || !mounted) return;

    //             echoRef.current = echo;

    //             echo.private(`room.${roomUUID}`)
    //                 .listen(".sentMessageSingle", async () => {
    //                     const history = await getMessages(roomUUID);

    //                     if (mounted) {
    //                         setMessages(history.data || []);
    //                     }
    //                 });

    //         } catch (error) {
    //             console.error("CHAT INIT ERROR:", error);
    //         } finally {
    //             if (mounted) setLoading(false);
    //         }
    //     };

    //     init();

    //     return () => {
    //         mounted = false;

    //         if (echo && roomUUID) {
    //             echo.leave(`room.${roomUUID}`);
    //         }

    //         echoRef.current = null;
    //     };
    // }, [userId]);


    // Khởi tạo phòng hỗ trợ và realtime
    useEffect(() => {
        console.log("========== CHAT INIT ==========");
        console.log("URL:", window.location.href);
        console.log(
            "TOKEN:",
            localStorage.getItem("token") ? "CÓ" : "KHÔNG"
        );

        let mounted = true;
        let echo: any = null;
        let roomUUID = "";

        const init = async () => {
            try {
                setLoading(true);
                setStatus("Đang lấy phòng hỗ trợ...");

                const res = await apiFetch<ApiResponse<{
                    id: number;
                    uuid: string;
                    type: number;
                    chat_type: number;
                    status: number;
                }>>("client/room/support");

                if (!res.status || !res.data?.uuid) {
                    throw new Error("Không lấy được phòng hỗ trợ");
                }

                roomUUID = res.data.uuid;

                if (!mounted) return;

                setUUID(roomUUID);

                const history = await getMessages(roomUUID);

                if (!mounted) return;

                setMessages(history.data || []);

                setStatus("Đang kết nối realtime...");

                echo = makeEcho();

                if (!echo || !mounted) return;

                echoRef.current = echo;

                const channel = echo.private(`room.${roomUUID}`);

                channel
                    .subscribed(() => {
                        console.log("SUBSCRIBED CLIENT:", roomUUID);

                        if (mounted) {
                            setStatus("Đã kết nối realtime");
                        }
                    })
                    .error((error: any) => {
                        console.error("CLIENT CHANNEL AUTH ERROR:", error);

                        if (mounted) {
                            setStatus("Lỗi xác thực realtime");
                        }
                    })
                    .listen(".sentMessageSingle", async (event: any) => {
                        console.log("CLIENT RECEIVED MESSAGE:", event);

                        if (!mounted) return;

                        try {
                            const history = await getMessages(roomUUID);

                            if (mounted) {
                                setMessages(history.data || []);
                            }
                        } catch (error) {
                            console.error("Lỗi tải tin nhắn mới:", error);
                        }
                    });

            } catch (error) {
                console.error("CHAT INIT ERROR:", error);

                if (mounted) {
                    setStatus("Không thể kết nối");
                }

            } finally {
                if (mounted) {
                    setLoading(false);
                }
            }
        };

        init();

        return () => {
            mounted = false;

            if (echo && roomUUID) {
                echo.leave(`room.${roomUUID}`);
            }

            echoRef.current = null;
        };
    }, []);






    // Tự động cuộn xuống tin nhắn mới nhất
    useEffect(() => {
        scrollRef.current?.scrollTo({
            top: scrollRef.current.scrollHeight,
            behavior: "smooth",
        });
    }, [messages]);

    // Gửi tin nhắn
    // const handleSend = async () => {
    //     if (!messageText.trim() || !uuid || sending) return;

    //     try {
    //         setSending(true);

    //         await apiFetch("client/room/sent-message", {
    //             method: "POST",
    //             body: JSON.stringify({
    //                 room_uuid: uuid,
    //                 message: messageText.trim(),
    //             }),
    //         });

    //         setMessageText("");

    //         const history = await getMessages(uuid);
    //         setMessages(history.data || []);

    //     } catch (error) {
    //         console.log("Send message error:", error);
    //     } finally {
    //         setSending(false);
    //     }
    // };
    const handleSend = async () => {
        console.log("========== CLICK SEND ==========");

        console.log("Nội dung:", messageText);
        console.log("Room UUID:", uuid);
        console.log("Đang gửi:", sending);

        if (!messageText.trim()) {
            console.log("❌ Nội dung tin nhắn đang trống");
            return;
        }

        if (!uuid) {
            console.log("❌ Chưa có UUID phòng chat");
            return;
        }

        if (sending) {
            console.log("⚠️ Đang gửi tin nhắn, vui lòng chờ");
            return;
        }

        try {
            setSending(true);

            const payload = {
                room_uuid: uuid,
                message: messageText.trim(),
            };

            console.log("📤 Request gửi lên Laravel:", payload);

            const response = await apiFetch<any>(
                "client/room/sent-message",
                {
                    method: "POST",
                    body: JSON.stringify(payload),
                }
            );

            console.log("✅ API trả về:", response);

            setMessageText("");

            console.log("🔄 Đang tải lại lịch sử tin nhắn...");

            const history = await getMessages(uuid);

            console.log("📩 Lịch sử tin nhắn:", history);

            setMessages(history.data || []);

            console.log("✅ Gửi tin nhắn hoàn tất");

        } catch (error) {
            console.error("❌ LỖI GỬI TIN NHẮN:", error);
        } finally {
            setSending(false);
            console.log("========== END SEND ==========");
        }
    };



    return (
        <div className="flex h-screen flex-col bg-[#f5f5f5]">

            {/* Header */}
            <div className="flex items-center gap-3 border-b bg-white px-5 py-4 shadow-sm">

                <button onClick={() => router.back()}>
                    <ArrowLeft size={24} />
                </button>

                <img
                    src={avatar}
                    alt="Avatar"
                    className="h-11 w-11 rounded-full object-cover"
                />

                <div className="flex-1">
                    <h2 className="font-semibold text-gray-800">
                        {userName}
                    </h2>

                    <p className="mt-1 flex items-center gap-2 text-xs text-gray-500">
                        <span className={`h-2 w-2 rounded-full ${status === "Đã kết nối"
                            ? "bg-green-500"
                            : "bg-yellow-500"
                            }`} />
                        {status}
                    </p>
                </div>

                <button className="p-2 hover:text-blue-500">
                    <Phone size={21} />
                </button>

                <button className="p-2 hover:text-blue-500">
                    <Video size={23} />
                </button>

                <button className="p-2 hover:text-blue-500">
                    <MoreVertical size={21} />
                </button>
            </div>

            {/* Danh sách tin nhắn */}
            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto px-4 py-5 sm:px-8"
            >
                <div className="mx-auto flex max-w-4xl flex-col gap-3">

                    {loading ? (
                        <div className="flex justify-center py-20">
                            <Loader2 className="animate-spin text-blue-500" />
                        </div>
                    ) : messages.length === 0 ? (
                        <p className="py-20 text-center text-sm text-gray-400">
                            Chưa có tin nhắn. Hãy bắt đầu trò chuyện!
                        </p>
                    ) : (
                        messages.map((item) => (
                            <div
                                key={item.id}
                                className={`flex ${item.isSent
                                    ? "justify-end"
                                    : "justify-start"
                                    }`}
                            >
                                <div className={`max-w-[75%] rounded-2xl px-4 py-3 shadow-sm ${item.isSent
                                    ? "rounded-br-sm bg-[#4392F9] text-white"
                                    : "rounded-bl-sm bg-white text-gray-800"
                                    }`}>
                                    <p className="whitespace-pre-wrap break-words text-sm leading-6">
                                        {item.text}
                                    </p>

                                    <div className={`mt-2 flex items-center justify-end gap-1 text-[10px] ${item.isSent
                                        ? "text-blue-100"
                                        : "text-gray-400"
                                        }`}>
                                        {item.timestamp}
                                        {item.isSent && <CheckCheck size={13} />}
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Ô nhập tin nhắn */}
            <div className="border-t bg-white px-4 py-3">
                <div className="mx-auto flex max-w-4xl items-end gap-3">

                    <button className="mb-2 text-blue-500">
                        <Paperclip size={24} />
                    </button>

                    <textarea
                        value={messageText}
                        onChange={(e) => setMessageText(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault();
                                handleSend();
                            }
                        }}
                        placeholder="Nhập tin nhắn..."
                        rows={1}
                        className="max-h-32 min-h-11 flex-1 resize-none rounded-2xl bg-gray-100 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-200"
                    />

                    <button
                        onClick={() => {
                            console.log("🖱️ NÚT GỬI ĐƯỢC CLICK");
                            handleSend();
                        }}
                        disabled={!messageText.trim() || sending}
                        className="mb-0.5 flex h-11 w-11 items-center justify-center rounded-full bg-[#4392F9] text-white transition hover:bg-blue-600 disabled:bg-gray-300"
                    >
                        {sending ? (
                            <Loader2 size={19} className="animate-spin" />
                        ) : (
                            <Send size={19} />
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
