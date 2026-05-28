import { Prisma } from '@prisma/client';

export type WishlistItem = Prisma.WishlistItemGetPayload<{}>;

export type WishlistItemCreate = Prisma.WishlistItemCreateInput;

export type WishlistItemUpdate = Prisma.WishlistItemUpdateInput;