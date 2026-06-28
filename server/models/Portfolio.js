import mongoose from 'mongoose';

const portfolioSchema = new mongoose.Schema(
    {
        slug: { type: String, required: true, unique: true },
        about: { type: mongoose.Schema.Types.Mixed, required: true },
        skills: { type: [mongoose.Schema.Types.Mixed], default: [] },
        projects: { type: [mongoose.Schema.Types.Mixed], default: [] },
        social: { type: mongoose.Schema.Types.Mixed, default: {} },
    },
    { timestamps: true }
);

const Portfolio = mongoose.models.Portfolio || mongoose.model('Portfolio', portfolioSchema);

/** API shape (matches old portfolio.json, no DB-only fields). */
export function toPublicPortfolio(doc) {
    if (!doc) return null;
    return {
        about: doc.about,
        skills: doc.skills ?? [],
        projects: doc.projects ?? [],
        social: doc.social ?? {},
    };
}

export default Portfolio;
