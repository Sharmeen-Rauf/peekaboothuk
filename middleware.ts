import { clerkMiddleware, createRouteMatcher, clerkClient } from "@clerk/nextjs/server";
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
  "/api/webhooks(.*)",
  "/faqs",
  "/thankyou",
  "/about-us",
  "/contact-us",
  "/blogs"
]);

const isAdminRoute = createRouteMatcher(["/admin(.*)"]);
const isStaffRoute = createRouteMatcher(["/staff(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  if (isPublicRoute(req)) return;

  // Protect all non-public routes
  const authObj = auth();
  authObj.protect();

  // Restrict /admin routes to authenticated users
  if (isAdminRoute(req)) {
    const authObj = auth();
    if (!authObj.userId) {
      const url = new URL("/sign-in", req.url);
      return NextResponse.redirect(url);
    }
  }
});

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};
