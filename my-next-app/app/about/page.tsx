// export default function About(){
//     return <h1>This is About Page</h1>
// }

export default async function sendData() {
    const res = await fetch ("http://localhost:3000/api/hello",
        {
            method:"",
            body: JSON.stringify({name:"Madhu"})
        }
    )

    const data = await res.json();
    console.log(data)
}

