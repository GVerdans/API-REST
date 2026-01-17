"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _express = require('express');
var _UserController = require('../controllers/UserController'); var _UserController2 = _interopRequireDefault(_UserController);

var _loginRequired = require('../middlewares/loginRequired'); var _loginRequired2 = _interopRequireDefault(_loginRequired);

const router = new (0, _express.Router)();

// Não deveria existir
// Foi só pra completar o CRUD
// router.get('/', loginRequired, userController.index); // Lista todos os Users
// router.get('/:id', userController.show); // Lista UM User

router.post('/', _loginRequired2.default, _UserController2.default.store);
router.put('/', _loginRequired2.default, _UserController2.default.update);
router.delete('/', _loginRequired2.default, _UserController2.default.delete);

exports. default = router;


/* Methods

index         -> Lista todos os usuários  -> GET
store/create  -> cria um novo user        -> POST
delete        -> apaga um user            -> DELETE
show          -> mostra UM user           -> GET
update        -> atualiza um user         -> PATCH ou PUT

*/
