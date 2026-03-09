// import { logout } from "../actions" 

// export default function Dashboard() {
//    return(
//     <>
//     <h1>Welcome to Dashboard</h1>
//     <form action={logout}>
//         <button type="submit">Logout</button>
//     </form>
//     </>
//    )
// }

import { cookies } from "next/headers";
import { logout } from "../actions"

export default async function Dashboard(){
    const cookieStore =await cookies()
    const user= cookieStore.get("user")

    return(
        <>
        <h1>Welcome {user?.value}</h1>
        <form action={logout}>
            <button type="submit">Logout</button>
        </form>
        </>
    )
}