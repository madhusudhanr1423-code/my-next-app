// import { NextResponse } from "next/server";

// export async function GET(){
//     const response = NextResponse.json({
//         message: "Logged in!"
//     });

//     response.cookies.set("token","abc123",{
//     })

//     return response
// }              

// import { NextResponse } from "next/server";

// export async function GET(){

//     const res = NextResponse.json({
//         message: "Logged in (GET)",
//     })

//     //SET COOKIE
//     res.cookies.set("token","abc123",{
//         httpOnly: true,
//         path: "/"
//     });

//     return res
// }

// export async function POST(){

//     const res = NextResponse.json({
//         message: "Logged in (POST)",
//     })

//     //SET COOKIE
//     res.cookies.set("token","abc123",{
//         httpOnly: true,
//         path: "/"
//     });

//     return res
// }

