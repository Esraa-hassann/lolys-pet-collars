import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { BaseService } from './base.service';
import { CategoryRepository, PrismaCategoryRepository } from '../repositories/category.repository';

export type CategoryServiceType = BaseService<
  Prisma.CategoryCreateInput,
  Prisma.CategoryUpdateInput,
  Prisma.CategoryGetPayload<{}>
>;

@Injectable()
export class CategoryService implements CategoryServiceType {
  private readonly categoryRepository: CategoryRepository;
  private readonly prisma = new PrismaService();
  
  constructor() {
    this.categoryRepository = new PrismaCategoryRepository(this.prisma);
  }

  async create(data: Prisma.CategoryCreateInput) {
    return this.categoryRepository.create(data);
  }

  async findAll() {
    return this.categoryRepository.findAll();
  }

  async findOne(id: string) {
    return this.categoryRepository.findOne(id);
  }

  async update(id: string, data: Prisma.CategoryUpdateInput) {
    return this.categoryRepository.update(id, data);
  }

  async delete(id: string) {
    return this.categoryRepository.delete(id);
  }
}