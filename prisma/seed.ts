import { UserTypes } from "../src/resources/usuarios/userType.constants";
import prisma from "../src/utils/getPrisma";

async function main() {
    await prisma.tipoUsuario.createMany({
    data: [
      { id: UserTypes.ADMIN, nome: "admin" },
      { id: UserTypes.CLIENT, nome: "client" },
    ],
    skipDuplicates: true,
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.dir(e, { depth: null });
    await prisma.$disconnect();
    process.exit(1);
  });
