import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { BaseService } from './base.service';
import { ProductImageRepository, PrismaProductImageRepository } from '../repositories/product-image.repository';

export type ProductImageServiceType = BaseService<
  Prisma.ProductImageCreateInput,
  Prisma.ProductImageUpdateInput,
  Prisma.ProductImageGetPayload<{}>
>;

@Injectable()
export class ProductImageService implements ProductImageServiceType {
  private readonly productImageRepository: ProductImageRepository;
  private readonly prisma = new PrismaService();
  
  constructor() {
    this.productImageRepository = new PrismaProductImageRepository(this.prisma);
  }

  async create(data: Prisma.ProductImageCreateInput) {
    return this.productImageRepository.create(data);
  }

  async findAll() {
    return this.productImageRepository.findAll();
  }

  async findOne(id: string) {
    return this.productImageRepository.findOne(id);
  }

  async update(id: string, data: Prisma.ProductImageUpdateInput) {
    return this.productImageRepository.update(id, data);
  }

  async delete(id: string) {
    return this.productImageRepository.delete(id);
  }
}