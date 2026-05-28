import { Prisma } from '@prisma/client';

export type CartItem = Prisma.CartItemGetPayload<{}>;

export type CartItemCreate = Prisma.CartItemCreateInput;

export type CartItemUpdate = Prisma.CartItemUpdateInput;