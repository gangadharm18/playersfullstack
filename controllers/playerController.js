const { Op } = require("sequelize");
const Players=require('../models/playerModel')

//adding
const addPlayer=async(req,res)=>{
    try {
        const {name,dateOfBirth,photoURL,birthPlace,career,noOfMatches,totalRuns,fifties,centuries,wickets,average}=req.body;
        const player=await Players.create({
            name,dateOfBirth,photoURL,birthPlace,career,noOfMatches,totalRuns,fifties,centuries,wickets,average
        })
        res.status(201).json(player)
    } catch (error) {
        res.status(500).json(error.message)
    }
}

//get
const getPlayer=async(req,res)=>{
    try {
        const allPlayers=await Players.findAll()
        if(allPlayers.length===0){
            res.status(404).send(`No players found`)
             return;
        }
        res.status(200).json(allPlayers)
    } catch (error) {
        res.status(500).json(error.message)
    }
}

//getby name
const getPlayerByName=async(req,res)=>{
    try {
        const name=req.params.name;
        console.log(name)
        const player=await Players.findAll({
            where:{
               name:name
               
            }
        })
        if(player.length===0){
            res.status(404).send(`No players found`)
             return;
        }
        res.status(200).json(player)
    } catch (error) {
        res.status(500).json(error.message)
    }
}

//update
const updatePlayer=async(req,res)=>{
    try {
        const id=req.params.id;
         const {name,dateOfBirth,photoURL,birthPlace,career,noOfMatches,totalRuns,fifties,centuries,wickets,average}=req.body;
        const player=await Players.findByPk(id)
        if(!player){
            res.status(404).send("player  not found")
           return;
        }
        if(name)player.name=name;
        if(dateOfBirth)player.dateOfBirth=dateOfBirth
        if(photoURL)player.photoURL=photoURL;
        if(birthPlace)player.birthPlace=birthPlace;
        if(career)player.career=career;
        if(noOfMatches)player.noOfMatches=noOfMatches;
        if(totalRuns)player.totalRuns=totalRuns;
        if(fifties)player.fifties=fifties;
        if(centuries)player.centuries=centuries;
        if(wickets)player.wickets=wickets;
        if(average)player.average=average;


        await player.save();
        res.status(200).send(`expense ${player.name} updated`)
    } catch (error) {
         res.status(500).json(error.message)
    }
}

//delete
const deletePlayer=async(req,res)=>{
    try {
        const id=req.params.id;
        const player=Players.destroy({
            where:{
                id:id
            }
        })
        if(!player){
            res.status(404).send("player  not found")
           return;
        }
        res.status(200).json(`palyer deleted`)
    } catch (error) {
         res.status(500).json(error.message)
    }
}


module.exports={
    addPlayer,
    updatePlayer,
    deletePlayer,
    getPlayer,
    getPlayerByName
}