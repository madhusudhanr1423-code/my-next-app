export default function GET(req,{params}){
    return Response.json(
        {
            post: `Fetching post: ${params.slug}`
        }
    )
}