const express=require('express');
const router=express.Router();
const playerController=require('../controllers/playerController')



router.post('/',playerController.addPlayer);
router.get('/',playerController.getPlayer)
router.get('/:name',playerController.getPlayerByName)
router.put('/:id',playerController.updatePlayer);
router.delete('/:id',playerController.deletePlayer);

module.exports=router