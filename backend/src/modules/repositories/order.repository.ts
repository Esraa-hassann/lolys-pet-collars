import { Prisma, PrismaClient } from '@prisma/client';
import { BaseRepository } from './base.repository';

export type OrderRepository = BaseRepository<
  Prisma.OrderCreateInput,
  Prisma.OrderUpdateInput,
  Prisma.OrderGetPayload<{}>
>;

export class PrismaOrderRepository implements OrderRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async create(data: Prisma.OrderCreateInput): Promise<Prisma.OrderGetPayload<{}>> {
    return this.prisma.order.create({ data });
  }

  async findAll(): Promise<Prisma.OrderGetPayload<{}>[]> {
    return this.prisma.order.findMany();
  }

  async findOne(id: string): Promise<Prisma.OrderGetPayload<{}> | null> {
    return this.prisma.order.findUnique({ where: { id } });
  }

  async update(id: string, data: Prisma.OrderUpdateInput): Promise<Prisma.OrderGetPayload<{}>> {
    return this.prisma.order.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.order.delete({ where: { id } });
  }
}