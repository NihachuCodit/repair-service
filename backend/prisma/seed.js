const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  await prisma.request.deleteMany();
  await prisma.user.deleteMany();

  const dispatcher = await prisma.user.create({
    data: {
      name: "Dispatcher",
      role: "dispatcher"
    }
  });

  const master1 = await prisma.user.create({
    data: {
      name: "Master One",
      role: "master"
    }
  });

  const master2 = await prisma.user.create({
    data: {
      name: "Master Two",
      role: "master"
    }
  });

  await prisma.request.createMany({
    data: [
      {
        clientName: "Ivan Ivanov",
        phone: "123456789",
        address: "Moscow",
        problemText: "Broken washing machine",
        status: "new"
      },
      {
        clientName: "Petr Petrov",
        phone: "987654321",
        address: "SPB",
        problemText: "Fridge not working",
        status: "new"
      }
    ]
  });

  console.log("Seed completed");
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });