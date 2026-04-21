import { Router, type IRouter } from "express";
import { db, aisTable } from "@workspace/db";
import { and, eq, ilike, or, sql, asc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/ais", async (req, res) => {
  const search = typeof req.query["search"] === "string" ? req.query["search"] : undefined;
  const category = typeof req.query["category"] === "string" ? req.query["category"] : undefined;
  const pricing = typeof req.query["pricing"] === "string" ? req.query["pricing"] : undefined;

  const conditions = [];
  if (search) {
    const like = `%${search}%`;
    conditions.push(
      or(
        ilike(aisTable.name, like),
        ilike(aisTable.descriptionEn, like),
        ilike(aisTable.category, like),
      ),
    );
  }
  if (category) conditions.push(eq(aisTable.category, category));
  if (pricing) conditions.push(eq(aisTable.pricing, pricing));

  const rows = await db
    .select()
    .from(aisTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(asc(aisTable.name));

  res.json(rows);
});

router.get("/ais/popular", async (_req, res) => {
  const rows = await db
    .select()
    .from(aisTable)
    .where(eq(aisTable.isPopular, true))
    .orderBy(asc(aisTable.name));
  res.json(rows);
});

router.get("/ais/categories", async (_req, res) => {
  const rows = await db
    .select({
      category: aisTable.category,
      count: sql<number>`count(*)::int`,
    })
    .from(aisTable)
    .groupBy(aisTable.category)
    .orderBy(asc(aisTable.category));
  res.json(rows);
});

router.get("/ais/stats", async (_req, res) => {
  const [totals] = await db
    .select({
      totalAis: sql<number>`count(*)::int`,
      totalCategories: sql<number>`count(distinct ${aisTable.category})::int`,
      totalPopular: sql<number>`sum(case when ${aisTable.isPopular} then 1 else 0 end)::int`,
      totalFree: sql<number>`sum(case when ${aisTable.pricing} = 'free' then 1 else 0 end)::int`,
    })
    .from(aisTable);
  res.json(totals);
});

export default router;
