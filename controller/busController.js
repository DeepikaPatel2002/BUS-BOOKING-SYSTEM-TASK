
const db = require('../utils/db-connection');

//for adding bus
exports.addBus= async (req,res)=>{

    const {bus_name,availabe_seats} = req.body;

    try{
          await db.execute('INSERT INTO Buses(bus_name,available_seats) VALUES (?,?)',[bus_name,available_seats]);
         res.status(201).json({message:'Bus added successfully! '});
    }
     catch(err){

         res.status(500).json({error:err.message});
     }
};

//for getting available buses
 exports.getAvailableBuses=async (req,res)=>{

      const minSeats = req.params.seats;

      try{

          const[rows] = await db.execute('SELECT * FROM Buses WHERE available_seats > ?',[minSeats]);
           res.status(200).json(rows);
      }
      catch(err){

          res.status(500).json({error:err.message});
      }
 }

