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
  "/api/webhooks(.*)"
]);

const isAdminRoute = createRouteMatcher(["/admin(.*)"]);
const isStaffRoute = createRouteMatcher(["/staff(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  if (isPublicRoute(req)) return;

  // Protect all non-public routes
  const authObj = auth();
  authObj.protect();

  // Restrict /admin routes to the primary admin email
  if (isAdminRoute(req)) {
    const { userId } = authObj;
    
    if (!userId) {
      const url = new URL("/sign-in", req.url);
      return NextResponse.redirect(url);
    }

    // Fetch user details to verify email
    const user = await clerkClient.users.getUser(userId);
    const userEmail = user.emailAddresses.find(e => e.id === user.primaryEmailAddressId)?.emailAddress;
    const allowedAdmin = "peekaboothrentalweb1850@gmail.com";
    
    if (userEmail !== allowedAdmin) {
      console.log(`Unauthorized admin access attempt by: ${userEmail}`);
      const url = new URL("/", req.url);
      return NextResponse.redirect(url);
    }
  }
});

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};
