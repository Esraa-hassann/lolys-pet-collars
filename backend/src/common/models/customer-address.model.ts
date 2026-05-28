import { Prisma } from '@prisma/client';

export type CustomerAddress = Prisma.CustomerAddressGetPayload<{}>;

export type CustomerAddressCreate = Prisma.CustomerAddressCreateInput;

export type CustomerAddressUpdate = Prisma.CustomerAddressUpdateInput;