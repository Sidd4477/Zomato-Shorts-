const express = require('express');
const foodController = require('../controller/food.controller');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const multer=require('multer');
const upload=multer({
    storage:multer.memoryStorage(),
});

// Food API routes
/*Post/api/food*/
router.post('/', authMiddleware.authenticateFoodPartner,upload.single("video") ,
foodController.createFood);
/* Get /api/food/[Protected]*/
router.get('/',
    authMiddleware.authuserMiddleware,
    foodController.getFoodItems);

router.post('/like',
    authMiddleware.authuserMiddleware,
    foodController.likeFood);


// router.post('/save',
//     authMiddleware.authuserMiddleware,
//     foodController.saveFood 
// )
    
module.exports = router;
