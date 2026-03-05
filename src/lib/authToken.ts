import Tokens from "../models/tokens";
import axios from "axios";
import { type TokenResponse } from "../../types.d";

let memoryCache: any = null;

export const getValidToken = async () => {
  const MARGEN_SEGURIDAD = 60000; // 1 minuto de margen
  const now = Date.now();

  // 1. Intentar desde memoria
  if (memoryCache && memoryCache.expires_at > now + MARGEN_SEGURIDAD) {
    return memoryCache.access_token;
  }

  // 2. Buscar en Mongo
  let dbToken = await Tokens.findOne();

  // 3. Validar si necesita Refresh
  if (!dbToken || dbToken.expires_at <= now + MARGEN_SEGURIDAD) {
    console.log(
      "Token expirado o no encontrado en memoria. Haciendo refresh...",
    );

    const oldData = {
      appId: process.env.APP_ID ?? "",
      refreshToken: dbToken?.refresh_token ?? "",
      secretKey: process.env.CLIENT_SECRET ?? "",
    };

    console.log(oldData);
    const newData = await refreshMercadoLibreToken(
      oldData.appId,
      oldData.secretKey,
      oldData.refreshToken,
    );
    // Guardar / Actualizar en Mongo
    dbToken = await Tokens.findOneAndUpdate(
      {},
      {
        access_token: newData.access_token,
        refresh_token: newData.refresh_token,
        expires_at: now + newData.expires_in * 1000,
      },
      { upsert: true, returnDocument: "after" },
    );
  }

  // 4. Actualizar caché en memoria y devolver
  memoryCache = dbToken;
  return dbToken?.access_token;
};

export async function refreshMercadoLibreToken(
  appId: string,
  secretKey: string,
  refreshToken: string,
): Promise<TokenResponse> {
  try {
    const { data } = await axios.post<TokenResponse>(
      "https://api.mercadolibre.com/oauth/token",
      new URLSearchParams({
        grant_type: "refresh_token",
        client_id: appId,
        client_secret: secretKey,
        refresh_token: refreshToken,
      }),
      {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/x-www-form-urlencoded",
        },
      },
    );

    return data;
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.log(error);
      throw new Error("Error");
    }
    console.log(error);
    throw new Error("Error");
  }
}
