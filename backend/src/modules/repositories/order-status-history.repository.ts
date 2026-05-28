import { Prisma, PrismaClient } from '@prisma/client';
import { BaseRepository } from './base.repository';

export type OrderStatusHistoryRepository = BaseRepository<
  Prisma.OrderStatusHistoryCreateInput,
  Prisma.OrderStatusHistoryUpdateInput,
  Prisma.OrderStatusHistoryGetPayload<{}>
>;

export class PrismaOrderStatusHistoryRepository implements OrderStatusHistoryRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async create(data: Prisma.OrderStatusHistoryCreateInput): Promise<Prisma.OrderStatusHistoryGetPayload<{}>> {
    return this.prisma.orderStatusHistory.create({ data });
  }

  async findAll(): Promise<Prisma.OrderStatusHistoryGetPayload<{}>[]> {
    return this.prisma.orderStatusHistory.findMany();
  }

  async findOne(id: string): Promise<Prisma.OrderStatusHistoryGetPayload<{}> | null> {
    return this.prisma.orderStatusHistory.findUnique({ where: { id } });
  }

  async update(id: string, data: Prisma.OrderStatusHistoryUpdateInput): Promise<Prisma.OrderStatusHistoryGetPayload<{}>> {
    return this.prisma.orderStatusHistory.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.orderStatusHistory.delete({ where: { id } });
  }
}