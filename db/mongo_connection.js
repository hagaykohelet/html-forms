import { MongoClient } from "mongodb";
import { DefaultSerializer } from "node:v8";


export default async function mongoConnect({uri, dbname}){
    const client = new MongoClient(uri);
    await client.connect()
    const db = client.db(dbname)
    console.log("connected ", db.databaseName);
    return db
}