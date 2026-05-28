import { Prisma, PrismaClient } from '@prisma/client';
import { BaseRepository } from './base.repository';

export type OrderItemRepository = BaseRepository<
  Prisma.OrderItemCreateInput,
  Prisma.OrderItemUpdateInput,
  Prisma.OrderItemGetPayload<{}>
>;

export class PrismaOrderItemRepository implements OrderItemRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async create(data: Prisma.OrderItemCreateInput): Promise<Prisma.OrderItemGetPayload<{}>> {
    return this.prisma.orderItem.create({ data });
  }

  async findAll(): Promise<Prisma.OrderItemGetPayload<{}>[]> {
    return this.prisma.orderItem.findMany();
  }

  async findOne(id: string): Promise<Prisma.OrderItemGetPayload<{}> | null> {
    return this.prisma.orderItem.findUnique({ where: { id } });
  }

  async update(id: string, data: Prisma.OrderItemUpdateInput): Promise<Prisma.OrderItemGetPayload<{}>> {
    return this.prisma.orderItem.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.orderItem.delete({ where: { id } });
  }
}