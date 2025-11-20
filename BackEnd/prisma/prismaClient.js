//keep for production

/* import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default prisma; */

//dev only 

import { PrismaClient } from '@prisma/client';

const globalForPrisma = global;

const prisma = globalForPrisma.prisma || new PrismaClient();

export default prisma;