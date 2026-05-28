import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { WishlistItemService } from '../services/wishlist-item.service';
import { Prisma } from '@prisma/client';

@Controller('wishlist-items')
export class WishlistItemController {
  constructor(private readonly wishlistItemService: WishlistItemService) {}

  @Post()
  async create(@Body() data: Prisma.WishlistItemCreateInput) {
    return this.wishlistItemService.create(data);
  }

  @Get()
  async findAll() {
    return this.wishlistItemService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.wishlistItemService.findOne(id);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() data: Prisma.WishlistItemUpdateInput) {
    return this.wishlistItemService.update(id, data);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.wishlistItemService.delete(id);
  }
}