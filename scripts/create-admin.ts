import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();


async function main() {

  const hashedPassword = await bcrypt.hash(
    "YourAdminPassword123",
    10
  );


  await prisma.user.create({
    data: {
      fullName: "Royal Zahra Admin",
      email: "supportroyalzahra@gmail.com",
      password: hashedPassword,
      role: "ADMIN",
    },
  });


  console.log("Admin created");
}


main()
.catch(console.error)
.finally(async () => {
  await prisma.$disconnect();
});