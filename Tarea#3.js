//Ejemplo de una base de datos no relacional utilizando MongoDB(Driver oficial de MongoDB para Node.js)
const { MongoClient } = require("mongodb");

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function conectar() {
  await client.connect();
  const db = client.db("pruebaDB");
  const coleccion = db.collection("usuarios");

  await coleccion.insertOne({ nombre: "Kevin", edad: 25 });
  const usuarios = await coleccion.find().toArray();

  console.log(usuarios);
  await client.close();
}

conectar();
//MongoDB con moongoose(ODM para MongoDB en Node.js)
const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/pruebaDB");

const UsuarioSchema = new mongoose.Schema({
  nombre: String,
  edad: Number
});

const Usuario = mongoose.model("Usuario", UsuarioSchema);

async function ejecutar() {
  const user = new Usuario({ nombre: "Ana", edad: 30 });
  await user.save();

  const usuarios = await Usuario.find();
  console.log(usuarios);
}

ejecutar();
//Ejemplo Redis(Almacén de datos en memoria, clave-valor)
const Redis = require("ioredis");
const redis = new Redis();

async function ejemplo() {
  await redis.set("usuario", "Carlos");
  const valor = await redis.get("usuario");
  console.log(valor);
}

ejemplo();
//Ejemplo Cassandra(Base de datos distribuida, orientada a columnas)
const cassandra = require("cassandra-driver");

const cliente = new cassandra.Client({
  contactPoints: ["localhost"],
  localDataCenter: "datacenter1",
  keyspace: "prueba"
});

async function ejecutar() {
  const query = "SELECT * FROM usuarios";
  const result = await cliente.execute(query);
  console.log(result.rows);
}

ejecutar();
//Ejemplo de CouchDB(Base de datos orientada a documentos, replicación fácil)
const nano = require("nano")("http://localhost:5984");
const db = nano.db.use("usuarios");

async function ejemplo() {
  await db.insert({ nombre: "Daniel", edad: 40 });
  const docs = await db.list({ include_docs: true });
  console.log(docs.rows);
}

ejemplo();
//Ejemplo de Firebase Realtime Database(Base de datos en tiempo real, orientada a documentos)
const admin = require("firebase-admin");

admin.initializeApp({
  credential: admin.credential.applicationDefault()
});

const d = admin.firestore();

async function ejemplo() {
  await d.collection("usuarios").add({ nombre: "Pedro", edad: 22 });
  const snapshot = await d.collection("usuarios").get();

  snapshot.forEach(doc => {
    console.log(doc.id, doc.data());
  });
}

ejemplo();