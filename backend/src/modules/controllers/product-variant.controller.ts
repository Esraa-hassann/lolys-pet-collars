import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { ProductVariantService } from '../services/product-variant.service';
import { Prisma } from '@prisma/client';

@Controller('product-variants')
export class ProductVariantController {
  constructor(private readonly productVariantService: ProductVariantService) {}

  @Post()
  async create(@Body() data: Prisma.ProductVariantCreateInput) {
    return this.productVariantService.create(data);
  }

  @Get()
  async findAll() {
    return this.productVariantService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.productVariantService.findOne(id);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() data: Prisma.ProductVariantUpdateInput) {
    return this.productVariantService.update(id, data);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.productVariantService.delete(id);
  }
}