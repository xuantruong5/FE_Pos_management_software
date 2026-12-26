
// import { getToken, removeToken } from "@/lib/auth";

// const API_URL = process.env.NEXT_PUBLIC_API_URL;

// function redirectToLogin(message = "Bạn cần đăng nhập để thực hiện chức năng này."): never {
//   removeToken();
//   if (typeof window !== "undefined") {
//     window.location.replace("/auth/login");
//   }
//   throw new Error(message);
// }

// export async function apiFetch<T>(
//   endpoint: string,
//   options: RequestInit = {}
// ): Promise<T> {
//   if (!API_URL) {
//     throw new Error("Chưa cấu hình NEXT_PUBLIC_API_URL");
//   }

//   const cleanEndpoint = endpoint.replace(/^\//, "");
//   const isAuthEndpoint = ["login","register","login/google",].includes(cleanEndpoint);
//   const token = getToken();

//   if (!isAuthEndpoint && typeof window !== "undefined" && !token) {
//     redirectToLogin();
//   }

//   const response = await fetch(`${API_URL.replace(/\/$/, "")}/${cleanEndpoint}`, {
//     ...options,
//     headers: {
//       "Content-Type": "application/json",
//       Accept: "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//       ...options.headers,
//     },
//   });

//   const contentType = response.headers.get("content-type");
//   const data = contentType?.includes("application/json")
//     ? await response.json()
//     : await response.text();

//   const message =
//     typeof data === "object" && data !== null
//       ? String(data.message || "Có lỗi xảy ra")
//       : String(data || "Có lỗi xảy ra");

//   // if (!isAuthEndpoint && (response.status === 401 || /unauthenticated|đăng nhập/i.test(message))) {
//   if (!isAuthEndpoint && response.status === 401) {
//     redirectToLogin(message);
//   }

//   if (!response.ok) {
//     throw new Error(message);
//   }

//   return data as T;
// }




import { getToken, removeToken } from "@/lib/auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

function redirectToLogin(
  message = "Bạn cần đăng nhập để thực hiện chức năng này."
): never {
  removeToken();

  if (typeof window !== "undefined") {
    const loginPath = window.location.pathname.startsWith("/auth/client")
      ? "/auth/client/login"
      : "/auth/login";

    window.location.replace(loginPath);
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

  const isAuthEndpoint = [
    "login",
    "register",
    "login/google",
    "client/login",
  ].includes(cleanEndpoint);

  const token = getToken();

  if (!isAuthEndpoint && typeof window !== "undefined" && !token) {
    redirectToLogin();
  }

  const response = await fetch(
    `${API_URL.replace(/\/$/, "")}/${cleanEndpoint}`,
    {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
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

  if (!isAuthEndpoint && response.status === 401) {
    redirectToLogin(message);
  }

  if (!response.ok) {
    throw new Error(message);
  }

  return data as T;
}

