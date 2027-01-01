// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    'intro',
    'resume',
    {
      type: 'category',
      label: 'Writing Samples',
      link: {
        type: 'generated-index',
        title: 'Writing Samples',
        description:
          'Selected documentation portals, CLI guides, end-user manuals, SOPs, and taxonomy proposals.',
        slug: '/samples',
      },
      items: [
        'samples/enterprise-docs',
        'samples/developer-and-cli',
        'samples/user-and-hardware-guides',
        'samples/road-sign-classification-sop',
        'samples/uber-ontology-proposal',
        'samples/legoport-sop',
        'samples/detection-truth-sop',
        'samples/duo-mobile-quick-start'
      ],
    },
  ],
};

export default sidebars;
