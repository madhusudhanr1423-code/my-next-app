// export default function GET(req,{params}){
//     return Response.json(
//         {
//             post: `Fetching post: ${params.slug}`
//         }
//     )
// }

// import clientPromise from "../../../lib/mongodb";

// export async function POST(req) {
//   const body = await req.json();
//   const client = await clientPromise;
//   const db = client.db("nextjs_demo"); // database name
//   const collection = db.collection("posts");

//   const result = await collection.insertOne(body);

//   return Response.json({
//     message: "Post saved successfully!",
//     insertedId: result.insertedId,
//   });
// }

import clientPromise from "../../../lib/mongodb";

export async function GET(){
  const client = await clientPromise;
  const db = client.db("nextjs_demo")
  const collection = db.collection("posts");

  const posts = await collection.find({}).toArray();

  return Response.json(posts)
}