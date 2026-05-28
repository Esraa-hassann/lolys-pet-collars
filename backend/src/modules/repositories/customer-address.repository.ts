import { Prisma, PrismaClient } from '@prisma/client';
import { BaseRepository } from './base.repository';

export type CustomerAddressRepository = BaseRepository<
  Prisma.CustomerAddressCreateInput,
  Prisma.CustomerAddressUpdateInput,
  Prisma.CustomerAddressGetPayload<{}>
>;

export class PrismaCustomerAddressRepository implements CustomerAddressRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async create(data: Prisma.CustomerAddressCreateInput): Promise<Prisma.CustomerAddressGetPayload<{}>> {
    return this.prisma.customerAddress.create({ data });
  }

  async findAll(): Promise<Prisma.CustomerAddressGetPayload<{}>[]> {
    return this.prisma.customerAddress.findMany();
  }

  async findOne(id: string): Promise<Prisma.CustomerAddressGetPayload<{}> | null> {
    return this.prisma.customerAddress.findUnique({ where: { id } });
  }

  async update(id: string, data: Prisma.CustomerAddressUpdateInput): Promise<Prisma.CustomerAddressGetPayload<{}>> {
    return this.prisma.customerAddress.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.customerAddress.delete({ where: { id } });
  }
}