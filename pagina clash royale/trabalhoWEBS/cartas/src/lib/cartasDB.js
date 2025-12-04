import clientPromise from "./connectDB";
import { ObjectId } from "mongodb";

export async function getCartas() {
  const client = await clientPromise;
  const db = client.db("cartasDB");
  return await db.collection("cartas").find({}).toArray();
}

export async function createCarta(carta) {
  const client = await clientPromise;
  const db = client.db("cartasDB");

  const result = await db.collection("cartas").insertOne({
    nome: carta.nome,
    tipo: carta.tipo,
    ataque: carta.ataque,
    defesa: carta.defesa,
    imagem64: carta.imagem64,
  });

  return { ...carta, _id: result.insertedId };
}

export async function deleteCarta(id) {
  const client = await clientPromise;
  const db = client.db("cartasDB");

  return await db.collection("cartas").deleteOne({
    _id: new ObjectId(id),
  });
}
