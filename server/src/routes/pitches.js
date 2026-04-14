import { Router } from "express";
import { getPitchById, insertPitch, listPitches } from "../db/oracle.js";
import { generatePitch } from "../lib/pitchEngine.js";

export const pitchesRouter = Router();

function normalizeIncomingPitch(payload) {
  if (!payload?.industry || !payload?.companySize || !payload?.painPoint) {
    const error = new Error("Industry, company size, and pain point are required.");
    error.status = 400;
    throw error;
  }

  if (Array.isArray(payload.recommendedProducts) && payload.pitchText) {
    return {
      industry: payload.industry,
      companySize: payload.companySize,
      painPoint: payload.painPoint,
      budget: payload.budget || null,
      recommendedProducts: payload.recommendedProducts,
      pitchText: payload.pitchText,
      keyPoints: payload.keyPoints || [],
      summary: payload.summary || "",
      rating: payload.rating ?? null,
    };
  }

  return generatePitch(payload);
}

pitchesRouter.post("/generate", async (request, response, next) => {
  try {
    const pitch = normalizeIncomingPitch(request.body);
    response.json({ pitch });
  } catch (error) {
    next(error);
  }
});

pitchesRouter.post("/", async (request, response, next) => {
  try {
    const pitch = normalizeIncomingPitch(request.body);
    const savedPitch = await insertPitch(pitch);
    response.status(201).json({ pitch: savedPitch });
  } catch (error) {
    next(error);
  }
});

pitchesRouter.get("/", async (request, response, next) => {
  try {
    const { query = "", industry = "", product = "" } = request.query;
    const normalizedQuery = query.trim().toLowerCase();
    const normalizedProduct = product.trim().toLowerCase();
    const pitches = (await listPitches({ industry: industry || null })).filter(
      (pitch) => {
        const matchesProduct = !normalizedProduct
          ? true
          : pitch.recommendedProducts.some((recommendedProduct) =>
              recommendedProduct.toLowerCase().includes(normalizedProduct),
            );

        if (!matchesProduct) {
          return false;
        }

        if (!normalizedQuery) {
          return true;
        }

        const haystack = [
          pitch.industry,
          pitch.companySize,
          pitch.painPoint,
          pitch.summary,
          pitch.pitchText,
          pitch.recommendedProducts.join(" "),
        ]
          .join(" ")
          .toLowerCase();

        return haystack.includes(normalizedQuery);
      },
    );

    response.json({ pitches });
  } catch (error) {
    next(error);
  }
});

pitchesRouter.get("/:id", async (request, response, next) => {
  try {
    const pitch = await getPitchById(request.params.id);

    if (!pitch) {
      response.status(404).json({ error: "Pitch not found." });
      return;
    }

    response.json({ pitch });
  } catch (error) {
    next(error);
  }
});
