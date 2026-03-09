export default async function BlogPost( {params}:{params: Promise<{ slug:string}>;} ) {
   const { slug } = await params;
   return <h1>Blog: {slug}</h1>

}

// "use client"
// import { useParams } from "next/navigation"
// export default function Blog(){
//    const params = useParams()
//    return(
//       <h1>{params.slug}</h1>
//    )

// }