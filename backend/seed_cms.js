require("dotenv").config({ path: "./.env" });
const mongoose = require("mongoose");
const CmsPage = require("./models/CmsPage");

const seedData = [
  {
    slug: "global",
    title: { en: "Global Settings", mr: "जागतिक सेटिंग्ज" },
    sections: [
      {
        sectionId: "navbar",
        sectionType: "Navbar",
        title: { en: "LocalBoost", mr: "लोकल बूस्ट" },
        items: [
          { isActive: true, link: "/services", title: { en: "Services", mr: "सेवा" } },
          { isActive: true, link: "/how-it-works", title: { en: "How It Works", mr: "कसे काम करते" } },
          { isActive: true, link: "/about", title: { en: "About Us", mr: "आमच्याबद्दल" } }
        ]
      },
      {
        sectionId: "footer",
        sectionType: "Footer",
        title: { en: "LocalBoost", mr: "लोकल बूस्ट" },
        items: [
          { isActive: true, link: "#", title: { en: "Privacy Policy", mr: "गोपनीयता धोरण" } },
          { isActive: true, link: "#", title: { en: "Terms of Service", mr: "सेवा अटी" } },
          { isActive: true, link: "#", title: { en: "Cookie Policy", mr: "कुकी धोरण" } },
          { isActive: true, link: "#", title: { en: "Support", mr: "सपोर्ट" } }
        ]
      }
    ]
  },
  {
    slug: "home",
    title: { en: "Homepage", mr: "मुख्यपृष्ठ" },
    seo: {
      title: { en: "LocalBoost - Empowering Local Businesses", mr: "लोकल बूस्ट - स्थानिक व्यवसायांचे सक्षमीकरण" },
      description: { en: "Grow your business with our digital platform.", mr: "आमच्या डिजिटल प्लॅटफॉर्मवर आपला व्यवसाय वाढवा." },
    },
    sections: [
      {
        sectionId: "hero",
        sectionType: "Hero",
        title: { en: "Take Your Local Business to the Next Level", mr: "तुमचा व्यवसाय पुढील स्तरावर न्या" },
        subtitle: { en: "The all-in-one platform to digitize, grow, and manage your business from anywhere.", mr: "डिजिटल व्यवसाय वाढवण्यासाठी आणि व्यवस्थापित करण्यासाठी परिपूर्ण प्लॅटफॉर्म." },
        badge: { en: "Digital Business Platform", mr: "डिजिटल व्यवसाय प्लॅटफॉर्म" }
      },
      {
        sectionId: "cta",
        sectionType: "CTA",
        title: { en: "Ready to Transform Your Business?", mr: "व्यवसाय बदलण्यासाठी तयार आहात?" },
        subtitle: { en: "Join thousands of businesses scaling with LocalBoost.", mr: "लोकल बूस्ट वापरणाऱ्या हजारो व्यवसायांमध्ये सामील व्हा." }
      },
      {
        sectionId: "services",
        sectionType: "Services",
        title: { en: "Everything You Need to Grow", mr: "वाढीसाठी आवश्यक असलेली प्रत्येक गोष्ट" }
      }
    ]
  },
  {
    slug: "about",
    title: { en: "About Us", mr: "आमच्याबद्दल" },
    seo: {
      title: { en: "About LocalBoost", mr: "लोकल बूस्ट बद्दल" }
    },
    sections: [
      {
        sectionId: "hero",
        sectionType: "Hero",
        title: { en: "Empowering Local Economies", mr: "स्थानिक अर्थव्यवस्थांचे सक्षमीकरण" },
        subtitle: { en: "We are bridging the digital divide for small and medium businesses.", mr: "आम्ही छोट्या आणि मध्यम व्यवसायांसाठी डिजिटल दुवा जोडत आहोत." }
      },
      {
        sectionId: "mission",
        sectionType: "Text",
        title: { en: "Our Mission", mr: "आमचे ध्येय" },
        description: { en: "To make digital transformation accessible to every business.", mr: "प्रत्येक व्यवसायाला डिजिटल परिवर्तन सुलभ करणे." }
      },
      {
        sectionId: "vision",
        sectionType: "Text",
        title: { en: "Our Vision", mr: "आमचा दृष्टिकोन" },
        description: { en: "A world where local businesses thrive globally.", mr: "स्थानिक व्यवसाय जागतिक स्तरावर भरभराट करणारे जग." }
      }
    ]
  },
  {
    slug: "how-it-works",
    title: { en: "How It Works", mr: "कसे काम करते" },
    seo: {
      title: { en: "How It Works - LocalBoost", mr: "कसे काम करते - लोकल बूस्ट" }
    },
    sections: [
      {
        sectionId: "hero",
        sectionType: "Hero",
        title: { en: "Simple Steps to Digital Success", mr: "डिजिटल यशासाठी सोप्या पायऱ्या" },
        subtitle: { en: "We've streamlined the process of digitizing your business.", mr: "आम्ही आपला व्यवसाय डिजिटल करण्याची प्रक्रिया सोपी केली आहे." }
      },
      {
        sectionId: "steps",
        sectionType: "Steps",
        step1Title: { en: "Register Your Business", mr: "तुमच्या व्यवसायाची नोंदणी करा" },
        step1Desc: { en: "Fill out a simple form with your basic details.", mr: "साधा फॉर्म भरून माहिती द्या." }
      }
    ]
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB.");

    for (const data of seedData) {
      await CmsPage.findOneAndUpdate(
        { slug: data.slug },
        data,
        { upsert: true, new: true }
      );
      console.log(`Seeded: ${data.slug}`);
    }

    console.log("CMS Data Seeding Complete.");
    process.exit(0);
  } catch (err) {
    console.error("Seeding failed:", err);
    process.exit(1);
  }
}

seed();
