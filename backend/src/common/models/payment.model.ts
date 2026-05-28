import { Prisma } from '@prisma/client';

export type Payment = Prisma.PaymentGetPayload<{}>;

export type PaymentCreate = Prisma.PaymentCreateInput;

export type PaymentUpdate = Prisma.PaymentUpdateInput;