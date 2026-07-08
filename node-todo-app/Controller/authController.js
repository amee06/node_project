const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../Model/userModel");
const catchAsync = require("../utils/catchAsync");

exports.register = async (req, res) => {
    
    const {name, email, password, role} = req.body;

    if(!name || !email || !password){
        return res.json({
            message : "Name , email and password are required"
        });
    }

    const hashedPassword = await bcrypt.hash(password,10);
    
    const user = {
        name ,
        email ,
        password : hashedPassword ,
        role : role || "user"
    };

    //create user in database
    User.createUser(name, email, hashedPassword , (err) => {
        if (err) return res.status(500).json({
            message : err.message
        });

        res.json({
            message : "User registered successfully"
        });
    });
};

exports.login = (req, res, next) => {
    const {email, password} = req.body;

    // 1. Find user
    User.findByEmail(email, async (err, result) => {
        if(err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        // 2. Check user exists
        if(!result || result.length === 0){
            return res.status(401).json({
                success : false ,
                message : "User not found"
            });
        }

        const userr = result[0];

        // 3. Compare password
        try {
            const isMatch = await bcrypt.compare(password, userr.password);
            if(!isMatch) {
                return res.status(401).json({
                    success: false,
                    message: "Invalid password"
                });
            }
            console.log(isMatch);
            // 4. Create token
            const token = jwt.sign(
                { id: userr.id, role: userr.role },
                process.env.JWT_SECRET,
                { expiresIn: "1h" }
            );

            // 5. Send response
            res.status(200).json({
                success: true,
                token ,
                message : "login successfully"
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Error comparing password"
            });
        }
    });
};