import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  matcher: [
    // Tüm route'lar — API, statik dosyalar ve _next dışında
    "/((?!api|admin|customer-dev-login|_next|_vercel|.*\\..*).*)",
  ],
};
