import { Prisma } from '@prisma/client';

export type Order = Prisma.OrderGetPayload<{}>;

export type OrderCreate = Prisma.OrderCreateInput;

export type OrderUpdate = Prisma.OrderUpdateInput;