import { prisma } from "./lib/prisma";

async function checkHealth () {
  return await prisma.user.findMany();
}

export default checkHealth;
