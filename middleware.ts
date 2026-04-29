import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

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
  auth().protect();
});

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};
