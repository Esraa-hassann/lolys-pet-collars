import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { BaseService } from './base.service';
import { WishlistRepository, PrismaWishlistRepository } from '../repositories/wishlist.repository';

export type WishlistServiceType = BaseService<
  Prisma.WishlistCreateInput,
  Prisma.WishlistUpdateInput,
  Prisma.WishlistGetPayload<{}>
>;

@Injectable()
export class WishlistService implements WishlistServiceType {
  private readonly wishlistRepository: WishlistRepository;
  private readonly prisma = new PrismaService();
  
  constructor() {
    this.wishlistRepository = new PrismaWishlistRepository(this.prisma);
  }

  async create(data: Prisma.WishlistCreateInput) {
    return this.wishlistRepository.create(data);
  }

  async findAll() {
    return this.wishlistRepository.findAll();
  }

  async findOne(id: string) {
    return this.wishlistRepository.findOne(id);
  }

  async update(id: string, data: Prisma.WishlistUpdateInput) {
    return this.wishlistRepository.update(id, data);
  }

  async delete(id: string) {
    return this.wishlistRepository.delete(id);
  }
}