import { Prisma } from '@prisma/client';

export type OrderStatusHistory = Prisma.OrderStatusHistoryGetPayload<{}>;

export type OrderStatusHistoryCreate = Prisma.OrderStatusHistoryCreateInput;

export type OrderStatusHistoryUpdate = Prisma.OrderStatusHistoryUpdateInput;