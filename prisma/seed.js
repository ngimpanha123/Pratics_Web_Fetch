import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

const users = [
  {
    name: "Yann Vanneth",
    class: "Siem Reap",
    email: "yannvanneth.27@gmail.com",
    enrollDate: new Date(),
    phone: "123-456-7890",
    status: "Active",
  },
  {
    name: "Lory Aya",
    class: "Siem Reap",
    email: "loryaya@gmail.com",
    enrollDate: new Date(),
    phone: "123-456-7890",
    status: "Inactive",
  },
  {
    name: "Kim Heang",
    class: "Siem Reap",
    email: "kimheang@gmail.com",
    enrollDate: new Date(),
    phone: "123-456-7890",
    status: "Active",
  },
];

const addUser = async () => {
  for (const u of users) {
    await prisma.student.create({
      data: u,
    });
  }

  console.log("✅ Seed data inserted");
};

addUser()
  .catch((e) => {
    console.error("Error seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });