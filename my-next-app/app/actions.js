// "use server"

// export async function createPost(formData){
//     const title = formData.get("name")

//     console.log("Server Received:",title);
// }

"use server"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

export async function login(formData){
    const username = formData.get("username");
    const password = formData.get("password");

    //Fake check
    if(username === "admin" && password === "7842431423"){
        const cookieStore = await cookies()
        cookieStore.set("user",String(username),{
            httpOnly: true,
            secure: true,
            sameSite : "strict",
            path: "/"
        })
        redirect("/dashboard")
    }

    redirect("/login")
}

export async function logout() {
    "use server";

    const cookieStore = await cookies();
    cookieStore.delete("user")

    redirect("/login")
}