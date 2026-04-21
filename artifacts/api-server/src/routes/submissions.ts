import { Router, type IRouter } from "express";
import { db, submissionsTable } from "@workspace/db";
import { CreateSubmissionBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/submissions", async (req, res) => {
  const parsed = CreateSubmissionBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid input", issues: parsed.error.issues });
  }
  const data = parsed.data;
  const [row] = await db
    .insert(submissionsTable)
    .values({
      name: data.name,
      websiteUrl: data.websiteUrl,
      description: data.description,
      category: data.category ?? null,
      submitterEmail: data.submitterEmail ?? null,
      status: "pending",
    })
    .returning();
  return res.status(201).json(row);
});

export default router;
