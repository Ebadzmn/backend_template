import { Schema, model } from 'mongoose';
import { IRole } from './role.interface';

const roleSchema = new Schema<IRole>(
  {
    name: { type: String, required: true, unique: true },
    permissions: [{ type: String }],
  },
  {
    timestamps: true,
  }
);

export const Role = model<IRole>('Role', roleSchema);
