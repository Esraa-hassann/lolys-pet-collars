import { Prisma } from '@prisma/client';

export type Category = Prisma.CategoryGetPayload<{}>;

export type CategoryCreate = Prisma.CategoryCreateInput;

export type CategoryUpdate = Prisma.CategoryUpdateInput;