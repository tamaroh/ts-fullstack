import { prisma } from "./lib/prisma.js";

async function checkHealth () {
  return await prisma.user.findMany();
}

export default checkHealth;
