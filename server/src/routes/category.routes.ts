
import { Router } from "express";
import { z } from "zod";
import prisma from "../lib/prisma.js";
import {
  authenticateToken,
  requireAdmin,
  AuthRequest
} from "../middleware/auth.middleware.js";

const router = Router();

const categorySchema = z.object({
  name: z.string().trim().min(2).max(60),
  slug: z.string()
    .trim()
    .min(2)
    .max(60)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
});

// GET /api/categories
router.get("/", async (_req, res) => {
  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
    include: {
      _count: {
        select: { products: true }
      }
    }
  });

  return res.json({
    success: true,
    count: categories.length,
    categories
  });
});

// GET /api/categories/:slug
router.get("/:slug", async (req, res) => {
  const category = await prisma.category.findUnique({
    where: { slug: req.params.slug },
    include: {
      products: {
        orderBy: { name: "asc" }
      }
    }
  });

  if (!category) {
    return res.status(404).json({
      success: false,
      message: "Category not found"
    });
  }

  return res.json({
    success: true,
    category
  });
});

// POST /api/categories (admin only)
router.post(
  "/",
  authenticateToken,
  requireAdmin,
  async (req: AuthRequest, res) => {
    const validation = categorySchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid category details",
        errors: validation.error.issues
      });
    }

    const { name, slug } = validation.data;

    const existing = await prisma.category.findUnique({
      where: { slug }
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "A category with this slug already exists"
      });
    }

    const category = await prisma.category.create({
      data: { name, slug }
    });

    return res.status(201).json({
      success: true,
      message: "Category created successfully",
      category
    });
  }
);

export default router;
