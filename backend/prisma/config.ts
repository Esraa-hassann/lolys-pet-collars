import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  datasource: {
    url: 'postgresql://localhost:5432/lolys_pet_collars?schema=public',
    provider: 'postgresql',
    adapter: {
      name: 'postgresql',
      url: 'postgresql://localhost:5432/lolys_pet_collars?schema=public',
    },
  },
});