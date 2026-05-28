import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { CustomerAddressService } from '../services/customer-address.service';
import { Prisma } from '@prisma/client';

@Controller('customer-addresses')
export class CustomerAddressController {
  constructor(private readonly customerAddressService: CustomerAddressService) {}

  @Post()
  async create(@Body() data: Prisma.CustomerAddressCreateInput) {
    return this.customerAddressService.create(data);
  }

  @Get()
  async findAll() {
    return this.customerAddressService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.customerAddressService.findOne(id);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() data: Prisma.CustomerAddressUpdateInput) {
    return this.customerAddressService.update(id, data);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.customerAddressService.delete(id);
  }
}