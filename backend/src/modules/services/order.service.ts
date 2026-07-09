import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService} from '../../database/prisma.service';
import { BaseService } from './base.service';
import { OrderRepository, PrismaOrderRepository } from '../repositories/order.repository';

export type OrderServiceType = BaseService<
  Prisma.OrderCreateInput,
  Prisma.OrderUpdateInput,
  Prisma.OrderGetPayload<{}>
>;

@Injectable()
export class OrderService implements OrderServiceType {
  private readonly orderRepository: OrderRepository;
  private readonly prisma = new PrismaService();
  
  constructor() {
    this.orderRepository = new PrismaOrderRepository(this.prisma);
  }

  async create(data: Prisma.OrderCreateInput) {
    return this.orderRepository.create(data);
  }

  async findAll() {
    return this.orderRepository.findAll();
  }

  async findOne(id: string) {
    return this.orderRepository.findOne(id);
  }

  async update(id: string, data: Prisma.OrderUpdateInput) {
    return this.orderRepository.update(id, data);
  }

  async delete(id: string) {
    return this.orderRepository.delete(id);
  }
}