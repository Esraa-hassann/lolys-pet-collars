import { Prisma } from '@prisma/client';

export type ProductImage = Prisma.ProductImageGetPayload<{}>;

export type ProductImageCreate = Prisma.ProductImageCreateInput;

export type ProductImageUpdate = Prisma.ProductImageUpdateInput;