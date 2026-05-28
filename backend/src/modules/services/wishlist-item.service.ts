import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { prismaClient } from '../../database/prisma.service';
import { BaseService } from './base.service';
import { WishlistItemRepository, PrismaWishlistItemRepository } from '../repositories/wishlist-item.repository';

export type WishlistItemServiceType = BaseService<
  Prisma.WishlistItemCreateInput,
  Prisma.WishlistItemUpdateInput,
  Prisma.WishlistItemGetPayload<{}>
>;

@Injectable()
export class WishlistItemService implements WishlistItemServiceType {
  private readonly wishlistItemRepository: WishlistItemRepository;
  
  constructor() {
    this.wishlistItemRepository = new PrismaWishlistItemRepository(prismaClient);
  }

  async create(data: Prisma.WishlistItemCreateInput) {
    return this.wishlistItemRepository.create(data);
  }

  async findAll() {
    return this.wishlistItemRepository.findAll();
  }

  async findOne(id: string) {
    return this.wishlistItemRepository.findOne(id);
  }

  async update(id: string, data: Prisma.WishlistItemUpdateInput) {
    return this.wishlistItemRepository.update(id, data);
  }

  async delete(id: string) {
    return this.wishlistItemRepository.delete(id);
  }
}