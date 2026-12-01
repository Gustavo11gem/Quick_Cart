// routes/index.ts
// Joins all the route files together app.ts puts these under /api

import { Router } from "express";
import categoryRoutes from "./categoryRoutes";
import productRoutes from "./productRoutes";
import accountRoutes from "./accountRoutes";
import promoRoutes from "./promoRoutes";
import orderRoutes from "./orderRoutes";
import reviewRoutes from "./reviewRoutes";
import newsletterRoutes from "./newsletterRoutes";
import adminRoutes from "./adminRoutes";
import authRoutes from "./authRoutes";

// STEP 5: Join the routes and add a health check
// One router joins all the route files. app.ts mounts it at /api, so a route like e.g "/products" becomes /api/products

const router = Router();

// GET /api/health: a quick check that the API  is running
router.use("/auth", authRoutes); // /api/auth...
router.use("/admin", adminRoutes); // /api/admin... (admins only)
router.use("/newsletter", newsletterRoutes); // /api/newsletter...
router.use("/orders", orderRoutes); // /api/orders...
router.use("/reviews", reviewRoutes); // /api/reviews...
router.use("/promo-codes", promoRoutes); // /api/promo-codes...
router.use("/account", accountRoutes); // /api/account...
router.use("/products", productRoutes); // /api/products
router.use("/categories", categoryRoutes); // /api/categories...
router.get("/health", (_req, res) => {
  res.json({ status: "ok", message: "QuickCart API is running" });
});

export default router;
// Next: STEP 6 (start the server) -> server/src/server.ts
