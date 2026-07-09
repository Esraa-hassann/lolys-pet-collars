import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { BaseService } from './base.service';
import { CustomerAddressRepository, PrismaCustomerAddressRepository } from '../repositories/customer-address.repository';

export type CustomerAddressServiceType = BaseService<
  Prisma.CustomerAddressCreateInput,
  Prisma.CustomerAddressUpdateInput,
  Prisma.CustomerAddressGetPayload<{}>
>;

@Injectable()
export class CustomerAddressService implements CustomerAddressServiceType {
  private readonly customerAddressRepository: CustomerAddressRepository;
  private readonly prisma = new PrismaService();
  
  constructor() {
    this.customerAddressRepository = new PrismaCustomerAddressRepository(this.prisma);
  }

  async create(data: Prisma.CustomerAddressCreateInput) {
    return this.customerAddressRepository.create(data);
  }

  async findAll() {
    return this.customerAddressRepository.findAll();
  }

  async findOne(id: string) {
    return this.customerAddressRepository.findOne(id);
  }

  async update(id: string, data: Prisma.CustomerAddressUpdateInput) {
    return this.customerAddressRepository.update(id, data);
  }

  async delete(id: string) {
    return this.customerAddressRepository.delete(id);
  }
}