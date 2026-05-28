import { Prisma } from '@prisma/client';

export type ProductVariant = Prisma.ProductVariantGetPayload<{}>;

export type ProductVariantCreate = Prisma.ProductVariantCreateInput;

export type ProductVariantUpdate = Prisma.ProductVariantUpdateInput;