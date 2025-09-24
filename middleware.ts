import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server";
import { callbackify } from "util";


export default withAuth({
  // Matches the pages config in `[...nextauth]`
//   pages: {
//     signIn: "/login",
//     error: "/error",
//   },

  callbacks: {
    authorized({ req, token }: { req: any; token?: any }) {
      const { pathname } = req.nextUrl;
      if (
        pathname.startsWith("/api/auth") ||
        pathname === "/video" ||
        pathname === "/register"
      )
        return true;

      if (pathname === "/" || pathname.startsWith("/api/videos")) {
        return true;
      }

      return !!token;
    },
  },
});
 

export const config={
    matcher:[

        "/((?!|_next/static|_next/image|favicon.ico|public/).*)"
    ]
}