
import { getToken, removeToken, getSystemToken, removeSystemToken,} from "@/lib/auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL;
function redirectToLogin(
    message: string,
    isClient: boolean
): never {
    if (isClient) {
        removeToken();
        localStorage.removeItem("user");
        window.location.replace("/auth/Client/login");
    } else {
        removeSystemToken();
        localStorage.removeItem("system_user");
        window.location.replace("/auth/login");
    }

    throw new Error(message);
}

export async function apiFetch<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    if (!API_URL) {
        throw new Error("Chưa cấu hình NEXT_PUBLIC_API_URL");
    }
    const cleanEndpoint = endpoint.replace(/^\//, "");
    // API đăng nhập không cần token
    const isAuthEndpoint = [
        "login",
        "register",
        "login/google",
        "client/login",
    ].includes(cleanEndpoint);
    // Phân biệt theo nhóm API, không phụ thuộc URL trang hiện tại
    const isClient = cleanEndpoint.startsWith("client/");
    // Lấy token đúng hệ thống
    const token = isClient
        ? getToken()
        : getSystemToken();
    // Kiểm tra đăng nhập
    if (!isAuthEndpoint && typeof window !== "undefined" && !token) {
        redirectToLogin(
            "Bạn cần đăng nhập để thực hiện chức năng này.",
            isClient
        );
    }
    const response = await fetch(
        `${API_URL.replace(/\/$/, "")}/${cleanEndpoint}`,
        {
            ...options,
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
                ...(token
                    ? { Authorization: `Bearer ${token}` }
                    : {}),
                ...options.headers,
            },
        }
    );

    const contentType = response.headers.get("content-type");
    const data = contentType?.includes("application/json")
        ? await response.json()
        : await response.text();

    const message =
        typeof data === "object" && data !== null
            ? String(data.message || "Có lỗi xảy ra")
            : String(data || "Có lỗi xảy ra");

    // Token hết hạn hoặc không hợp lệ
    if (!isAuthEndpoint && response.status === 401) {
        redirectToLogin(message, isClient);
    }
    if (!response.ok) {
        throw new Error(message);
    }
    return data as T;
}






