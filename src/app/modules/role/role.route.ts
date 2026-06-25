import express from 'express';
import { RoleController } from './role.controller';
import { validateRequest } from '../../middlewares/validation.middleware';
import { RoleValidation } from './role.validation';

const router = express.Router();

router.post(
  '/',
  validateRequest(RoleValidation.createRoleZodSchema),
  RoleController.createRole
);

router.get('/', RoleController.getRoles);
router.get('/:id', RoleController.getRoleById);

export const RoleRoutes = router;
