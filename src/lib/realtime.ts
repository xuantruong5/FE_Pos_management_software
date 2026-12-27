
import Echo from "laravel-echo";
import Pusher from "pusher-js";
import { getToken } from "@/lib/auth";

declare global {
    interface Window {
        Pusher: typeof Pusher;
    }
}

let echoInstance: Echo<"reverb"> | null = null;

export function makeEcho(isSystem = false) {
    if (typeof window === "undefined") {
        return null;
    }

    if (echoInstance) {
        return echoInstance;
    }

    // Nhân viên lấy system_token, Client lấy token
    const token = isSystem
        ? localStorage.getItem("system_token")
        : getToken();

    if (!token) {
        throw new Error("Không tìm thấy token đăng nhập");
    }

    window.Pusher = Pusher;

    echoInstance = new Echo({
        broadcaster: "reverb",
        key: process.env.NEXT_PUBLIC_REVERB_APP_KEY!,
        wsHost: process.env.NEXT_PUBLIC_REVERB_HOST!,
        wsPort: Number(process.env.NEXT_PUBLIC_REVERB_PORT || 8080),
        wssPort: Number(process.env.NEXT_PUBLIC_REVERB_PORT || 8080),
        forceTLS: false,
        enabledTransports: ["ws", "wss"],

        authEndpoint: `${process.env.NEXT_PUBLIC_API_URL}/broadcasting/auth`,

        auth: {
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/json",
            },
        },
    });

    return echoInstance;
}

export function disconnectEcho() {
    if (echoInstance) {
        echoInstance.disconnect();
        echoInstance = null;
    }
}
