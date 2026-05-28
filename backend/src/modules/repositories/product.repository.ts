import { Prisma, PrismaClient } from '@prisma/client';
import { BaseRepository } from './base.repository';

export type ProductRepository = BaseRepository<
  Prisma.ProductCreateInput,
  Prisma.ProductUpdateInput,
  Prisma.ProductGetPayload<{}>
>;

export class PrismaProductRepository implements ProductRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async create(data: Prisma.ProductCreateInput): Promise<Prisma.ProductGetPayload<{}>> {
    return this.prisma.product.create({ data });
  }

  async findAll(): Promise<Prisma.ProductGetPayload<{}>[]> {
    return this.prisma.product.findMany();
  }

  async findOne(id: string): Promise<Prisma.ProductGetPayload<{}> | null> {
    return this.prisma.product.findUnique({ where: { id } });
  }

  async update(id: string, data: Prisma.ProductUpdateInput): Promise<Prisma.ProductGetPayload<{}>> {
    return this.prisma.product.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.product.delete({ where: { id } });
  }
}