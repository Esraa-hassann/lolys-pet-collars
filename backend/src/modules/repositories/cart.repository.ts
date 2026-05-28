import { Prisma, PrismaClient } from '@prisma/client';
import { BaseRepository } from './base.repository';

export type CartRepository = BaseRepository<
  Prisma.CartCreateInput,
  Prisma.CartUpdateInput,
  Prisma.CartGetPayload<{}>
>;

export class PrismaCartRepository implements CartRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async create(data: Prisma.CartCreateInput): Promise<Prisma.CartGetPayload<{}>> {
    return this.prisma.cart.create({ data });
  }

  async findAll(): Promise<Prisma.CartGetPayload<{}>[]> {
    return this.prisma.cart.findMany();
  }

  async findOne(id: string): Promise<Prisma.CartGetPayload<{}> | null> {
    return this.prisma.cart.findUnique({ where: { id } });
  }

  async update(id: string, data: Prisma.CartUpdateInput): Promise<Prisma.CartGetPayload<{}>> {
    return this.prisma.cart.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.cart.delete({ where: { id } });
  }
}