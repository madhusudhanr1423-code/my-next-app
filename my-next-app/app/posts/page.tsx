// export default async function Posts(){
//     const res = await
//     fetch("https://jsonplaceholder.typicode.com/posts",{cache: "no-store"})
//     const posts = await res.json()

//     return (
//         <div>
//             <h1>Posts</h1>
//             {posts.slice(0,5).map((post: any)=>(
//                 <p key={post.id}>{post.title}</p>
//             ))}
//         </div>
//     )
// }

async function getPosts(){
    const res = await fetch("http://localhost:3000/api/posts",{
        cache: "no-store",//SSR
})

return res.json();
}

export default async function POstsPage(){
    const posts = await getPosts();

    return(
        <div style={{ padding: 20}}>
            <h1>All Posts</h1>

            {posts.length === 0 && <p>No posts found</p>}

            {posts.map((post: any)=> (
                <div key={post._id} style={{ marginBottom: 10}}>
                    <strong>{post.title}</strong>
                    </div>
            ))}
        </div>
    )
}