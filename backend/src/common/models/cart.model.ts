import { Prisma } from '@prisma/client';

export type Cart = Prisma.CartGetPayload<{}>;

export type CartCreate = Prisma.CartCreateInput;

export type CartUpdate = Prisma.CartUpdateInput;