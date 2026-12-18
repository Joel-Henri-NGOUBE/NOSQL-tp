import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL!);

await client.connect();

const products = client.db("marketplace").collection("products")

await products.updateOne(
    { _id: "product-1" },
    // { "name": "Laptop Pro 14" },
    {
        $set: {
            "stock.quantity": 8,
        },
    },
);

const result = await products.find().toArray()

console.log(result);

await client.close()