import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { ProductImageService } from '../services/product-image.service';
import { Prisma } from '@prisma/client';

@Controller('product-images')
export class ProductImageController {
  constructor(private readonly productImageService: ProductImageService) {}

  @Post()
  async create(@Body() data: Prisma.ProductImageCreateInput) {
    return this.productImageService.create(data);
  }

  @Get()
  async findAll() {
    return this.productImageService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.productImageService.findOne(id);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() data: Prisma.ProductImageUpdateInput) {
    return this.productImageService.update(id, data);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.productImageService.delete(id);
  }
}