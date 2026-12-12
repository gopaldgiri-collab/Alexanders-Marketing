export const APP_URL = "https://app.alexanders.life";
export const appUrl = (path) => `${APP_URL}${path.startsWith("/") ? path : `/${path}`}`;
