import jwt from 'jsonwebtoken'

const adminAuth = async (req, res, next) => {
    try{    
        const headerToken = req.headers.authorization || req.headers.token;
        if(!headerToken){
            return res.status(401).json({success:false, message: "Unauthorized user" })
        }

        const token = headerToken.startsWith('Bearer ')
          ? headerToken.split(' ')[1]
          : headerToken;

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if(decoded?.key !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD){
            return res.status(401).json({success:false, message:"User is not authorized"})
        }
        next();
    }catch(error){
        return res.status(401).json({success:false, message:error.message || "Unauthorized"})
    }
}

export default adminAuth