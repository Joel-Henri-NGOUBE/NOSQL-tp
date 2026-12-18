import { GlideClient } from "@valkey/valkey-glide";

const valkey = await GlideClient.createClient({
  addresses: [{
    host: process.env.VALKEY_HOST!,
    port: 6379,
  }],
});

// Le nombre de vues d'un produit
await valkey.set("product:1:views", "5")

// Le champ d'une session utilisateur
await valkey.hset("user:1", {
  "cartcount": 1
})

// Les 20 derniers produits consultés
await valkey.rpush("queue:last:viewed:products", [
  "macbook-pro-14",
  "logitech-mx-master-3s",
  "ecran-dell-ultrasharp-27",
  "clavier-keychron-k8",
  "iphone-17-pro",
  "sony-wh-1000xm6",
  "samsung-t7-ssd-2tb",
  "webcam-logitech-brio",
  "ipad-air",
  "support-ecran-ergotron-lx",
  "dell-xps-15",
  "jbl-flip-7",
  "razer-deathadder-v3",
  "lg-ultragear-32",
  "samsung-galaxy-s25",
  "corsair-vengeance-32gb",
  "steelseries-arctis-nova-7",
  "chaise-ergonomique-sihoo",
  "anker-powercore-20k",
  "asus-rog-zephyrus-g16"
])

// Vérifier si un utilisateur est connecté
await valkey.sadd("logged:users", ["user:1", "user:2"])

console.log(valkey.ismember("logged:users", "user:1"))

// Classer les produits les plus consultés
await valkey.zadd("leaderboard:products", [
  { member: "macbook-pro-14", score: 50 },
  { member: "sony-wh-1000xm6", score: 123 },
  { member: "anker-powercore-20k", score: 10 },
]);

// Mettre en cache une fiche produit complète
await valkey.set("product:1:details", JSON.stringify({
  "productId": "product-1",
  "name": "MacBook Pro 14",
  "slug": "macbook-pro-14",
  "brand": "Apple",
  "category": "computers",
  "description": "Ordinateur portable performant avec écran Liquid Retina XDR de 14 pouces, idéal pour le développement, la création et les tâches professionnelles.",
  "price": 1999.99,
  "currency": "EUR",
  "stock": 15,
  "specifications": {
    "screen": "14 pouces Liquid Retina XDR",
    "processor": "Apple M4 Pro",
    "memory": "24 Go",
    "storage": "512 Go SSD",
    "color": "Space Black"
  },
  "rating": 4.8,
  "reviewsCount": 245,
  "createdAt": "2026-12-01T10:00:00.000Z",
  "updatedAt": "2026-12-15T14:30:00.000Z"
}))

console.log(
  "\n Le nombre de vues d'un produit \n",
  await valkey.get("product:1:views"),

  "\n\n Le champ d'une session utilisateur \n",
  await valkey.hgetall("user:1"),

  "\n\n Les 20 derniers produits consultés \n",
  await valkey.lrange("queue:last:viewed:products", 0, -1),

  "\n\n Vérifier si un utilisateur est connecté \n",
  await valkey.smembers("logged:users"),
  "\nuser:1 est connecté :",
  await valkey.ismember("logged:users", "user:1"),

  "\n\n Classer les produits les plus consultés \n",
  await valkey.zrange("leaderboard:products", 0, -1, { withScores: true }),

  "\n\n Mettre en cache une fiche produit complète \n",
  JSON.parse(await valkey.get("product:1:details"))
)