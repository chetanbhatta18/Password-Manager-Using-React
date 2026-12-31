const express = require('express');
const app = express();
require('dotenv').config();
const bodyparser=require("body-parser")
const { MongoClient } = require('mongodb');
const cors=require("cors")
// or as an es module:
// import { MongoClient } from 'mongodb'

// Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'Passop';

const port = 3000;
app.use(bodyparser.json())
app.use(cors())
client.connect();

// to get all the passwords from mongodb using get
app.get('/', async(req, res) => {
  const db = client.db(dbName);
  const collection = db.collection('Passwords');
  const findResult = await collection.find({}).toArray();
  res.json(findResult)
});

// to save new passwords to mongodb using post
app.post('/', async(req, res) => {
  const passwords=req.body;
  const db = client.db(dbName);
  const collection = db.collection('Passwords');
  const result=await collection.insertOne(passwords)
  res.json({success:true,result:result})
  // res.json(findResult)
});

// to delete password from mongodb using delete
app.delete('/', async(req, res) => {
  const passwords=req.body;
  const db = client.db(dbName);
  const collection = db.collection('Passwords');
  const result=await collection.deleteOne(passwords)
  res.json({success:true,result:result})
  // res.json(findResult)
});

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`);
}); 
