import { hash } from "@/utils/hash";
import { prisma } from "@/utils/prisma";
import { status } from "elysia";

export const UserService = {
  list: () => prisma.user.findMany(),

  get: async (id: number) => {
    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) throw status(404, "User not found");
    return user;
  },

  create: async (data: any) => {
    const exists = await prisma.user.findUnique({
      where: { email: data.email }
    });

    if (exists) throw status(400, "Email already exists");

    const hashed = await hash(data.password);

    return prisma.user.create({
      data: {
        email: data.email,
        name: data.name,
        password: hashed
      }
    });
  },

  update: async (id: number, data: any) => {
    return prisma.user.update({ where: { id }, data });
  },

  delete: async (id: number) => {
    await prisma.user.delete({ where: { id } });
    return true;
  }
};
