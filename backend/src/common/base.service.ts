import { Injectable, Logger } from '@nestjs/common';
import { BaseRepository } from 'src/common/base.repository';
import {Prisma} from "@prisma/client";

/**
 * Base service class for all business services
 * Provides business validation hooks, mapping support, and transaction management
 */
@Injectable()
export abstract class BaseService {
 protected logger = new Logger(this.constructor.name);
}