import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import {Prisma} from "@prisma/client";

@Injectable()
export class TransactionService {
  private readonly logger: Logger = new Logger(TransactionService.name);

  constructor(private readonly prisma: PrismaService) {}

  async executeInTransaction<T>(operations: (tx: Prisma.TransactionClient) => Promise<T>): Promise<T> {
    try {
      return await this.prisma.$transaction(operations);
    } catch (error) {
      this.logger.error(`Transaction failed: ${error.message}`, error.stack);
      throw error;
    }
  }
}