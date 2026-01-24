//keep for production

/* import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default prisma; */

//dev only 
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
    log: [
        { emit: 'event', level: 'query' },
        { emit: 'event', level: 'info' },
        { emit: 'event', level: 'warn' },
        { emit: 'event', level: 'error' },
    ],
});

prisma.$on('query', (e) => {
    //console.log(`Query: ${e.query}`);
    //console.log(`Params: ${e.params}`);
    console.log(`query Duration: ${e.duration}ms`);
});
/*
prisma.$on('info', (e) => {
    console.log('Info event:', e.message);
});
*/
export default prisma;