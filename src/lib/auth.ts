
export function getToken(): string | null {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("token");
}
export function setToken(token: string): void {
    if (typeof window !== "undefined") {
        localStorage.setItem("token", token);
    }
}
export function removeToken(): void {
    if (typeof window !== "undefined") {
        localStorage.removeItem("token");
    }
}
// Token hệ thống bán tại nhà
export function getSystemToken(): string | null {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("system_token");
}
export function setSystemToken(token: string): void {
    if (typeof window !== "undefined") {
        localStorage.setItem("system_token", token);
    }
}
export function removeSystemToken(): void {
    if (typeof window !== "undefined") {
        localStorage.removeItem("system_token");
    }
}


