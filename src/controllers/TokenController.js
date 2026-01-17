import User from '../models/UserModel';
import jwt from 'jsonwebtoken';
import 'dotenv';

class TokenController {
  async store (req, res){

    const { email = '', password = '' } = req.body;

    if (!email || !password){
      return res.status(401).json({
        errors: ['Invalid Credentials !']
      });
    }

    const user = await User.findOne({ where: { email } });

    if (!user){
      return res.status(401).json({
        errors: ['Invalid User !!']
      });
    }

    if (!(await user.passwordIsValid(password))){
      return res.status(401).json({
        errors: ['Invalid Password !']
      });
    }

    const { id } = user;
    const token = jwt.sign({ id, email },
      process.env.TOKEN_SECRET,
      { expiresIn: process.env.TOKEN_EXPIRATION });
    return res.json({ token });
  }
}

export default new TokenController();
