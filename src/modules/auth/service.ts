import { prisma } from '@/utils/prisma'
import { hash, verify } from "../../utils/hash";
import { signJWT } from "../../utils/jwt";
import { status } from "elysia";

export const AuthService = {
  register: async ({ email, name, password }) => {
    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) throw status(400, "Email already exists");

    const hashed = await hash(password);
    const user = await prisma.user.create({
      data: { email, name, password: hashed }
    });

    const token = signJWT({ id: user.id });
    return { user, token };
  },

  login: async ({ email, password }) => {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw status(400, "Invalid credentials");

    const valid = await verify(password, user.password);
    if (!valid) throw status(400, "Invalid credentials");

    const token = signJWT({ id: user.id });
    return { user, token };
  }
};
