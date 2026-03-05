export interface InitialTokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  scope: string;
  user_id: number;
  refresh_token: string;
}

export interface Token {
  access_token: string;
  refresh_token: string;
  expires_at: number;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  scope: string;
  user_id: number;
  refresh_token: string;
}

export interface Seller {
  id: number;
  nickname: string;
  email: string;
  points: number;
  registration_date: string;
  seller_reputation: {
    level_id: string;
    power_seller_status: string;
    transactions: {
      completed: number;
      cancelled: number;
      total: number;
    };
  };
}

export interface Order {
  id: number;
  status: string;
  date_created: string;
  date_closed: string;
  buyer: { id: number; nickname: string };
  seller: { id: number; nickname: string };
  order_items: {
    item: { id: string; title: string };
    quantity: number;
    unit_price: number;
  }[];
  total_amount: number;
  payments: { status: string; transaction_amount: number }[];
}

export interface Publication {
  id: string;
  title: string;
  price: number;
  currency_id: string;
  available_quantity: number;
  sold_quantity: number;
  condition: string;
  status: string;
  category_id: string;
  thumbnail: string;
  permalink: string;
  seller_id: number;
  shipping: { free_shipping: boolean };
}

export interface CategoryResult {
  results: Publication[];
  paging: { total: number; offset: number; limit: number };
}
