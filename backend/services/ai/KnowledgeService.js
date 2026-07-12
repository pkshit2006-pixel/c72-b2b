const CmsPage = require("../../../models/CmsPage");
const Service = require("../../../models/Service");

/**
 * KnowledgeService.js
 * The retrieval layer for the AI Assistant. This simulates future RAG 
 * by providing static system knowledge (FAQs, Services, Pricing).
 */

exports.getGlobalKnowledgeBase = async () => {
    try {
        // Fetch published services
        const services = await Service.find({ visibility: "published" })
            .select("title shortDescription price duration")
            .lean();

        // Fetch "About" or "FAQ" CMS content
        const aboutPage = await CmsPage.findOne({ slug: "about", isPublished: true }).lean();

        return {
            platformName: "LocalBoost",
            servicesAvailable: services.map(s => ({
                title: s.title?.en,
                description: s.shortDescription?.en,
                price: `${s.price}`,
                duration: s.duration
            })),
            platformInfo: aboutPage ? aboutPage.sections : "Digital Services B2B Platform connecting vendors and customers."
        };
    } catch (error) {
        console.error("[KnowledgeService] Failed to retrieve knowledge:", error);
        return { error: "Knowledge base unavailable" };
    }
};
