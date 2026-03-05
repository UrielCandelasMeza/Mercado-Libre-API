import mongoose from "mongoose";
import { type Token } from "../../types.d";

const tokensSchema = new mongoose.Schema<Token>({
  access_token: String,
  refresh_token: String,
  expires_at: Number,
});

const Tokens = mongoose.model("Tokens", tokensSchema);

export default Tokens;
