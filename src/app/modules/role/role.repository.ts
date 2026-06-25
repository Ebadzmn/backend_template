import { Role } from './role.model';
import { IRole } from './role.interface';
import { BaseRepository } from '../../../shared/base/base.repository';

class RoleRepository extends BaseRepository<IRole> {
  constructor() {
    super(Role);
  }
}

export const roleRepository = new RoleRepository();
