export const dynamic = "force-static"

export default async function SSGDemo(){
    const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    const data = await res.json();

    return(
        <>
        <h1>SSG Demo Page</h1>
        <p>{data.title}</p>
        </>
    )
}