import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { CartService } from '../services/cart.service';
import { Prisma } from '@prisma/client';

@Controller('carts')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Post()
  async create(@Body() data: Prisma.CartCreateInput) {
    return this.cartService.create(data);
  }

  @Get()
  async findAll() {
    return this.cartService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.cartService.findOne(id);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() data: Prisma.CartUpdateInput) {
    return this.cartService.update(id, data);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.cartService.delete(id);
  }
}