import { MongoClient } from "mongodb"

const uri = process.env.MONGO_URI || "";
const options = {}

if(!uri) {
    throw new Error("Please add MONGO_URI in .env.local");
}
let client;
let clientPromise:Promise<MongoClient>

declare global{
    var _mongoClientPromise: Promise<MongoClient>| undefined;
}
if (process.env.NODE_ENV === "development"){
    //In dev, use global to prevent multiple connections
    if(!global._mongoClientPromise) {
        client = new MongoClient(uri,options);
        (global._mongoClientPromise)= client.connect();
    }
    clientPromise = (global as any)._mongoClientPromise;
} else {
    //In prod, create new client
    client = new MongoClient(uri,options);
    clientPromise = client.connect()
}

export default clientPromise;


