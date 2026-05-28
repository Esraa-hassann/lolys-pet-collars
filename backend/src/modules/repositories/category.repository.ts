import { Prisma, PrismaClient } from '@prisma/client';
import { BaseRepository } from './base.repository';

export type CategoryRepository = BaseRepository<
  Prisma.CategoryCreateInput,
  Prisma.CategoryUpdateInput,
  Prisma.CategoryGetPayload<{}>
>;

export class PrismaCategoryRepository implements CategoryRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async create(data: Prisma.CategoryCreateInput): Promise<Prisma.CategoryGetPayload<{}>> {
    return this.prisma.category.create({ data });
  }

  async findAll(): Promise<Prisma.CategoryGetPayload<{}>[]> {
    return this.prisma.category.findMany();
  }

  async findOne(id: string): Promise<Prisma.CategoryGetPayload<{}> | null> {
    return this.prisma.category.findUnique({ where: { id } });
  }

  async update(id: string, data: Prisma.CategoryUpdateInput): Promise<Prisma.CategoryGetPayload<{}>> {
    return this.prisma.category.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.category.delete({ where: { id } });
  }
}