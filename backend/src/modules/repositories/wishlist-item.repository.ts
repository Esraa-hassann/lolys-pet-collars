import { Prisma, PrismaClient } from '@prisma/client';
import { BaseRepository } from './base.repository';

export type WishlistItemRepository = BaseRepository<
  Prisma.WishlistItemCreateInput,
  Prisma.WishlistItemUpdateInput,
  Prisma.WishlistItemGetPayload<{}>
>;

export class PrismaWishlistItemRepository implements WishlistItemRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async create(data: Prisma.WishlistItemCreateInput): Promise<Prisma.WishlistItemGetPayload<{}>> {
    return this.prisma.wishlistItem.create({ data });
  }

  async findAll(): Promise<Prisma.WishlistItemGetPayload<{}>[]> {
    return this.prisma.wishlistItem.findMany();
  }

  async findOne(id: string): Promise<Prisma.WishlistItemGetPayload<{}> | null> {
    return this.prisma.wishlistItem.findUnique({ where: { id } });
  }

  async update(id: string, data: Prisma.WishlistItemUpdateInput): Promise<Prisma.WishlistItemGetPayload<{}>> {
    return this.prisma.wishlistItem.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.wishlistItem.delete({ where: { id } });
  }
}