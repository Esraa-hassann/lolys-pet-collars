import { Module, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { prismaClient } from './prisma.service';

export const prismaProvider = {
  provide: PrismaClient,
  useValue: prismaClient,
};

@Module({
  providers: [prismaProvider],
  exports: [prismaProvider],
})
export class PrismaModule implements OnModuleInit {
  async onModuleInit() {
    await prismaClient.$connect();
  }
}