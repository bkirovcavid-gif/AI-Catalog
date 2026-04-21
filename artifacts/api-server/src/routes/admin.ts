import { Router, type IRouter } from "express";
import { db, announcementsTable, submissionsTable, aisTable } from "@workspace/db";
import { desc, eq } from "drizzle-orm";
import {
  AdminCreateAnnouncementBody,
  AdminUpdateAnnouncementBody,
  AdminUpdateSubmissionBody,
  AdminToggleAiPopularBody,
} from "@workspace/api-zod";
import { requireAdmin } from "../middlewares/admin";

const router: IRouter = Router();

router.use("/admin", requireAdmin);

router.get("/admin/announcements", async (_req, res) => {
  const rows = await db
    .select()
    .from(announcementsTable)
    .orderBy(desc(announcementsTable.createdAt));
  res.json(rows);
});

router.post("/admin/announcements", async (req, res) => {
  const parsed = AdminCreateAnnouncementBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid input", issues: parsed.error.issues });
  }
  const d = parsed.data;
  const [row] = await db
    .insert(announcementsTable)
    .values({
      messageEn: d.messageEn,
      messageRu: d.messageRu,
      messageTr: d.messageTr,
      messageZh: d.messageZh,
      link: d.link ?? null,
      isActive: d.isActive ?? true,
    })
    .returning();
  return res.status(201).json(row);
});

router.patch("/admin/announcements/:id", async (req, res) => {
  const id = Number(req.params["id"]);
  if (!Number.isFinite(id)) return res.status(400).json({ error: "Invalid id" });
  const parsed = AdminUpdateAnnouncementBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid input", issues: parsed.error.issues });
  }
  const d = parsed.data;
  const update: Record<string, unknown> = {};
  if (d.messageEn !== undefined) update["messageEn"] = d.messageEn;
  if (d.messageRu !== undefined) update["messageRu"] = d.messageRu;
  if (d.messageTr !== undefined) update["messageTr"] = d.messageTr;
  if (d.messageZh !== undefined) update["messageZh"] = d.messageZh;
  if (d.link !== undefined) update["link"] = d.link;
  if (d.isActive !== undefined) update["isActive"] = d.isActive;
  const [row] = await db
    .update(announcementsTable)
    .set(update)
    .where(eq(announcementsTable.id, id))
    .returning();
  if (!row) return res.status(404).json({ error: "Not found" });
  return res.json(row);
});

router.delete("/admin/announcements/:id", async (req, res) => {
  const id = Number(req.params["id"]);
  if (!Number.isFinite(id)) return res.status(400).json({ error: "Invalid id" });
  await db.delete(announcementsTable).where(eq(announcementsTable.id, id));
  return res.status(204).send();
});

router.get("/admin/submissions", async (req, res) => {
  const status = typeof req.query["status"] === "string" ? req.query["status"] : undefined;
  const rows = await db
    .select()
    .from(submissionsTable)
    .where(status ? eq(submissionsTable.status, status) : undefined)
    .orderBy(desc(submissionsTable.createdAt));
  res.json(rows);
});

router.patch("/admin/submissions/:id", async (req, res) => {
  const id = Number(req.params["id"]);
  if (!Number.isFinite(id)) return res.status(400).json({ error: "Invalid id" });
  const parsed = AdminUpdateSubmissionBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid input", issues: parsed.error.issues });
  }
  const [row] = await db
    .update(submissionsTable)
    .set({ status: parsed.data.status })
    .where(eq(submissionsTable.id, id))
    .returning();
  if (!row) return res.status(404).json({ error: "Not found" });
  return res.json(row);
});

router.patch("/admin/ais/:id/popular", async (req, res) => {
  const id = Number(req.params["id"]);
  if (!Number.isFinite(id)) return res.status(400).json({ error: "Invalid id" });
  const parsed = AdminToggleAiPopularBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid input", issues: parsed.error.issues });
  }
  const [row] = await db
    .update(aisTable)
    .set({ isPopular: parsed.data.isPopular })
    .where(eq(aisTable.id, id))
    .returning();
  if (!row) return res.status(404).json({ error: "Not found" });
  return res.json(row);
});

export default router;
