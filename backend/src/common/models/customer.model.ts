import { Prisma } from '@prisma/client';

export type Customer = Prisma.CustomerGetPayload<{}>;

export type CustomerCreate = Prisma.CustomerCreateInput;

export type CustomerUpdate = Prisma.CustomerUpdateInput;