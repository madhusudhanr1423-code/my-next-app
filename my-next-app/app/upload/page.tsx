"use client"
import { useState } from "react"

export default function UploadPage(){
    const[file,setFile] = useState<File | null>(null);

    const handleUpload = async () => {
        if(!file) return alert("Select a file first");

        const formData = new FormData();
        formData.append("file",file)

        const res = await fetch("/api/upload",{
            method: "POST",
            body: formData
        });

        const data = await res.json();
        alert(data.message)
    };

    return(
        <div style={{padding:20}}>
            <h1>Upload File</h1>

            <input type="file" onChange={(e)=> setFile(e.target.files?.[0]|| null)}/>

            <br/> <br/>

            <button onClick={handleUpload}>Upload</button>
        </div>
    )
}