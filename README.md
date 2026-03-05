# Mercado Libre API 🛒

REST API built with **Express** + **TypeScript** + **MongoDB** that integrates with the MercadoLibre OAuth 2.0 flow and handles automatic token refresh.

## Tech Stack

- **Runtime:** Bun
- **Framework:** Express
- **Language:** TypeScript
- **Database:** MongoDB + Mongoose
- **HTTP Client:** Axios

---

## Prerequisites

- [Bun](https://bun.sh) installed
- MongoDB running locally (`mongodb://localhost:27017`)
- A MercadoLibre Developer account with an app created at [developers.mercadolibre.com](https://developers.mercadolibre.com)

---

## Installation

```bash
bun install
```

---

## Environment Variables

Create a `.env` file in the root of the project:

```env
APP_ID=your_app_id
CLIENT_SECRET=your_client_secret
REDIRECT_URI=https://your-domain.com/api/auth/callback
MONGO_URI=mongodb://localhost:27017/mercadolibre
PORT=3000
```

> ⚠️ The `REDIRECT_URI` must match **exactly** what is registered in your MercadoLibre app settings.

---

## Running the project

```bash
bun run index.ts
```

---

## Project Structure

```
├── src/
│   ├── models/
│   │   └── Tokens.ts          # Mongoose token model
│   ├── libs/
│   │   ├── auth.lib.ts        # refreshMercadoLibreToken()
│   │   └── token.lib.ts       # getValidToken() with memory cache
│   └── routes/
│       ├── auth.routes.ts     # OAuth flow routes
│       └── mercadolibre.routes.ts  # ML API routes
├── index.ts
├── types.d.ts
└── tsconfig.json
```

---

## Authentication Flow

This project uses the **OAuth 2.0 Authorization Code** flow.

### Step 1 — Authorize

Open this in your browser to start the OAuth flow:

```
GET /api/auth/auth
```

This redirects you to MercadoLibre's login page.

### Step 2 — Callback

After login, MercadoLibre redirects back to:

```
GET /api/auth/callback?code=TG-XXXXXXX
```

The server automatically exchanges the code for tokens and saves them to MongoDB.

> ⚠️ Authorization codes expire in **10 minutes** and are **single use**.

---

## Token Management

Tokens are stored in MongoDB and cached in memory. The `getValidToken()` function handles automatic refresh:

1. Checks memory cache first
2. Falls back to MongoDB
3. If expired, calls the MercadoLibre refresh endpoint
4. Updates both MongoDB and memory cache

Tokens are refreshed with a **1 minute safety margin** before expiration.

---

## API Endpoints

### Auth

| Method | Route                | Description                            |
| ------ | -------------------- | -------------------------------------- |
| `GET`  | `/api/auth/auth`     | Redirects to MercadoLibre login        |
| `GET`  | `/api/auth/callback` | Handles OAuth callback and saves token |

### MercadoLibre

| Method | Route                          | Description                  |
| ------ | ------------------------------ | ---------------------------- |
| `GET`  | `/api/ml/seller/:sellerId`     | Get seller info by ID        |
| `GET`  | `/api/ml/order/:orderId`       | Get order/sale detail        |
| `GET`  | `/api/ml/publication/:itemId`  | Get publication detail       |
| `GET`  | `/api/ml/category/:categoryId` | Get publications by category |

### Query Params — Category Search

| Param    | Default | Description       |
| -------- | ------- | ----------------- |
| `limit`  | `10`    | Number of results |
| `offset` | `0`     | Pagination offset |

**Example:**

```
GET /api/ml/category/MLM1055?limit=20&offset=0
```

---

## MercadoLibre Site IDs

| Country   | Site ID |
| --------- | ------- |
| Mexico    | `MLM`   |
| Argentina | `MLA`   |
| Brazil    | `MLB`   |
| Chile     | `MLC`   |
| Colombia  | `MCO`   |

---

## License

MIT
