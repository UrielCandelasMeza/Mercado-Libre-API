import { Router } from "express";
import { getValidToken } from "../lib/authToken";
import { type InitialTokenResponse } from "../../types.d";

import axios from "axios";

import Tokens from "../models/tokens";

const router = Router();

router.get("/token", async (_req, res) => {
  try {
    const token = await getValidToken();
    res.status(200).json({ message: "exito", access_token: token });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return res
        .status(500)
        .json({ error: `An error has ocurred: ${error.message}` });
    }
    console.log(error);
    return res.status(500).json("An unkwnown error has ocurred");
  }
});

router.get("/auth", (_req, res) => {
  const APP_ID = process.env.APP_ID ?? "";
  const REDIRECT_URI = process.env.REDIRECT_URI ?? "";

  const authUrl = `https://auth.mercadolibre.com.mx/authorization?response_type=code&client_id=${APP_ID}&redirect_uri=${REDIRECT_URI}`;

  return res.redirect(authUrl);
});

router.get("/callback", async (req, res) => {
  try {
    const code = req.query.code as string;

    if (!code) {
      return res.status(400).json({ error: "No se recibió el código" });
    }

    const { data } = await axios.post<InitialTokenResponse>(
      "https://api.mercadolibre.com/oauth/token",
      new URLSearchParams({
        grant_type: "authorization_code",
        client_id: process.env.APP_ID ?? "",
        client_secret: process.env.CLIENT_SECRET ?? "",
        code,
        redirect_uri: process.env.REDIRECT_URI ?? "",
      }),
      {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/x-www-form-urlencoded",
        },
      },
    );

    await Tokens.findOneAndUpdate(
      {},
      {
        access_token: data.access_token,
        refresh_token: data.refresh_token,
        expires_at: Date.now() + data.expires_in * 1000,
      },
      { upsert: true, returnDocument: "after" },
    );

    return res.json({ message: "Token guardado ✅" });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return res.status(500).json({ error: error.message });
    }
    return res.status(500).json({ error: "Error desconocido" });
  }
});

export default router;
