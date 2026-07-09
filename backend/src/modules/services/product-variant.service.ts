import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { BaseService } from './base.service';
import { ProductVariantRepository, PrismaProductVariantRepository } from '../repositories/product-variant.repository';

export type ProductVariantServiceType = BaseService<
  Prisma.ProductVariantCreateInput,
  Prisma.ProductVariantUpdateInput,
  Prisma.ProductVariantGetPayload<{}>
>;

@Injectable()
export class ProductVariantService implements ProductVariantServiceType {
  private readonly productVariantRepository: ProductVariantRepository;
  private readonly prisma = new PrismaService();
  
  constructor() {
    this.productVariantRepository = new PrismaProductVariantRepository(this.prisma);
  }

  async create(data: Prisma.ProductVariantCreateInput) {
    return this.productVariantRepository.create(data);
  }

  async findAll() {
    return this.productVariantRepository.findAll();
  }

  async findOne(id: string) {
    return this.productVariantRepository.findOne(id);
  }

  async update(id: string, data: Prisma.ProductVariantUpdateInput) {
    return this.productVariantRepository.update(id, data);
  }

  async delete(id: string) {
    return this.productVariantRepository.delete(id);
  }
}