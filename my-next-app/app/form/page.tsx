// "use client"

// import { useState } from "react"
// export default function FormPage(){
//     const[name, setName] = useState("");
//     const[response, setResponse] = useState("")

//     const handleSubmit = async(e:React.MouseEvent<HTMLButtonElement>)=>{
//         e.preventDefault()
//         const res = await fetch("/api/hello",{
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json"
//             },
//             body : JSON.stringify({name})
//         })

//         const data = await res.json();
//         setResponse(data.message)
//     }

//     return(
//         <>
//         <h1>Simple Form</h1>
//         <input type="text" placeholder="Enter your name" value={name} onChange={(e)=>setName(e.target.value)}></input>
//         <button onClick={handleSubmit}>Submit</button>

//         <p>{response}</p>
//         </>
//     )
// }

"use client"
 import { useState } from "react"

 export default function FormPage(){
    const[form,setForm] = useState({
        name:"",
        email:""
    });
    const[message,setMessage] = useState("")
    const[loading,setLoading] = useState(false)

    const handleChange = (e:React.ChangeEvent<HTMLInputElement>) =>{
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async(e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault()

        //Validation
        if(!form.name || !form.email){
            setMessage("All fields required");
            return;
        }

        try{
            setLoading(true);
            setMessage("");

            const res = await fetch("/api/login",{
                method: "POST",
                headers:{
                    "Content-Type": "application/json"
                },
                body:JSON.stringify(form)
            });

            const data = await res.json();
            setMessage(data.message);
        } catch(err){
            setMessage("Something went wrong");
        } finally {
            setLoading(false)
        }
    };

    return(
        <>
        <h1>Contact Form</h1>

        <form onSubmit={handleSubmit}>
            <input name="name" placeholder="Name" value={form.name} onChange={handleChange}></input><br/><br/>
            <input name="email" placeholder="Email" value={form.email} onChange={handleChange}></input><br/><br/>
            <button type="submit" disabled={loading}>{loading ? "Sending...": "Submit"}</button>
            <p>{message}</p>
        </form>
        </>
    )
 }