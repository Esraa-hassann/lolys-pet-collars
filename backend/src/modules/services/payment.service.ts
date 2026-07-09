import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { BaseService } from './base.service';
import { PaymentRepository, PrismaPaymentRepository } from '../repositories/payment.repository';

export type PaymentServiceType = BaseService<
  Prisma.PaymentCreateInput,
  Prisma.PaymentUpdateInput,
  Prisma.PaymentGetPayload<{}>
>;

@Injectable()
export class PaymentService implements PaymentServiceType {
  private readonly paymentRepository: PaymentRepository;
  private readonly prisma = new PrismaService();
  
  constructor() {
    this.paymentRepository = new PrismaPaymentRepository(this.prisma);
  }

  async create(data: Prisma.PaymentCreateInput) {
    return this.paymentRepository.create(data);
  }

  async findAll() {
    return this.paymentRepository.findAll();
  }

  async findOne(id: string) {
    return this.paymentRepository.findOne(id);
  }

  async update(id: string, data: Prisma.PaymentUpdateInput) {
    return this.paymentRepository.update(id, data);
  }

  async delete(id: string) {
    return this.paymentRepository.delete(id);
  }
}