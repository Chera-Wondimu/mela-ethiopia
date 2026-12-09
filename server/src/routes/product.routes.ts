
import { Router } from "express";
import { z } from "zod";
import prisma from "../lib/prisma.js";
import {
  authenticateToken,
  requireAdmin
} from "../middleware/auth.middleware.js";

const router = Router();

const productSchema = z.object({
  name: z.string().trim().min(2).max(100),
  slug: z.string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  unit: z.string().trim().min(1).max(30),
  categoryId: z.string().min(1)
});

// GET all products
router.get("/", async (_req, res) => {
  const products = await prisma.product.findMany({
    orderBy: { name: "asc" },
    include: { category: true }
  });

  return res.json({
    success: true,
    count: products.length,
    products
  });
});

// GET one product by slug
router.get("/:slug", async (req, res) => {
  const product = await prisma.product.findUnique({
    where: { slug: req.params.slug },
    include: { category: true }
  });

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found"
    });
  }

  return res.json({
    success: true,
    product
  });
});

// CREATE product (admin only)
router.post("/", authenticateToken, requireAdmin, async (req, res) => {
  const validation = productSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid product details",
      errors: validation.error.issues
    });
  }

  const { name, slug, unit, categoryId } = validation.data;

  const [existingProduct, category] = await Promise.all([
    prisma.product.findUnique({ where: { slug } }),
    prisma.category.findUnique({ where: { id: categoryId } })
  ]);

  if (existingProduct) {
    return res.status(409).json({
      success: false,
      message: "A product with this slug already exists"
    });
  }

  if (!category) {
    return res.status(404).json({
      success: false,
      message: "Category not found"
    });
  }

  const product = await prisma.product.create({
    data: { name, slug, unit, categoryId },
    include: { category: true }
  });

  return res.status(201).json({
    success: true,
    message: "Product created successfully",
    product
  });
});

export default router;
