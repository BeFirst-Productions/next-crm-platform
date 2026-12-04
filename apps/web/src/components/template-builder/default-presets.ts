import { CustomProposalTemplate, TemplateSection } from "./types";
import { resolveCategoryTemplate } from "@/components/proposal/category-templates";

export function generateDefaultTemplate(categoryId: string, categoryName: string): CustomProposalTemplate {
  const isWebCategory =
    categoryName.toLowerCase().includes("web") ||
    categoryId.toLowerCase().includes("web") ||
    categoryName.toLowerCase().includes("site");

  if (isWebCategory) {
    const webSections: TemplateSection[] = [
      // 1. Cover Page (Reference Page 1)
      {
        id: "sec-web-cover",
        type: "web_cover",
        title: "Web Developing Proposal",
        subtitle: "Prepared for: {{companyName}}",
        enabled: true,
        overline: "A Division of BeFirst Media Productions",
        brandName: "Next Media",
        badgeText: "Web Developing Proposal",
      },
      // 2. About Next Media & Our Services (Reference Page 2)
      {
        id: "sec-web-about-services",
        type: "web_about_services",
        title: "About Next Media & Our Services",
        subtitle: "Dubai-based creative and digital solutions company",
        enabled: true,
        aboutText1:
          "Next Media is a Dubai-based creative and digital solutions company and a division of BeFirst Media Productions.",
        aboutText2:
          "We provide businesses with integrated digital solutions covering website development, digital marketing, branding, media production and creative services. Our approach combines strategy, creativity and technology to create digital solutions aligned with each client's business objectives.",
        aboutImageUrl: "/proposal-about-desk.jpg",
        servicesList: [
          "Website Design & Development",
          "Digital Marketing",
          "Social Media Management",
          "Video Production",
          "Photography & Videography",
          "SEO",
          "Branding & Creative Design",
          "Business Digital Solutions",
        ],
      },
      // 3. Project Overview & Process (Reference Page 3)
      {
        id: "sec-web-project-overview",
        type: "web_project_overview",
        title: "Project Over View",
        subtitle: "Based on the selected package, Next Media will design and develop a professional website for: {{companyName}}",
        enabled: true,
        description:
          "Based on the selected package, Next Media will design and develop a professional website for: {{companyName}}",
        objectives: [
          "Establish a professional online presence",
          "Present the company's services/products",
          "Improve customer experience",
          "Generate enquiries and leads",
          "Provide mobile-friendly access",
          "Build trust and credibility",
          "Support the client's digital growth",
        ],
        processSteps: [
          { stepNumber: "01", title: "Plan", iconType: "plan" },
          { stepNumber: "02", title: "Design", iconType: "design" },
          { stepNumber: "03", title: "Develop", iconType: "develop" },
          { stepNumber: "04", title: "Launch", iconType: "launch" },
          { stepNumber: "05", title: "Test", iconType: "test" },
        ],
      },
      // 4. Selected Package & Scope of Work (Reference Page 4)
      {
        id: "sec-web-package-scope",
        type: "web_package_scope",
        title: "Selected Package & Scope of Work",
        subtitle: "This should be the dynamic CRM-generated page.",
        enabled: true,
        packageScopeRows: [
          { scope: "Responsive Development", included: "✓" },
          { scope: "Website Design", included: "✓" },
          { scope: "Number of Pages", included: "[X]" },
          { scope: "Admin/CMS", included: "[Yes/No]" },
          { scope: "Contact Form", included: "[Yes/No]" },
          { scope: "WhatsApp Integration", included: "[Yes/No]" },
          { scope: "Social Media Integration", included: "[Yes/No]" },
          { scope: "Basic SEO Setup", included: "[Yes/No]" },
          { scope: "Domain", included: "[Included/Not Included]" },
          { scope: "Hosting", included: "[Included/Not Included]" },
          { scope: "Business Email", included: "[X]" },
          { scope: "SSL", included: "[Included/Not Included]" },
          { scope: "Maintenance", included: "[X]" },
        ],
        packageSpecificPages: [
          "Home",
          "About Us",
          "Services",
          "Service Details",
          "Contact",
          "Blog",
        ],
      },
      // 5. Development & Delivery (Reference Page 5)
      {
        id: "sec-web-dev-delivery",
        type: "web_development_delivery",
        title: "Development & Delivery",
        subtitle: "Estimated Timeline [{{expectedDeliveryDate}}]",
        enabled: true,
        stages: [
          {
            id: "st-1",
            stageNumber: "1",
            title: "Requirement & Planning",
            description: "Understanding the business, target audience and website requirements.",
          },
          {
            id: "st-2",
            stageNumber: "2",
            title: "UI/UX Design",
            description: "Creating the website structure and visual design according to the client's brand.",
          },
          {
            id: "st-3",
            stageNumber: "3",
            title: "Development",
            description: "Converting the approved design into a functional responsive website.",
          },
          {
            id: "st-4",
            stageNumber: "4",
            title: "Testing",
            description: "Testing the website across major browsers, devices and screen sizes.",
          },
          {
            id: "st-5",
            stageNumber: "5",
            title: "Final Review",
            description: "Client review and final corrections within the agreed scope.",
          },
          {
            id: "st-6",
            stageNumber: "6",
            title: "Launch",
            description: "Deployment of the completed website after final approval and payment.",
          },
        ],
        timelineConditions: [
          "Project confirmation",
          "Initial payment",
          "Required content/materials",
          "Approvals",
        ],
      },
    ];

    return {
      id: `template-${categoryId}`,
      categoryId,
      categoryName,
      version: 2,
      lastModified: new Date().toISOString(),
      sections: webSections,
      theme: {
        primaryColor: "#0070f3",
        accentColor: "#00a3ff",
        darkBackground: "#071630",
      },
    };
  }

  const legacy = resolveCategoryTemplate(categoryName);

  const sections: TemplateSection[] = [
    // 1. Cover
    {
      id: "sec-cover",
      type: "cover",
      title: legacy.coverTagline,
      subtitle: `Prepared exclusively for {{clientName}}`,
      enabled: true,
      overline: "A DIVISION OF",
      brandName: "BEFIRST MEDIA PRODUCTIONS",
      tagline: legacy.coverTagline,
      badgeText: legacy.badgeText,
    },
    // 2. Executive Summary
    {
      id: "sec-summary",
      type: "executive_summary",
      title: legacy.projectOverviewTitle,
      subtitle: `Commercial specification for {{companyName}}`,
      enabled: true,
      description: legacy.introText,
      objectives: [...legacy.projectObjectives],
    },
    // 3. Package Specification & Included Features (Dynamic from DB)
    {
      id: "sec-package",
      type: "package_specification",
      title: "PACKAGE SPECIFICATION & INCLUSIONS",
      subtitle: `Official scope points for {{packageName}} ({{packagePrice}})`,
      enabled: true,
      packageBadgeText: "PRIMARY CONTRACTED PACKAGE",
      packageHighlight: "Enterprise Grade Solution Architecture",
      showPackageFeatures: true,
    },
    // 4. Scope Matrix
    {
      id: "sec-scope",
      type: "scope_matrix",
      title: "SCOPE OF WORK & DELIVERABLES",
      subtitle: `Core ${legacy.categoryName} package inclusions`,
      enabled: true,
      scopeRows: legacy.scopeColumns.map((col, idx) => ({
        id: `row-${idx + 1}`,
        deliverable: col.name,
        status: col.status,
        notes: "Included in standard delivery",
      })),
    },
    // 5. Deliverables & Modules
    {
      id: "sec-deliverables",
      type: "deliverables_grid",
      title: legacy.includedDeliverablesTitle,
      subtitle: legacy.includedDeliverablesSubtitle,
      enabled: true,
      deliverableItems: legacy.includedDeliverables.map((item, idx) => ({
        id: `deliv-${idx + 1}`,
        title: item.replace(/^•\s*/, ""),
        description: "Full professional implementation within approved scope.",
      })),
    },
    // 6. Methodology & Stages
    {
      id: "sec-methodology",
      type: "methodology",
      title: legacy.methodologyTitle,
      subtitle: legacy.methodologyDesc,
      enabled: true,
      stages: legacy.processStages6.map((st, idx) => ({
        id: `stage-${idx + 1}`,
        stageNumber: st.num,
        title: st.title,
        description: st.desc,
      })),
    },
    // 7. Technologies & Infrastructure
    {
      id: "sec-tech",
      type: "tech_stack",
      title: legacy.technologiesTitle,
      subtitle: "Enterprise grade architecture & cloud deployment",
      enabled: true,
      technologies: [...legacy.technologies],
      infrastructureItems: [...legacy.infrastructureItems],
    },
    // 8. Custom Add-ons Breakdown (Dynamic from DB fields)
    {
      id: "sec-addons",
      type: "addons_breakdown",
      title: "CUSTOM ADD-ONS & ENHANCEMENTS",
      subtitle: `Optional modules selected for {{companyName}}`,
      enabled: true,
      showAddonsBreakdown: true,
      addonsTableStyle: "cards",
      emptyAddonsMessage: "No additional add-ons selected. All essential capabilities are fully bundled within {{packageName}}.",
    },
    // 9. Commercials & Milestones
    {
      id: "sec-commercials",
      type: "pricing_commercials",
      title: "INVESTMENT & PAYMENT TERMS",
      subtitle: `Selected {{packageName}} Commercial Structure`,
      enabled: true,
      pricingMode: "auto",
      vatPercentage: 5,
      showMilestones: true,
      showVatRow: true,
      commercialNotes: "Terms apply according to the approved quotation and milestone deliveries.",
      paymentMilestones: [
        { percent: 50, label: "50% — Project Confirmation & Mobilisation" },
        { percent: 30, label: "30% — Prototype & Milestone Review" },
        { percent: 20, label: "20% — Final Delivery & Handover" },
      ],
    },
    // 8. Maintenance & Support SLA
    {
      id: "sec-support",
      type: "support_sla",
      title: legacy.supportScopeTitle,
      subtitle: "Post-delivery warranty & service level agreement",
      enabled: true,
      supportDesc: legacy.supportScopeDesc,
      supportInclusions: [
        "30 Days post-launch technical warranty",
        "Bug fixes and security patches",
        "CMS operation & administration walkthrough",
        "Email and WhatsApp priority assistance",
      ],
      supportExclusions: [...legacy.supportExclusions],
    },
    // 9. Security & Legal Terms
    {
      id: "sec-security",
      type: "security_terms",
      title: legacy.securityTitle,
      subtitle: "Commercial copyright, confidentiality & data protection",
      enabled: true,
      securityPoints: [...legacy.securityPoints],
      thirdPartyServices: [...legacy.thirdPartyServices],
    },
    // 10. Authorised Signatures
    {
      id: "sec-signatures",
      type: "signatures",
      title: "AUTHORISATION & ACCEPTANCE",
      subtitle: "Mutual execution of proposal terms",
      enabled: true,
      authorisedRepresentative: "Next Media / BeFirst Media Productions",
      signatureTerms:
        "By signing below, the parties confirm acceptance of the scope of work, investment terms, and schedule outlined in this proposal.",
    },
  ];

  return {
    id: `template-${categoryId}`,
    categoryId,
    categoryName,
    version: 1,
    lastModified: new Date().toISOString(),
    sections,
    theme: {
      primaryColor: "#00a3ff",
      accentColor: "#38bdf8",
      darkBackground: "#030812",
    },
  };
}
