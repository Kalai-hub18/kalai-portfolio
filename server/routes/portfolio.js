import express from 'express';
import Portfolio, { toPublicPortfolio } from '../models/Portfolio.js';

const router = express.Router();

async function getPayload(res) {
    const doc = await Portfolio.findOne({ slug: 'main' }).lean();
    const payload = toPublicPortfolio(doc);
    if (!payload) {
        res.status(404).json({ error: 'No portfolio data. Run npm run seed in server/.' });
        return null;
    }
    return payload;
}

router.get('/', async (req, res) => {
    try {
        const data = await getPayload(res);
        if (data) res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to load portfolio data' });
    }
});

router.get('/about', async (req, res) => {
    try {
        const data = await getPayload(res);
        if (data) res.json(data.about);
    } catch (error) {
        res.status(500).json({ error: 'Failed to load about data' });
    }
});

router.get('/skills', async (req, res) => {
    try {
        const data = await getPayload(res);
        if (data) res.json(data.skills);
    } catch (error) {
        res.status(500).json({ error: 'Failed to load skills data' });
    }
});

router.get('/projects', async (req, res) => {
    try {
        const data = await getPayload(res);
        if (data) res.json(data.projects);
    } catch (error) {
        res.status(500).json({ error: 'Failed to load projects data' });
    }
});

router.get('/social', async (req, res) => {
    try {
        const data = await getPayload(res);
        if (data) res.json(data.social);
    } catch (error) {
        res.status(500).json({ error: 'Failed to load social data' });
    }
});

export default router;
