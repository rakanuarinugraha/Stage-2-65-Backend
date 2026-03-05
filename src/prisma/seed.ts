// Gunakan import standar ini agar tidak error path-nya
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    console.log("Cleaning up database...");
    await prisma.order.deleteMany();
    await prisma.product.deleteMany();
    await prisma.user.deleteMany();

    console.log("Seeding data...");

    // 1. Create Users (Gunakan create biasa supaya kita bisa ambil ID-nya)
    const alice = await prisma.user.create({ data: { name: "Alice", email: "alice@gmail.com", points: 10000 } });
    const ayu = await prisma.user.create({ data: { name: "Ayu", email: "ayu@gmail.com", points: 5000 } });
    const andini = await prisma.user.create({ data: { name: "Andini", email: "andini@gmail.com", points: 0 } });

    // 2. Create Products
    const keyboard = await prisma.product.create({ data: { name: "Keyboard", price: 350_000, stock: 10, description: "Mechanical keyboard" } });
    const mouse = await prisma.product.create({ data: { name: "Mouse", price: 30_000, stock: 15, description: "Gaming mouse" } });
    const monitor = await prisma.product.create({ data: { name: "Monitor", price: 700_000, stock: 20, description: "LED Monitor 24 inch" } });
    const laptop = await prisma.product.create({ data: { name: "Laptop", price: 8_050_000, stock: 5, description: "Workstation laptop" } });

    // 3. Create Orders (Sekarang kita pakai ID asli hasil create di atas)
    await prisma.order.createMany({
        data: [
            { userId: alice.id, productId: keyboard.id, quantity: 2, totalAmount: 700_000 },
            { userId: alice.id, productId: mouse.id, quantity: 1, totalAmount: 30_000 },
            { userId: ayu.id, productId: monitor.id, quantity: 1, totalAmount: 700_000 },
            { userId: andini.id, productId: laptop.id, quantity: 1, totalAmount: 8_050_000 },
        ]
    });
}

main()
    .then(() => console.log("Seeding completed successfully!"))
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
