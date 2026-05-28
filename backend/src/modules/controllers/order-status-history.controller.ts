import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { OrderStatusHistoryService } from '../services/order-status-history.service';
import { Prisma } from '@prisma/client';

@Controller('order-status-histories')
export class OrderStatusHistoryController {
  constructor(private readonly orderStatusHistoryService: OrderStatusHistoryService) {}

  @Post()
  async create(@Body() data: Prisma.OrderStatusHistoryCreateInput) {
    return this.orderStatusHistoryService.create(data);
  }

  @Get()
  async findAll() {
    return this.orderStatusHistoryService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.orderStatusHistoryService.findOne(id);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() data: Prisma.OrderStatusHistoryUpdateInput) {
    return this.orderStatusHistoryService.update(id, data);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.orderStatusHistoryService.delete(id);
  }
}