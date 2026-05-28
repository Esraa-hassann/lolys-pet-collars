"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var config_1 = require("prisma/config");
exports.default = (0, config_1.defineConfig)({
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
