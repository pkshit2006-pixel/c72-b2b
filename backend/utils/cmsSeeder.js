const CmsPage = require("../models/CmsPage");

const defaultData = [
  {
    slug: "home",
    title: { en: "Home", mr: "मुख्यपृष्ठ" },
    seo: {
      title: { en: "LocalBoost - Empowering Local Business", mr: "LocalBoost - स्थानिक व्यवसायांना सक्षम करणे" },
      description: { en: "Digital Transformation For Every Local Business", mr: "प्रत्येक स्थानिक व्यवसायासाठी डिजिटल परिवर्तन" },
      keywords: { en: "local business, digital transformation, growth", mr: "स्थानिक व्यवसाय, डिजिटल परिवर्तन, वाढ" }
    },
    sections: [
      {
        sectionId: "hero_section",
        sectionType: "hero",
        title: { en: "Supercharge Your Local Business Digitally", mr: "तुमचा स्थानिक व्यवसाय डिजिटलरीत्या सुपरचार्ज करा" },
        subtitle: { en: "The all-in-one platform to take your local shop online, manage operations, and grow your revenue—without any technical skills.", mr: "तुमचे स्थानिक दुकान ऑनलाइन नेण्यासाठी, ऑपरेशन्स व्यवस्थापित करण्यासाठी आणि तुमची कमाई वाढवण्यासाठी सर्व-इन-वन प्लॅटफॉर्म—कोणत्याही तांत्रिक कौशल्याशिवाय." },
        order: 1,
        items: [
          { title: { en: "Vendors Active" }, value: "12k+" },
          { title: { en: "Growth Rate" }, value: "94%" },
          { title: { en: "Expert Support" }, value: "24/7" }
        ]
      },
      {
        sectionId: "stats_strip",
        sectionType: "stats_strip",
        order: 2,
        items: [
          { title: { en: "Customer Success" }, value: "97%" },
          { title: { en: "Faster Setup" }, value: "78%" },
          { title: { en: "Avg ROI" }, value: "3.5x" },
          { title: { en: "Market Opportunity" }, value: "$4.2T" }
        ]
      },
      {
        sectionId: "problem_section",
        sectionType: "grid_cards",
        title: { en: "Why local businesses struggle online", mr: "स्थानिक व्यवसाय ऑनलाइन का संघर्ष करतात" },
        order: 3,
        items: [
          { title: { en: "Zero Visibility" }, description: { en: "Missing out on thousands of nearby searches everyday." }, icon: "cloud_off" },
          { title: { en: "Tech Complexity" }, description: { en: "Website builders are too complicated and time-consuming." }, icon: "construction" },
          { title: { en: "Compliance Headaches" }, description: { en: "GST and legal requirements block digital entry." }, icon: "payments" },
          { title: { en: "Marketing Costs" }, description: { en: "Agencies charge too much with no guaranteed results." }, icon: "campaign" }
        ]
      }
    ]
  },
  {
    slug: "about",
    title: { en: "About Us", mr: "आमच्याबद्दल" },
    seo: {
      title: { en: "About LocalBoost", mr: "LocalBoost बद्दल" }
    },
    sections: [
      {
        sectionId: "about_hero",
        sectionType: "hero",
        title: { en: "Empowering Local Business", mr: "स्थानिक व्यवसायांना सक्षम करणे" },
        order: 1
      },
      {
        sectionId: "mission_vision",
        sectionType: "split_content",
        order: 2,
        items: [
          { title: { en: "Our Mission" }, description: { en: "Helping Local Businesses Thrive Digitally by removing technical barriers and providing accessible, expert-led digital solutions." } },
          { title: { en: "Our Vision" }, description: { en: "Digital Transformation For Every Local Business, creating a landscape where small shops can compete on a global scale." } }
        ]
      },
      {
        sectionId: "offerings",
        sectionType: "grid_cards",
        title: { en: "What We Offer" },
        order: 3,
        items: [
          { title: { en: "Website Creation" }, description: { en: "Custom, responsive websites." }, icon: "web" },
          { title: { en: "Branding" }, description: { en: "Professional logo design." }, icon: "palette" }
        ]
      }
    ]
  },
  {
    slug: "navbar",
    title: { en: "Main Navbar", mr: "मुख्य नॅव्हिगेशन" },
    sections: [
      {
        sectionId: "navbar_links",
        sectionType: "menu",
        items: [
          { title: { en: "Services", mr: "सेवा" }, link: "/services", order: 1 },
          { title: { en: "How It Works", mr: "हे कसे कार्य करते" }, link: "/how-it-works", order: 2 },
          { title: { en: "About", mr: "आमच्याबद्दल" }, link: "/about", order: 3 }
        ]
      }
    ]
  },
  {
    slug: "footer",
    title: { en: "Main Footer", mr: "मुख्य तळटीप" },
    sections: [
      {
        sectionId: "footer_links",
        sectionType: "menu",
        items: [
          { title: { en: "Privacy Policy", mr: "गोपनीयता धोरण" }, link: "/privacy", order: 1 },
          { title: { en: "Terms of Service", mr: "सेवा अटी" }, link: "/terms", order: 2 },
          { title: { en: "Support", mr: "सपोर्ट" }, link: "/support", order: 3 }
        ]
      }
    ]
  }
];

const seedCMS = async () => {
  try {
    const count = await CmsPage.countDocuments();
    if (count === 0) {
      console.log("Seeding initial CMS content...");
      await CmsPage.insertMany(defaultData);
      console.log("CMS content seeded successfully!");
    } else {
      console.log("CMS content already exists. Skipping seeding.");
    }
  } catch (err) {
    console.error("Error seeding CMS:", err);
  }
};

module.exports = seedCMS;
