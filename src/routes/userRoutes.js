import { Router } from 'express';
import userController from '../controllers/UserController';

import loginRequired from '../middlewares/loginRequired';

const router = new Router();

// Não deveria existir
// Foi só pra completar o CRUD
// router.get('/', loginRequired, userController.index); // Lista todos os Users
// router.get('/:id', userController.show); // Lista UM User

router.post('/', loginRequired, userController.store);
router.put('/', loginRequired, userController.update);
router.delete('/', loginRequired, userController.delete);

export default router;


/* Methods

index         -> Lista todos os usuários  -> GET
store/create  -> cria um novo user        -> POST
delete        -> apaga um user            -> DELETE
show          -> mostra UM user           -> GET
update        -> atualiza um user         -> PATCH ou PUT

*/
