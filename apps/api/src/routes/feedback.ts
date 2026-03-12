import { Hono } from 'hono';
import { z } from 'zod';
import { auth } from '../auth.js';
import { db } from '../db/index.js';
import { feedbacks } from '../db/schema.js';

const FeedbackBody = z.object({
  message: z.string().min(1).max(2000),
  page: z.string().max(255).optional(),
});

export const feedbackRouter = new Hono();

feedbackRouter.post('/', async (c) => {
  const body = await c.req.json();
  const parsed = FeedbackBody.safeParse(body);

  if (!parsed.success) {
    return c.json({ error: parsed.error.flatten() }, 400);
  }

  let userId: string | null = null;
  let userEmail: string | null = null;

  try {
    const session = await auth.api.getSession({ headers: c.req.raw.headers });
    if (session) {
      userId = session.user.id;
      userEmail = session.user.email;
    }
  } catch {
    /* unauthenticated */
  }

  const [row] = await db
    .insert(feedbacks)
    .values({
      message: parsed.data.message,
      page: parsed.data.page ?? null,
      userId,
      userEmail,
    })
    .returning({ id: feedbacks.id });

  if (!row) {
    return c.json({ error: 'Failed to save feedback' }, 500);
  }

  return c.json({ id: row.id }, 201);
});
