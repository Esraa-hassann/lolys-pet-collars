import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { PaymentService } from '../services/payment.service';
import { Prisma } from '@prisma/client';

@Controller('payments')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post()
  async create(@Body() data: Prisma.PaymentCreateInput) {
    return this.paymentService.create(data);
  }

  @Get()
  async findAll() {
    return this.paymentService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.paymentService.findOne(id);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() data: Prisma.PaymentUpdateInput) {
    return this.paymentService.update(id, data);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.paymentService.delete(id);
  }
}