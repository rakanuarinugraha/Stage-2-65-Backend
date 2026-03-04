import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
    // Bersihkan data
    await prisma.comment.deleteMany();
    await prisma.post.deleteMany();
    await prisma.category.deleteMany();
    await prisma.user.deleteMany();

    // Create User
    const user1 = await prisma.user.create({ data: { name: "Raka", email: "raka@mail.com" } });
    const user2 = await prisma.user.create({ data: { name: "Temmy", email: "temmy@mail.com" } });
    const user3 = await prisma.user.create({ data: { name: "Leon", email: "leon@mail.com" } });
    const user4 = await prisma.user.create({ data: { name: "Ollie", email: "ollie@mail.com" } });
    const user5 = await prisma.user.create({ data: { name: "Milky", email: "milkyjelek@mail.com" } });
    const user6 = await prisma.user.create({ data: { name: "Item", email: "item@mail.com" } });

    // Create category
    const catSports = await prisma.category.create({ data: { name: "Sports" } });
    const catGame = await prisma.category.create({ data: { name: "Gaming" } });
    const catTech = await prisma.category.create({ data: { name: "Technology" } });

    // Create Post
    const post1 = await prisma.post.create({
        data: { 
            title: "City to Win the League Title!", 
            content: "Arsenal Will not win EPL BELIEVE!", 
            authorId: user1.id, 
            categoryId: catSports.id 
        }
    });
    const post2 = await prisma.post.create({
        data: { 
            title: "Valorant Sucks & CS2 is KING!", 
            content: "Isi konten", 
            authorId: user1.id, 
            categoryId: catGame.id 
        }
    });
    const post3 = await prisma.post.create({
        data: { 
            title: "Learn JavaScript from WPU", 
            content: "Konten edukasi di channel Youtube WPU sangat membantu", 
            authorId: user2.id, 
            categoryId: catTech.id 
        }
    });
    const post4 = await prisma.post.create({
        data: { 
            title: "Max Verstappen is a GOD!", 
            content: "Max Verstappen Will be a World Champions yet again BELIEVE!", 
            authorId: user2.id, 
            categoryId: catSports.id 
        }
    });
    const post5 = await prisma.post.create({
        data: { 
            title: "Learning how to be a pilot in Microsoft FlighSim", 
            content: "Not a real pilot, yet in this game i feel like recreating 9/11 all over again", 
            authorId: user3.id, 
            categoryId: catGame.id 
        }
    });
    const post6 = await prisma.post.create({
        data: { 
            title: "Apple Sucks", 
            content: "Iphone 17 feels like it shouldn't be released", 
            authorId: user4.id, 
            categoryId: catTech.id 
        }
    });
    const post7 = await prisma.post.create({
        data: { 
            title: "Belajar Full Stack di DumbWays", 
            content: "Sangat Menyenangkan!", 
            authorId: user5.id, 
            categoryId: catTech.id 
        }
    });
    const post8 = await prisma.post.create({
        data: { 
            title: "I miss S1mple", 
            content: "I miss prime S1mple in CS pro scene", 
            authorId: user5.id, 
            categoryId: catGame.id 
        }
    });
    const post9 = await prisma.post.create({
        data: { 
            title: "HAALAND", 
            content: "Erling Haaland is a Robot", 
            authorId: user5.id, 
            categoryId: catSports.id 
        }
    });
    const post10 = await prisma.post.create({
        data: { 
            title: "GTA VI DELAYED AGAIN!!!!", 
            content: "Rockstar decided to delay the release of GTA VI YET AGAIN", 
            authorId: user6.id, 
            categoryId: catGame.id 
        }
    });

    // 3. Create Comments
    const allPosts = [
        { posts: [post1, post4, post9], count: 12 },
        { posts: [post2, post5, post8, post10], count: 5 },
        { posts: [post3, post6, post7], count: 3 }
    ];

    const commentsData = allPosts.flatMap(({ posts, count }) => 
        posts.flatMap((post) => 
            Array.from({ length: count }).map((_, i) => ({
                content: `Komentar di ${post.title} ke-${i + 1}`,
                postId: post.id
            }))
        )
    );

    await prisma.comment.createMany({ data: commentsData });

    console.log("Seeding Checkpoint 2 Berhasil!");
};

main().catch(e => console.error(e)).finally(() => prisma.$disconnect());
