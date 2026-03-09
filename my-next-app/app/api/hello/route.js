// export async function GET(){
//     return Response.json({message: "Hello Bangaram"})
// }

// export async function POST(request){
//     const body = await request.json();
//     return Response.json({
//         received: body
//     })
// }

//GET METHOD
// export async function GET(){
//     const users = [
//         {id:1,name:"Madhu"},
//         {id:2,name:"Harsha"}
//     ];

//     return Response.json(users)
// }

// export default async function POST(request){
//     const body = await request.json();
//      return Response.json({
//         message: "User received",
//         user: body
//      },{ status: 201})
// }

// export default async function GET(){
//     return Response.json({
//         message: "User fetched successfully",
//     },{status: 200})
// }


// export default async function POST(request){
//     const body = await request.json()

//     if(!body.name) {
//         return Response.json(
//             {error: "Name is required"},
//             {status:400}
//         )
//     }

//     return Response.json({ message: "Success"})
// }

// export default async function GET(){
//     const user = null;

//     if(!user){
//         return Response.json(
//             {error: "User not found"},
//             {status: 404}
//         )
//     }
// }

// export default async function GET(){
//     try{
//         throw new Error("DB crashed")
//     } catch (err){
//         return Response.json(
//             { error: "Internal server error"},{status:500}
//         )
//     }
// }

// export function GET(){
//     return Response.json({
//         message: "Hello from API"
//     });
// }

// export async function POST(request){
//     const body = await request.json()
//     return Response.json({
//         message: `Welcome ${body.name},
//         email saved: ${body.email}`
//     });
// }

// export async function GET(){
//     return Response.json(
//         {
//             name: process.env.MY_NAME,
//             secret : process.env.SECRET_KEY
//         }
//     )
// }

export default function GET(request,{params}){
    const id = params.id

    return Response.json({
        message: `User ID is {id}`
    })
}