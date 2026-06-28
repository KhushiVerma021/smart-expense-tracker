const express= require('express');
const router= express.Router();
const protect= require('../middleware/auth.middleware');


const {
    registerUser,
    loginUser
}= require('../controllers/auth.controller');

router.post('/register',registerUser);
router.post('/login',loginUser);
router.get('/me',protect, (req,res)=>{
    res.json({
        message:"Authentication Successful",
        user: req.user,
        });
});

module.exports= router;
