"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }/* eslint-disable no-unused-vars */
var _UserModel = require('../models/UserModel'); var _UserModel2 = _interopRequireDefault(_UserModel);

class UserController {
  async store (req, res) {
    try {
      const novoUser = await _UserModel2.default.create(req.body);
      const { id, nome, email } = novoUser;
      return res.json({ id, nome, email });
    } catch (e) {
      console.log(e);
      return res.status(400).json({
        errors: e.errors.map(err => err.message)
      });
    }
  }

  // Index
  async index (req, res) {
    try {
      const users = await _UserModel2.default.findAll({ attributes: ['id', 'nome', 'email'] });
      return res.json(users);

    } catch (e){
      return res.json(null);
    }
  }

  // Show

  async show (req, res) {
    try {
      const user = await _UserModel2.default.findByPk(req.params.id);

      const { id, nome, email } = user;
      return res.json({ id, nome, email });

    } catch (e){
      return res.json(null);
    }
  }

  // Update

  async update (req, res) {

    try {
      const user = await _UserModel2.default.findByPk(req.userId);

      if (!user){
        return res.status(400).json({
          errors: ['User Not Found !']
        });
      }

      const newData = await user.update(req.body);

      return res.json({
        id: newData.id,
        nome: newData.nome,
        email: newData.email
      });

    } catch (e){
      return res.status(400).json({
        errors: e.errors.map((err) => err.message)
      });
    }
  }

  // Delete

  async delete (req, res) {

    try {
      const user = await _UserModel2.default.findByPk(req.userId);

      if (!user){
        return res.status(400).json({
          errors: ['User Not Found !']
        });
      }

      await user.destroy(user);

      return res.json(null);

    } catch (e){
      return res.status(400).json({
        errors: e.errors.map((err) => err.message)
      });
    }
  }
}

exports. default = new UserController();
