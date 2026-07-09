import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { BaseService } from './base.service';
import { CustomerRepository, PrismaCustomerRepository } from '../repositories/customer.repository';

export type CustomerServiceType = BaseService<
  Prisma.CustomerCreateInput,
  Prisma.CustomerUpdateInput,
  Prisma.CustomerGetPayload<{}>
>;

@Injectable()
export class CustomerService implements CustomerServiceType {
  private readonly customerRepository: CustomerRepository;
  private readonly prisma = new PrismaService();
  
  constructor() {
    this.customerRepository = new PrismaCustomerRepository(this.prisma);
  }

  async create(data: Prisma.CustomerCreateInput) {
    return this.customerRepository.create(data);
  }

  async findAll() {
    return this.customerRepository.findAll();
  }

  async findOne(id: string) {
    return this.customerRepository.findOne(id);
  }

  async update(id: string, data: Prisma.CustomerUpdateInput) {
    return this.customerRepository.update(id, data);
  }

  async delete(id: string) {
    return this.customerRepository.delete(id);
  }
}