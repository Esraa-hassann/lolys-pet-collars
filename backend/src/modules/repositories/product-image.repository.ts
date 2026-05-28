import { Prisma, PrismaClient } from '@prisma/client';
import { BaseRepository } from './base.repository';

export type ProductImageRepository = BaseRepository<
  Prisma.ProductImageCreateInput,
  Prisma.ProductImageUpdateInput,
  Prisma.ProductImageGetPayload<{}>
>;

export class PrismaProductImageRepository implements ProductImageRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async create(data: Prisma.ProductImageCreateInput): Promise<Prisma.ProductImageGetPayload<{}>> {
    return this.prisma.productImage.create({ data });
  }

  async findAll(): Promise<Prisma.ProductImageGetPayload<{}>[]> {
    return this.prisma.productImage.findMany();
  }

  async findOne(id: string): Promise<Prisma.ProductImageGetPayload<{}> | null> {
    return this.prisma.productImage.findUnique({ where: { id } });
  }

  async update(id: string, data: Prisma.ProductImageUpdateInput): Promise<Prisma.ProductImageGetPayload<{}>> {
    return this.prisma.productImage.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.productImage.delete({ where: { id } });
  }
}