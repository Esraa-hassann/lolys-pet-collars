import { Prisma, PrismaClient } from '@prisma/client';
import { BaseRepository } from './base.repository';

export type CustomerRepository = BaseRepository<
  Prisma.CustomerCreateInput,
  Prisma.CustomerUpdateInput,
  Prisma.CustomerGetPayload<{}>
>;

export class PrismaCustomerRepository implements CustomerRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async create(data: Prisma.CustomerCreateInput): Promise<Prisma.CustomerGetPayload<{}>> {
    return this.prisma.customer.create({ data });
  }

  async findAll(): Promise<Prisma.CustomerGetPayload<{}>[]> {
    return this.prisma.customer.findMany();
  }

  async findOne(id: string): Promise<Prisma.CustomerGetPayload<{}> | null> {
    return this.prisma.customer.findUnique({ where: { id } });
  }

  async update(id: string, data: Prisma.CustomerUpdateInput): Promise<Prisma.CustomerGetPayload<{}>> {
    return this.prisma.customer.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.customer.delete({ where: { id } });
  }
}