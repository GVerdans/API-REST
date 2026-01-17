"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _AlunoModel = require('../models/AlunoModel'); var _AlunoModel2 = _interopRequireDefault(_AlunoModel);
var _PhotoModel = require('../models/PhotoModel'); var _PhotoModel2 = _interopRequireDefault(_PhotoModel);

class AlunoController {
  async index (req, res) {
    const alunos = await _AlunoModel2.default.findAll({
      attributes: ['id', 'nome', 'sobrenome', 'email', 'idade', 'peso', 'altura'],
      order: [['id', 'DESC'], [_PhotoModel2.default, 'id', 'DESC']],
      include: {
        model: _PhotoModel2.default,
        attributes: ['url', 'filename']
      }
    });
    res.json(alunos);
  }

  async store (req, res){
    try {
      const aluno = await _AlunoModel2.default.create(req.body);
      return res.json({
        Success: [`Aluno "${aluno.nome}" Criado`]
      }
      );

    } catch (e) {
      return res.status(400).json({
        errors: e.errors.map(err => err.message)
      });

    }
  }

  async show (req, res){
    try {
      const { id } = req.params;

      if (!id) {
        return res.status(400).json({
          errors: ['Missing ID']
        });
      }

      const aluno = await _AlunoModel2.default.findByPk(id, {
        attributes: ['id', 'nome', 'sobrenome', 'email', 'idade', 'peso', 'altura'],
        order: [['id', 'DESC'], [_PhotoModel2.default, 'id', 'DESC']],
        include: {
          model: _PhotoModel2.default,
          attributes: ['url' ,'filename']
        }
      });

      if (!aluno){
        return res.status(400).json({
          errors: ['Aluno not found !']
        });
      }

      return res.json(aluno);

    } catch (e) {
      return res.status(400).json({
        errors: e.errors.map(err => err.message)
      });
    }

  }

  async delete (req, res){
    try {
      const { id } = req.params;

      if (!id) {
        return res.status(400).json({
          errors: ['Missing ID']
        });
      }

      const aluno = await _AlunoModel2.default.findByPk(id);

      if (!aluno){
        return res.status(400).json({
          errors: ['Aluno not defined !']
        });
      }

      await aluno.destroy();
      return res.json({
        apagado: true
      });

    } catch (e) {
      return res.status(400).json({
        errors: e.errors.map(err => err.message)
      });
    }
  }

  async update (req, res){
    try {
      const { id } = req.params;

      if (!id) {
        return res.status(400).json({
          errors: ['Missing ID']
        });
      }

      const aluno = await _AlunoModel2.default.findByPk(id);

      if (!aluno){
        return res.status(400).json({
          errors: ['Aluno not defined !']
        });
      }

      const newAluno = await aluno.update(req.body);

      return res.json(newAluno);

    } catch (e) {
      return res.status(400).json({
        errors: e.errors.map(err => err.message)
      });
    }
  }
}

exports. default = new AlunoController();
