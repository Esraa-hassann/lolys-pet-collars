import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { WishlistService } from '../services/wishlist.service';
import { Prisma } from '@prisma/client';

@Controller('wishlists')
export class WishlistController {
  constructor(private readonly wishlistService: WishlistService) {}

  @Post()
  async create(@Body() data: Prisma.WishlistCreateInput) {
    return this.wishlistService.create(data);
  }

  @Get()
  async findAll() {
    return this.wishlistService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.wishlistService.findOne(id);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() data: Prisma.WishlistUpdateInput) {
    return this.wishlistService.update(id, data);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.wishlistService.delete(id);
  }
}