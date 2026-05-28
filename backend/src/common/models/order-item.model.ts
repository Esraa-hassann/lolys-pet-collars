import { Prisma } from '@prisma/client';

export type OrderItem = Prisma.OrderItemGetPayload<{}>;

export type OrderItemCreate = Prisma.OrderItemCreateInput;

export type OrderItemUpdate = Prisma.OrderItemUpdateInput;