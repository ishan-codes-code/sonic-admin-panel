import { z } from 'zod';
import { baseProcedure, createTRPCRouter } from '../init';
import { songsRouter } from '@/modules/songs/server/procedures';

export const appRouter = createTRPCRouter({
    hello: baseProcedure
        .input(
            z.object({
                text: z.string(),
            }),
        )
        .query((opts) => {
            return {
                greeting: `hello ${opts.input.text}`,
            };
        }),
    songs: songsRouter,
});

// export type definition of API
export type AppRouter = typeof appRouter;