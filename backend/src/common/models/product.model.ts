import { Prisma } from '@prisma/client';

export type Product = Prisma.ProductGetPayload<{}>;

export type ProductCreate = Prisma.ProductCreateInput;

export type ProductUpdate = Prisma.ProductUpdateInput;