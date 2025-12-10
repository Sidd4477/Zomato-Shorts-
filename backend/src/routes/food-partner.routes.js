const express= require('express');
const foodPartnerController=require('../controller/food-partner.controller');
const authMiddleware=require('../middleware/auth.middleware');

const router=express.Router();
router.get("/:id",
    authMiddleware.authuserMiddleware,
    foodPartnerController.getFoodPartnerById    

)
module.exports=router;