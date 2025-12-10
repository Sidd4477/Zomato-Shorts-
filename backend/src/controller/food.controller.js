// const { use } = require('react');
const foodModel = require('../models/food.model');
const storageService = require('../services/storage.service');
const likeModel=require('../models/likes.model');
const { v4: uuid } = require('uuid');

async function createFood(req, res) {
    try {
        console.log(req.foodPartner);
        console.log(req.body);
        console.log(req.file);

        const fileUploadResult = await storageService.uploadFile(
            req.file.buffer,
            uuid()
        );

        const foodItem = await foodModel.create({
            name: req.body.name,
            video: fileUploadResult.url,
            description: req.body.description,
            foodPartner: req.foodPartner._id,   // <-- FIXED
        });

        return res.status(201).json({ message: "Food item created successfully", foodItem });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Something went wrong", error });
    }
}
async function getFoodItems(req, res) {
    const foodItems = await foodModel.find({})
    return res.status(200).json({  message:"Food Item Fetched Successflly",foodItems });
}
async function likeFood(req,res){
    const {foodId}=req.body;
    const user=req.user;

    const isAlreadyLiked=await likeModel.findOne({user:user._id,food:foodId});
    if(AlreadyLiked){
        await likeModel.deleteOne({user:user._id,food:foodId});
        await foodModel.findByIdAndUpdate(foodId,{$inc:{likesCount:-1}});
        return res.status(200).json({message:"Food Item Unliked Successfully"});
    }
    const like=await likeModel.create({
        user:user._id,
        food:foodId,
    });
    await foodModel.findByIdAndUpdate(foodId,{$inc:{likesCount:1}});
    return res.status(201).json({message:"Food Item Liked Successfully",like});
}


module.exports = { createFood, getFoodItems,likeFood };
