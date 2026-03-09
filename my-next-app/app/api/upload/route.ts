import { writeFile } from "fs/promises";
import path from "path";

export async function POST(req: Request){
    const formData = await req.formData();
    const file = formData.get("file") as File

    if(!file) {
        return Response.json({ message : "No file received"})
    }

    //Convert file to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    //Save paths
    const uploadDir = path.join(process.cwd(),"public/uploads")
    const filepath = path.join(uploadDir,file.name);

    //Save file
    await writeFile(filepath,buffer);

    return Response.json({
        message: "File saved successfully!",
        fileName: file.name
    })
}