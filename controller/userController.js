
const db = require('../utils/db-connection');

exports.addUser= async (req,res)=>{

    const {name,email}=req.body;

    try{

        await db.execute('INSERT INTO Users (name,email) VALUES (?,?)', [name,email]);
         res.status(201).json({message: 'User added successfully!'});
    }
     catch(err){
         res.status(500).json({error:err.message});
     }
}

exports.getUsers=async (req,res)=>{

    try{
        const [rows] = await db.execute('SELECT * FROM Users');
        res.status(201).json(rows);
    }
    catch(err){
         res.status(500).json({error:err.message});
    }
}