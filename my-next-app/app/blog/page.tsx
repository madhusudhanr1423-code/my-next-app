import Link from "next/link";

export default function Blog(){
    const posts = [
        {slug: "first-post",title: "My first page"},
        {slug: "next.js-guide",title: "next-js Guide"},
        {slug: "freelancing-tips",title: "Freelancing Tips"}
    ]

    return (
        <>
        <h1>Blog List</h1>
        {posts.map((post)=>(
            <div key= {post.slug}>
                <h3>{post.title}</h3>

            <Link href={`/blog/${post.slug}`}>Read More</Link>
            <hr/>
            </div>
        ))}
        </>
    )
}