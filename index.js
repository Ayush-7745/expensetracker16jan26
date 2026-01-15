const express = require("express");
const cors = require("cors");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();
app.use(cors());
app.use(express.json());

const url = "mongodb+srv://thakurayushmadhukar139_db_user:zjNveQwx9yZXlgrs@cluster0.amluodb.mongodb.net/?appName=Cluster0";
const dbName = "expense_tracker_db";

// POST: Add a new expense
app.post("/add_expense", (req, res) => {
    const con = new MongoClient(url);
    const db = con.db(dbName);
    const coll = db.collection("expenses");
    const doc = { 
        "item": req.body.item, 
        "amount": req.body.amount, 
        "category": req.body.category 
    };
    
    coll.insertOne(doc)
        .then(response => {
            res.send(response);
        })
        .catch(error => {
            res.status(500).send(error);
        });
});

// GET: Retrieve all expenses
app.get("/get_expenses", (req, res) => {
    const con = new MongoClient(url);
    const db = con.db(dbName);
    const coll = db.collection("expenses");
    
    coll.find().toArray()
        .then(response => {
            res.send(response);
        })
        .catch(error => {
            res.status(500).send(error);
        });
});

// DELETE: Remove an expense by its ID
app.delete("/del_expense", (req, res) => {
    const con = new MongoClient(url);
    const db = con.db(dbName);
    const coll = db.collection("expenses");
    const doc = { "_id": new ObjectId(req.body._id) };
    
    coll.deleteOne(doc)
        .then(response => {
            res.send(response);
        })
        .catch(error => {
            res.status(500).send(error);
        });
});

app.listen(9000, () => { 
    console.log("Expense Tracker Server ready @ 9000"); 
});