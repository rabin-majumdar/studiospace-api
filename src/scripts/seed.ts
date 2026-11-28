import { connectDB, getDB } from "../config/db";
import { Studio } from "../modules/studio/studio.types";
import { SEED_HOSTS, SEED_STUDIOS } from "./seed.data";
import { IMAGES, pick } from "./seed.images";

const DAY_MS = 24 * 60 * 60 * 1000;

const run = async () => {
    await connectDB();
    const studios = getDB().collection<Studio>("studios");
    const hostEmails = SEED_HOSTS.map((host) => host.email);
    const removed = await studios.deleteMany({ ownerEmail: { $in: hostEmails } });

    const now = Date.now();

    const docs: Studio[] = SEED_STUDIOS.map((seed, index) => {
        const host = SEED_HOSTS[seed.host];
        const [imageUrl, ...gallery] = pick(IMAGES[seed.pool], seed.imageStart, 4);

        const reviews = seed.reviews.map(([reviewerName, rating, comment, date]) => ({
            reviewerName,
            rating,
            comment,
            createdAt: new Date(date),
        }));

        const average = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
        const createdAt = new Date(now - index * 2 * DAY_MS);

        return {
            title: seed.title,
            category: seed.category,
            hourlyRate: seed.hourlyRate,
            securityDeposit: seed.securityDeposit,
            maxCapacity: seed.maxCapacity,
            location: seed.location,
            imageUrl,
            gallery,
            amenities: seed.amenities,
            description: seed.description,
            ownerEmail: host.email,
            ownerName: host.name,
            rating: Math.round(average * 10) / 10,
            reviewCount: reviews.length,
            reviews,
            createdAt,
            updatedAt: createdAt,
        };
    });

    const result = await studios.insertMany(docs);
    console.log(`Removed ${removed.deletedCount} old seed studios, inserted ${result.insertedCount} new ones.`);
};

run()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error("Seeding failed:", error);
        process.exit(1);
    });