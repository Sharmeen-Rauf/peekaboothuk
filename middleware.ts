import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isPublicRoute = createRouteMatcher([
  "/",
  "/pricing",
  "/gallery",
  "/events",
  "/photo-booths",
  "/wedding-photo-booth-rental",
  "/corporate-event-photo-booth-rental",
  "/parties",
  "/open-air-photo-booth-rental",
  "/360-photo-booth-rental",
  "/vogue-magazine-photo-booth-rental",
  "/digital-photo-booth-rental",
  "/ai-studio",
  "/get-a-quote",
  "/terms-and-conditions",
  "/privacy-policy",
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/api/webhooks(.*)"
]);

const isAdminRoute = createRouteMatcher(["/admin(.*)"]);
const isStaffRoute = createRouteMatcher(["/staff(.*)"]);

export default clerkMiddleware((auth, req) => {
  if (isPublicRoute(req)) return;

  // Protect all non-public routes
  auth().protect();

  // Restrict /admin routes to the primary admin email
  if (isAdminRoute(req)) {
    const { sessionClaims } = auth();
    const userEmail = (sessionClaims?.email as string) || "";
    const allowedAdmin = "info@peekaboothpk.com";
    
    if (userEmail !== allowedAdmin) {
      const url = new URL("/", req.url);
      return NextResponse.redirect(url);
    }
  }
});

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};
