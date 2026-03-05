import { Router } from "express";
import axios from "axios";
import { getValidToken } from "../lib/authToken";
import type { CategoryResult, Order, Seller, Publication } from "../../types.d";

const router = Router();

const mlApi = axios.create({ baseURL: "https://api.mercadolibre.com" });

const authHeaders = (token: string) => ({
  Authorization: `Bearer ${token}`,
  Accept: "application/json",
});

router.get("/seller/:sellerId", async (req, res) => {
  try {
    const token = await getValidToken();
    const { sellerId } = req.params;

    const { data } = await mlApi.get<Seller>(`/users/${sellerId}`, {
      headers: authHeaders(token),
    });

    return res.json(data);
  } catch (error: unknown) {
    if (error instanceof Error) {
      return res.status(500).json({ error: error.message });
    }
    return res.status(500).json({ error: "Error desconocido" });
  }
});

// 2. Detalle de una orden/venta por número de venta
router.get("/order/:orderId", async (req, res) => {
  try {
    const token = await getValidToken();
    const { orderId } = req.params;

    const { data } = await mlApi.get<Order>(`/orders/${orderId}`, {
      headers: authHeaders(token),
    });

    return res.json(data);
  } catch (error: unknown) {
    if (error instanceof Error) {
      return res.status(500).json({ error: error.message });
    }
    return res.status(500).json({ error: "Error desconocido" });
  }
});

// 3. Detalle de una publicación por número de publicación
router.get("/publication/:itemId", async (req, res) => {
  try {
    const token = await getValidToken();
    const { itemId } = req.params;

    const { data } = await mlApi.get<Publication>(`/items/${itemId}`, {
      headers: authHeaders(token),
    });

    return res.json(data);
  } catch (error: unknown) {
    if (error instanceof Error) {
      return res.status(500).json({ error: error.message });
    }
    return res.status(500).json({ error: "Error desconocido" });
  }
});

// 4. Publicaciones por categoría
router.get("/category/:categoryId", async (req, res) => {
  try {
    const token = await getValidToken();
    const { categoryId } = req.params;
    const limit = req.query.limit ?? 10;
    const offset = req.query.offset ?? 0;

    const { data } = await mlApi.get<CategoryResult>(`/sites/MLM/search`, {
      headers: authHeaders(token),
      params: { category: categoryId, limit, offset },
    });

    return res.json(data);
  } catch (error: unknown) {
    console.log(error);
    if (error instanceof Error) {
      return res.status(500).json({ error: error.message });
    }
    return res.status(500).json({ error: "Error desconocido" });
  }
});

export default router;
