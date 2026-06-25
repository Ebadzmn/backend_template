import { IRole } from './role.interface';
import { roleRepository } from './role.repository';
import { ApiError } from '../../../errors/ApiError';

const createRole = async (payload: IRole): Promise<IRole> => {
  const isExist = await roleRepository.findOne({ name: payload.name });
  if (isExist) {
    throw new ApiError(400, 'Role already exists');
  }
  return await roleRepository.create(payload);
};

const getRoles = async (): Promise<IRole[]> => {
  return await roleRepository.find();
};

const getRoleById = async (id: string): Promise<IRole | null> => {
  return await roleRepository.findById(id);
};

export const RoleService = {
  createRole,
  getRoles,
  getRoleById,
};
