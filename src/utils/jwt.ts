import jwt from "jsonwebtoken";

const SECRET = Bun.env.JWT_SECRET!;

export const signJWT = (payload: any) =>
  jwt.sign(payload, SECRET, { expiresIn: "7d" });

export const verifyJWT = (token: string) =>
  jwt.verify(token, SECRET);
