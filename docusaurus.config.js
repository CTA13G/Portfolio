// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Corbin Anderson',
  tagline: 'Lead Technical Writer & Content Engineer | Docs-as-Code Portfolio',
  favicon: 'img/favicon.ico',

  // Update baseUrl to '/<repo-name>/' if this is a project repo (e.g. '/portfolio/')
  // Leave baseUrl: '/' if your repo is named CTA13G.github.io
  url: 'https://cta13g.github.io',
  baseUrl: '/portfolio/',

  organizationName: 'CTA13G',
  projectName: 'portfolio',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          breadcrumbs: true,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig: ({
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: false,
      },
    },
    navbar: {
      title: 'Corbin Anderson',
      hideOnScroll: false,
      items: [
        { type: 'doc', docId: 'intro', position: 'left', label: 'Overview' },
        { type: 'doc', docId: 'resume', position: 'left', label: 'Resume' },
        { type: 'docSidebar', sidebarId: 'tutorialSidebar', position: 'left', label: 'Writing Samples' },
        { href: 'https://www.linkedin.com/in/corbin-anderson-49b15318b', label: 'LinkedIn', position: 'right' },
        { href: 'https://github.com/CTA13G', label: 'GitHub', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Portfolio',
          items: [
            { label: 'Overview', to: '/' },
            { label: 'Resume (2026)', to: '/resume' },
            { label: 'Writing Samples', to: '/samples' },
          ],
        },
        {
          title: 'Connect',
          items: [
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/corbin-anderson-49b15318b' },
            { label: 'GitHub', href: 'https://github.com/CTA13G' },
            { label: 'Email', href: 'mailto:corbin.anderson@yahoo.com' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Corbin Anderson. Built with Docusaurus & Docs-as-Code.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'yaml'],
    },
  }),
};

export default config;