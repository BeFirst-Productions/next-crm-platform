/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@next-digital-crm/shared-types"],
  async headers() {
    return [
      {
        source: "/templates/Next_Digital_CRM_Lead_Template.xlsx",
        headers: [
          {
            key: "Content-Disposition",
            value: 'attachment; filename="Next_Digital_CRM_Lead_Template.xlsx"',
          },
          {
            key: "Content-Type",
            value: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          },
        ],
      },
      {
        source: "/templates/Next_Digital_CRM_Lead_Template.csv",
        headers: [
          {
            key: "Content-Disposition",
            value: 'attachment; filename="Next_Digital_CRM_Lead_Template.csv"',
          },
          {
            key: "Content-Type",
            value: "text/csv; charset=utf-8",
          },
        ],
      },
      {
        source: "/templates/Next_Digital_CRM_Lead_Template.doc",
        headers: [
          {
            key: "Content-Disposition",
            value: 'attachment; filename="Next_Digital_CRM_Lead_Template.doc"',
          },
          {
            key: "Content-Type",
            value: "application/msword",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
