import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { OrderItemService } from '../services/order-item.service';
import { Prisma } from '@prisma/client';

@Controller('order-items')
export class OrderItemController {
  constructor(private readonly orderItemService: OrderItemService) {}

  @Post()
  async create(@Body() data: Prisma.OrderItemCreateInput) {
    return this.orderItemService.create(data);
  }

  @Get()
  async findAll() {
    return this.orderItemService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.orderItemService.findOne(id);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() data: Prisma.OrderItemUpdateInput) {
    return this.orderItemService.update(id, data);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.orderItemService.delete(id);
  }
}