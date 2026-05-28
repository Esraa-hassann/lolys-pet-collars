import { Prisma, PrismaClient } from '@prisma/client';
import { BaseRepository } from './base.repository';

export type CartItemRepository = BaseRepository<
  Prisma.CartItemCreateInput,
  Prisma.CartItemUpdateInput,
  Prisma.CartItemGetPayload<{}>
>;

export class PrismaCartItemRepository implements CartItemRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async create(data: Prisma.CartItemCreateInput): Promise<Prisma.CartItemGetPayload<{}>> {
    return this.prisma.cartItem.create({ data });
  }

  async findAll(): Promise<Prisma.CartItemGetPayload<{}>[]> {
    return this.prisma.cartItem.findMany();
  }

  async findOne(id: string): Promise<Prisma.CartItemGetPayload<{}> | null> {
    return this.prisma.cartItem.findUnique({ where: { id } });
  }

  async update(id: string, data: Prisma.CartItemUpdateInput): Promise<Prisma.CartItemGetPayload<{}>> {
    return this.prisma.cartItem.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.cartItem.delete({ where: { id } });
  }
}