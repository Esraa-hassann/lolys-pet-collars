import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { BaseService } from './base.service';
import { CartRepository, PrismaCartRepository } from '../repositories/cart.repository';

export type CartServiceType = BaseService<
  Prisma.CartCreateInput,
  Prisma.CartUpdateInput,
  Prisma.CartGetPayload<{}>
>;

@Injectable()
export class CartService implements CartServiceType {
  private readonly cartRepository: CartRepository;
  private readonly prisma = new PrismaService();
  constructor() {
    this.cartRepository = new PrismaCartRepository(this.prisma);
  }

  async create(data: Prisma.CartCreateInput) {
    return this.cartRepository.create(data);
  }

  async findAll() {
    return this.cartRepository.findAll();
  }

  async findOne(id: string) {
    return this.cartRepository.findOne(id);
  }

  async update(id: string, data: Prisma.CartUpdateInput) {
    return this.cartRepository.update(id, data);
  }

  async delete(id: string) {
    return this.cartRepository.delete(id);
  }
}