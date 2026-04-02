const {DataTypes}=require('sequelize')
const sequelize=require('../utils/databaseConnect')

const Players=sequelize.define('players',{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,
        allowNull:false
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false,
        unique:true
     
    },
    dateOfBirth:{
         type:DataTypes.STRING,
        allowNull:false
     
    },
    photoURL:{
         type:DataTypes.STRING,
        allowNull:false
    },
     birthPlace:{
         type:DataTypes.STRING,
        allowNull:false
    },
     career:{
         type:DataTypes.TEXT,
        allowNull:false
    },
     noOfMatches:{
         type:DataTypes.INTEGER,
        allowNull:false
    },
     totalRuns:{
         type:DataTypes.INTEGER,
        allowNull:false
    },
     fifties:{
         type:DataTypes.INTEGER,
        allowNull:false
    },
     centuries:{
         type:DataTypes.INTEGER,
        allowNull:false
    },
     wickets:{
         type:DataTypes.INTEGER,
        allowNull:false
    },
     average:{
         type:DataTypes.TEXT,
        allowNull:false
    }
   
})
module.exports=Players;
