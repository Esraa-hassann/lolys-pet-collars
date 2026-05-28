import { Prisma, PrismaClient } from '@prisma/client';
import { BaseRepository } from './base.repository';

export type ProductVariantRepository = BaseRepository<
  Prisma.ProductVariantCreateInput,
  Prisma.ProductVariantUpdateInput,
  Prisma.ProductVariantGetPayload<{}>
>;

export class PrismaProductVariantRepository implements ProductVariantRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async create(data: Prisma.ProductVariantCreateInput): Promise<Prisma.ProductVariantGetPayload<{}>> {
    return this.prisma.productVariant.create({ data });
  }

  async findAll(): Promise<Prisma.ProductVariantGetPayload<{}>[]> {
    return this.prisma.productVariant.findMany();
  }

  async findOne(id: string): Promise<Prisma.ProductVariantGetPayload<{}> | null> {
    return this.prisma.productVariant.findUnique({ where: { id } });
  }

  async update(id: string, data: Prisma.ProductVariantUpdateInput): Promise<Prisma.ProductVariantGetPayload<{}>> {
    return this.prisma.productVariant.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.productVariant.delete({ where: { id } });
  }
}