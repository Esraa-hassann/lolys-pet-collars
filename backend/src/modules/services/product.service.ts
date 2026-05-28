import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { prismaClient } from '../../database/prisma.service';
import { BaseService } from './base.service';
import { ProductRepository, PrismaProductRepository } from '../repositories/product.repository';

export type ProductServiceType = BaseService<
  Prisma.ProductCreateInput,
  Prisma.ProductUpdateInput,
  Prisma.ProductGetPayload<{}>
>;

@Injectable()
export class ProductService implements ProductServiceType {
  private readonly productRepository: ProductRepository;
  
  constructor() {
    this.productRepository = new PrismaProductRepository(prismaClient);
  }

  async create(data: Prisma.ProductCreateInput) {
    return this.productRepository.create(data);
  }

  async findAll() {
    return this.productRepository.findAll();
  }

  async findOne(id: string) {
    return this.productRepository.findOne(id);
  }

  async update(id: string, data: Prisma.ProductUpdateInput) {
    return this.productRepository.update(id, data);
  }

  async delete(id: string) {
    return this.productRepository.delete(id);
  }
}