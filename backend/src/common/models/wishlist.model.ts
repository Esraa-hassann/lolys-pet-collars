import { Prisma } from '@prisma/client';

export type Wishlist = Prisma.WishlistGetPayload<{}>;

export type WishlistCreate = Prisma.WishlistCreateInput;

export type WishlistUpdate = Prisma.WishlistUpdateInput;