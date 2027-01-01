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
        'samples/enterprise-docs.md',
        'samples/developer-and-cli.md',
        'samples/user-and-hardware-guides.md',
        'samples/road-sign-classification-sop.md',
        'samples/uber-ontology-proposal.md',
        'samples/legoport-sop.md',
        'samples/detection-truth-sop.md',
        'samples/duo-mobile-quick-start.md'
      ],
    },
  ],
};

export default sidebars;
