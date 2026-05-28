import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { prismaClient } from '../../database/prisma.service';
import { BaseService } from './base.service';
import { OrderStatusHistoryRepository, PrismaOrderStatusHistoryRepository } from '../repositories/order-status-history.repository';

export type OrderStatusHistoryServiceType = BaseService<
  Prisma.OrderStatusHistoryCreateInput,
  Prisma.OrderStatusHistoryUpdateInput,
  Prisma.OrderStatusHistoryGetPayload<{}>
>;

@Injectable()
export class OrderStatusHistoryService implements OrderStatusHistoryServiceType {
  private readonly orderStatusHistoryRepository: OrderStatusHistoryRepository;
  
  constructor() {
    this.orderStatusHistoryRepository = new PrismaOrderStatusHistoryRepository(prismaClient);
  }

  async create(data: Prisma.OrderStatusHistoryCreateInput) {
    return this.orderStatusHistoryRepository.create(data);
  }

  async findAll() {
    return this.orderStatusHistoryRepository.findAll();
  }

  async findOne(id: string) {
    return this.orderStatusHistoryRepository.findOne(id);
  }

  async update(id: string, data: Prisma.OrderStatusHistoryUpdateInput) {
    return this.orderStatusHistoryRepository.update(id, data);
  }

  async delete(id: string) {
    return this.orderStatusHistoryRepository.delete(id);
  }
}