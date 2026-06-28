import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Portfolio from '../models/Portfolio.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const portfolioJsonPath = path.join(__dirname, '..', 'models', 'portfolio.json');
const portfolioJson = JSON.parse(fs.readFileSync(portfolioJsonPath, 'utf8'));

async function seed() {
    const uri = process.env.MONGO_URI || process.env.MONGODB_URI;
    if (!uri) {
        console.error('Missing MONGO_URI or MONGODB_URI in server/.env');
        process.exit(1);
    }

    try {
        await mongoose.connect(uri);
        console.log('db connected');

        const doc = {
            slug: 'main',
            about: portfolioJson.about,
            skills: portfolioJson.skills,
            projects: portfolioJson.projects,
            social: portfolioJson.social || {},
        };

        await Portfolio.findOneAndUpdate({ slug: 'main' }, doc, {
            upsert: true,
            new: true,
            setDefaultsOnInsert: true,
        });

        console.log('Portfolio seed done (slug: main)');
    } catch (err) {
        console.error('Seed failed:', err.message);
        process.exit(1);
    } finally {
        await mongoose.disconnect();
        console.log('disconnected');
    }
}

seed();
