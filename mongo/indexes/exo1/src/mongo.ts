import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL!);

await client.connect();

const products = client.db("marketplace").collection("products")

await products.createIndex({
    "categories.id": 1,
});

const result = await products.find().toArray();

console.log(result);

await client.close()