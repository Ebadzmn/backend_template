import { Model, UpdateQuery, PipelineStage, PopulateOptions, ClientSession } from 'mongoose';

export class BaseRepository<T> {
  protected model: Model<T>;

  constructor(model: Model<T>) {
    this.model = model;
  }

  async create(data: Partial<T>, session?: ClientSession): Promise<T> {
    const created = await this.model.create([data as any], { session });
    return created[0] as unknown as T;
  }

  async findById(id: string, populate?: PopulateOptions | (string | PopulateOptions)[]): Promise<T | null> {
    let query = this.model.findById(id);
    if (populate) {
      query = query.populate(populate);
    }
    return await query.exec();
  }

  async findOne(filter: Record<string, any>, populate?: PopulateOptions | (string | PopulateOptions)[]): Promise<T | null> {
    let query = this.model.findOne(filter);
    if (populate) {
      query = query.populate(populate);
    }
    return await query.exec();
  }

  async find(filter: Record<string, any> = {}, populate?: PopulateOptions | (string | PopulateOptions)[]): Promise<T[]> {
    let query = this.model.find(filter);
    if (populate) {
      query = query.populate(populate);
    }
    return await query.exec();
  }

  async update(id: string, data: UpdateQuery<T>, session?: ClientSession): Promise<T | null> {
    return await this.model.findByIdAndUpdate(id, data, { new: true, runValidators: true, session }).exec();
  }

  async delete(id: string, session?: ClientSession): Promise<T | null> {
    return await this.model.findByIdAndDelete(id, { session }).exec();
  }

  async softDelete(id: string, session?: ClientSession): Promise<T | null> {
    return await this.model.findByIdAndUpdate(id, { isDeleted: true } as any, { new: true, session }).exec();
  }

  async paginate(
    filter: Record<string, any>,
    options: { skip: number; limit: number; sortBy: string; sortOrder: string },
    populate?: PopulateOptions | (string | PopulateOptions)[]
  ): Promise<{ data: T[]; total: number }> {
    const { skip, limit, sortBy, sortOrder } = options;
    const sort = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };

    let query = this.model.find(filter).sort(sort as any).skip(skip).limit(limit);
    if (populate) {
      query = query.populate(populate);
    }

    const data = await query.exec();
    const total = await this.model.countDocuments(filter);

    return { data, total };
  }

  async aggregate(pipeline: PipelineStage[]): Promise<any[]> {
    return await this.model.aggregate(pipeline).exec();
  }
}
