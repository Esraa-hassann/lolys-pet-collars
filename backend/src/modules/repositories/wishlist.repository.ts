import { Prisma, PrismaClient } from '@prisma/client';
import { BaseRepository } from './base.repository';

export type WishlistRepository = BaseRepository<
  Prisma.WishlistCreateInput,
  Prisma.WishlistUpdateInput,
  Prisma.WishlistGetPayload<{}>
>;

export class PrismaWishlistRepository implements WishlistRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async create(data: Prisma.WishlistCreateInput): Promise<Prisma.WishlistGetPayload<{}>> {
    return this.prisma.wishlist.create({ data });
  }

  async findAll(): Promise<Prisma.WishlistGetPayload<{}>[]> {
    return this.prisma.wishlist.findMany();
  }

  async findOne(id: string): Promise<Prisma.WishlistGetPayload<{}> | null> {
    return this.prisma.wishlist.findUnique({ where: { id } });
  }

  async update(id: string, data: Prisma.WishlistUpdateInput): Promise<Prisma.WishlistGetPayload<{}>> {
    return this.prisma.wishlist.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.wishlist.delete({ where: { id } });
  }
}