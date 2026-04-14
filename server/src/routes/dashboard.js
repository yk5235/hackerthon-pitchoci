import { Router } from "express";
import { listPitches } from "../db/oracle.js";

export const dashboardRouter = Router();

function countBy(items, selector) {
  return items.reduce((accumulator, item) => {
    const key = selector(item);
    accumulator.set(key, (accumulator.get(key) || 0) + 1);
    return accumulator;
  }, new Map());
}

function mapCounts(entries) {
  return Array.from(entries, ([name, count]) => ({ name, count })).sort(
    (left, right) => right.count - left.count,
  );
}

dashboardRouter.get("/", async (_request, response, next) => {
  try {
    const pitches = await listPitches();

    const productCounts = countBy(
      pitches.flatMap((pitch) => pitch.recommendedProducts),
      (product) => product,
    );
    const painPointCounts = countBy(pitches, (pitch) => pitch.painPoint);

    const productStats = mapCounts(productCounts).slice(0, 8);
    const painPointStats = mapCounts(painPointCounts).slice(0, 5);

    response.json({
      dashboard: {
        totalPitches: pitches.length,
        topProduct: productStats[0] || null,
        topPainPoint: painPointStats[0] || null,
        productStats,
        painPointStats,
      },
    });
  } catch (error) {
    next(error);
  }
});
