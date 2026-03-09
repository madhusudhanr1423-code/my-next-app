// import { NextResponse } from "next/server";

// export function middleware(request){
//     const path = request.nextUrl.pathname;

//     if(path === "/dashboard"){
//         return NextResponse.redirect(new URL("/",request.url))
//     }
//     return NextResponse.next()
// }

// import { NextResponse } from "next/server";

// export function middleware(request){
//     const token = request.cookies.get("token")

//     if(!token) {
//         return NextResponse.redirect(
//             new URL("/login",request.url)
//         )
//     }

//     return NextResponse.next()
// }

//  export const config = {
//         matcher: ["/dashboard/:path*"],
//     };

// export async function POST() {
//     const res = NextResponse.json({
//         message: "Logged out"
//     });

//     res.cookies.delete("token");

//     return res;
// }

import { NextResponse } from "next/server";
import  { NextRequest } from "next/server";

export function middleware(request){
    const user = request.cookies.get("user")

    if(!user && request.nextUrl.pathname.startsWith("/dashboard")){
        return NextResponse.redirect(new URL("/login",request.url));
    }

    return NextResponse.next()

}