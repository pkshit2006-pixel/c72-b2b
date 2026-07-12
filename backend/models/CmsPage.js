const mongoose = require("mongoose");

const LocalizedStringSchema = new mongoose.Schema({
  en: { type: String, default: "" },
  mr: { type: String, default: "" }
}, { _id: false });

const SectionItemSchema = new mongoose.Schema({
  title: { type: LocalizedStringSchema, default: {} },
  description: { type: LocalizedStringSchema, default: {} },
  value: { type: String, default: "" },
  icon: { type: String, default: "" },
  image: { type: String, default: "" },
  link: { type: String, default: "" },
  order: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true }
});

const SectionSchema = new mongoose.Schema({
  sectionId: { type: String, required: true },
  sectionType: { type: String, required: true },
  title: { type: LocalizedStringSchema, default: {} },
  subtitle: { type: LocalizedStringSchema, default: {} },
  isActive: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
  settings: { type: Map, of: mongoose.Schema.Types.Mixed, default: {} },
  items: [SectionItemSchema]
});

const CmsPageSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true, index: true },
  title: { type: LocalizedStringSchema, required: true },
  seo: {
    title: { type: LocalizedStringSchema, default: {} },
    description: { type: LocalizedStringSchema, default: {} },
    keywords: { type: LocalizedStringSchema, default: {} },
    ogImage: { type: String, default: "" },
    canonicalUrl: { type: String, default: "" },
    robots: { type: String, default: "index, follow" }
  },
  sections: [SectionSchema],
  isPublished: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model("CmsPage", CmsPageSchema);
