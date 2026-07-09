import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma.service';
import {PrismaClientKnownRequestError} from "@prisma/client/runtime/edge";
import { Prisma } from '.prisma/client';

/**
 * Base repository class for all repositories
 * Provides shared functionality across all repositories
 */
@Injectable()
export class BaseRepository {
 protected prisma: PrismaService;

  constructor(protected readonly prismaService: PrismaService) {}

 /**
   * Handle Prisma errors
   * @param error The Prisma error
   * @param operation The operation that failed
   * @param model The model that was being operated on
   */
  protected handleError(error: any, operation: string = 'database', model: string = 'record'): void{
    // Handle Prisma specific errors
    if (error instanceof PrismaClientKnownRequestError) {
      // Handle specific Prisma error codes
      switch (error.code) {
        case 'P2002': // Unique constraint violation
          throw new Error(`Unique constraint violation in ${model} during ${operation}`);
        case 'P2025': // No record found
          throw new Error(`No ${model} found during ${operation}`);
        default:
          throw new Error(`Database error in ${model} during ${operation}: ${error.message}`);
      }
    }

    // Handle other errors throw new Error(`Unexpected error in ${model} during ${operation}: ${error.message}`);
  }
   protected async executeInTransaction<T>(
    fn: (tx: Prisma.TransactionClient) => Promise<T>,
  ): Promise<T> {
    return this.prisma.$transaction(fn);
  }

}