import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET(){
    try{
    const cookieStore = await cookies();
    const token = cookieStore.get("token");

    if(!token){
        return NextResponse.json(
            { message: "Not logged in"},
            { status: 401}
        );
    }

    return NextResponse.json(
        {
            message: "User logged in",
            token: token.value,
        }
    )
    } catch(error) {
        return NextResponse.json(
            {message: "Server error",error: error.message},
            {status: 500}
        )
    }
}