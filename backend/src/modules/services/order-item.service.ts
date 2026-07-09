import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { BaseService } from './base.service';
import { OrderItemRepository, PrismaOrderItemRepository } from '../repositories/order-item.repository';

export type OrderItemServiceType = BaseService<
  Prisma.OrderItemCreateInput,
  Prisma.OrderItemUpdateInput,
  Prisma.OrderItemGetPayload<{}>
>;

@Injectable()
export class OrderItemService implements OrderItemServiceType {
  private readonly orderItemRepository: OrderItemRepository;
  private readonly prisma = new PrismaService();
  
  constructor() {
    this.orderItemRepository = new PrismaOrderItemRepository(this.prisma);
  }

  async create(data: Prisma.OrderItemCreateInput) {
    return this.orderItemRepository.create(data);
  }

  async findAll() {
    return this.orderItemRepository.findAll();
  }

  async findOne(id: string) {
    return this.orderItemRepository.findOne(id);
  }

  async update(id: string, data: Prisma.OrderItemUpdateInput) {
    return this.orderItemRepository.update(id, data);
  }

  async delete(id: string) {
    return this.orderItemRepository.delete(id);
  }
}