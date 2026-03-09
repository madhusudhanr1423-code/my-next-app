// import Link from "next/link";
// export default function Home(){
//   return(
//     <>
//     <h1>HELLO MADHU</h1>
//     </>
//   )
// }

// import Counter from "./components/Counter"
// export default function Home(){
//   return(
//     <>
//     <h1>Home Page</h1>
//     <Counter/>
//     </>
//   )
// }

// "use client"
// import { useRouter } from "next/navigation"

// export default function GoToAbout(){
//     const router = useRouter()

//     return(
//       <>
//         <button onClick={() => router.push("/about")}>Go to About</button>
//         <button onClick={() => router.replace("/contact")}>Go to About</button>
//         <button onClick={() => router.push("/blog")}>Go to Blog</button>
//         <button onClick={() => router.push("/contact")}>Go to Contact</button>
//         <button onClick={() => router.push("/form")}>Registration Form</button>
//           </>
//     )
// }

"use client";

export default function Home(){
  return(
    <>
    <h1>{process.env.NEXT_PUBLIC_SITE}</h1>
    </>
  )
}

// import { createPost } from "./actions"

// export default function Page() {
//     return(
//         <>
//         <form action = {createPost}>
//              <input name="name"/>
//              <button type="submit">Add</button>
//         </form>
//         </>
//     )
// }