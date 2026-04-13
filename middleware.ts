// import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { clerkMiddleware } from '@clerk/nextjs/server';
// import { clerkMiddleware } from "@clerk/nextjs";

import { NextResponse } from "next/server";


// const isProtectedRoute = createRouteMatcher([
//   'admin/add-job',
//   'admin/all-jobs',
//   'admin/stats',
//   'admin/profile',
//   'admin/register'
// ]);

// const isProtectedRoute = createRouteMatcher([
//   '/'
  
// ]);

export default clerkMiddleware();


export const config = {
  matcher: ['/((?!.*\\..*|_next).*)'],
};


