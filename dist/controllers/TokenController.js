"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _UserModel = require('../models/UserModel'); var _UserModel2 = _interopRequireDefault(_UserModel);
var _jsonwebtoken = require('jsonwebtoken'); var _jsonwebtoken2 = _interopRequireDefault(_jsonwebtoken);
require('dotenv');

class TokenController {
  async store (req, res){

    const { email = '', password = '' } = req.body;

    if (!email || !password){
      return res.status(401).json({
        errors: ['Invalid Credentials !']
      });
    }

    const user = await _UserModel2.default.findOne({ where: { email } });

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
    const token = _jsonwebtoken2.default.sign({ id, email },
      process.env.TOKEN_SECRET,
      { expiresIn: process.env.TOKEN_EXPIRATION });
    return res.json({ token });
  }
}

exports. default = new TokenController();
