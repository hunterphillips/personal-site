import { createHash } from 'node:crypto';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const siteUrl = 'https://hunterphillips.dev';
const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = resolve(rootDir, 'dist');
const ssrDir = resolve(rootDir, 'dist-ssr');
const entryPath = resolve(ssrDir, 'entry-server.js');

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function serializeJsonLd(value) {
  return JSON.stringify(value, null, 2).replaceAll('<', '\\u003c');
}

function homeMetadata() {
  const title = 'Hunter Phillips — AI Architect';
  const description =
    'Hunter Phillips is an AI Architect building agent-native systems and developer tooling, with a decade of platform modernization across federal and commercial organizations.';
  const socialDescription =
    'AI Architect building agent-native systems and developer tooling across federal and commercial organizations.';
  const canonical = `${siteUrl}/`;
  const image = `${siteUrl}/assets/site-landing.png`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#person`,
        name: 'Hunter Phillips',
        jobTitle: 'AI Architect',
        url: canonical,
        worksFor: {
          '@type': 'Organization',
          name: 'NowGentic',
          url: 'https://nowgentic.com/',
        },
        sameAs: [
          'https://www.linkedin.com/in/hunter-phillips/',
          'https://github.com/hunterphillips',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: 'Hunter Phillips',
        url: canonical,
        author: { '@id': `${siteUrl}/#person` },
      },
    ],
  };

  return routeMetadata({
    title,
    description,
    socialDescription,
    canonical,
    image,
    type: 'website',
    markdownHref: '/me/README.md',
    jsonLd,
  });
}

function caseStudyMetadata(caseStudy) {
  const title = `${caseStudy.title} — Hunter Phillips`;
  const canonical = `${siteUrl}${caseStudy.path}`;
  const image = new URL(caseStudy.socialImage ?? caseStudy.heroImage, siteUrl).href;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: caseStudy.title,
    description: caseStudy.summary,
    image,
    url: canonical,
    mainEntityOfPage: canonical,
    author: {
      '@type': 'Person',
      name: 'Hunter Phillips',
      url: `${siteUrl}/`,
    },
  };

  return routeMetadata({
    title,
    description: caseStudy.summary,
    socialDescription: caseStudy.summary,
    canonical,
    image,
    type: 'article',
    markdownHref: `/case-studies/${caseStudy.slug}.md`,
    jsonLd,
  });
}

function appPolicyMetadata(page) {
  const title = `${page.title} — Hunter Phillips`;
  const description = `${page.heading} for ${page.app.name}, ${page.app.summary.charAt(0).toLowerCase()}${page.app.summary.slice(1)}`;
  const canonical = `${siteUrl}${page.path}`;
  const image = `${siteUrl}/assets/site-landing.png`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.title,
    description,
    url: canonical,
    dateModified: page.app.updated,
    about: {
      '@type': 'SoftwareApplication',
      name: page.app.name,
      url: page.app.repo,
      operatingSystem: page.app.minimumOs,
    },
    author: {
      '@type': 'Person',
      name: 'Hunter Phillips',
      url: `${siteUrl}/`,
    },
  };

  return routeMetadata({
    title,
    description,
    socialDescription: description,
    canonical,
    image,
    type: 'website',
    jsonLd,
  });
}

function appLandingMetadata(page) {
  const { app } = page;
  const { landing } = app;
  const canonical = `${siteUrl}${page.path}`;
  const image = new URL(landing.socialImage, siteUrl).href;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: app.name,
    description: landing.description,
    url: canonical,
    image,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: app.minimumOs,
    downloadUrl: landing.purchaseUrl ?? landing.download,
    license: app.license.url,
    sameAs: [app.repo],
    offers: {
      '@type': 'Offer',
      price: landing.purchaseUrl ? landing.minimumPrice : '0',
      priceCurrency: 'USD',
      url: landing.purchaseUrl ?? landing.download,
    },
    author: {
      '@type': 'Person',
      name: 'Hunter Phillips',
      url: `${siteUrl}/`,
    },
  };

  return routeMetadata({
    title: landing.title,
    description: landing.description,
    socialDescription: landing.headline,
    canonical,
    image,
    type: 'website',
    markdownHref: `${page.path}.md`,
    jsonLd,
  });
}

function routeMetadata({
  title,
  description,
  socialDescription,
  canonical,
  image,
  type,
  markdownHref,
  jsonLd,
}) {
  return `<!-- route-meta:start -->
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <link rel="canonical" href="${escapeHtml(canonical)}" />
${markdownHref ? `    <link rel="alternate" type="text/markdown" href="${escapeHtml(markdownHref)}" title="This page in markdown" />\n` : ''}    <link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt content index" />
    <link rel="service-doc" type="text/markdown" href="/agents/SKILL.md" title="Agent skill for this site" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(socialDescription)}" />
    <meta property="og:type" content="${type}" />
    <meta property="og:url" content="${escapeHtml(canonical)}" />
    <meta property="og:image" content="${escapeHtml(image)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${serializeJsonLd(jsonLd)}</script>
    <!-- route-meta:end -->`;
}

function injectRoute(template, markup, metadata) {
  return template
    .replace(
      /<!-- route-meta:start -->[\s\S]*?<!-- route-meta:end -->/,
      metadata,
    )
    .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
}

function renderCaseStudyMarkdown(caseStudy) {
  const lines = [
    `# ${caseStudy.title}`,
    '',
    caseStudy.summary,
    '',
    '## Role',
    '',
    caseStudy.role,
    '',
    '## Stack',
    '',
    ...caseStudy.stack.map((item) => `- ${item}`),
    '',
    '## Metrics',
    '',
    ...caseStudy.metrics.map(
      (metric) => `- **${metric.value} — ${metric.label}:** ${metric.detail}`,
    ),
    '',
    '## Architecture',
    '',
    ...caseStudy.architecture.map(
      (step, index) => `${index + 1}. **${step.title}:** ${step.detail}`,
    ),
  ];

  for (const section of caseStudy.sections) {
    lines.push('', `## ${section.heading}`, '');
    for (const paragraph of section.paragraphs ?? []) {
      lines.push(paragraph, '');
    }
    for (const bullet of section.bullets ?? []) {
      lines.push(`- ${bullet}`);
    }
  }

  if (caseStudy.gallery?.length) {
    lines.push('', '## Screenshots', '');
    lines.push(
      ...caseStudy.gallery.map(
        (image) => `- [${image.caption}](${siteUrl}${image.src})`,
      ),
    );
  }

  if (caseStudy.links.length) {
    lines.push('', '## Links', '');
    lines.push(
      ...caseStudy.links.map((link) => `- [${link.label}](${link.href})`),
    );
  }

  return `${lines.join('\n').trim()}\n`;
}

function renderAppMarkdown(page, policyPages) {
  const { app } = page;
  const { landing } = app;
  const commands = landing.menu.filter((row) => row.label && !row.info);
  const lines = [
    `# ${app.name}`,
    '',
    landing.description,
    '',
    '## What it does',
    '',
    ...landing.features.map((feature) => `- **${feature.title}:** ${feature.text}`),
    '',
    '## Menu bar commands',
    '',
    ...commands.map(
      (row) => `- ${row.label}${row.shortcut ? ` (\`${row.shortcut}\`)` : ''}`,
    ),
    '',
    '## Requirements',
    '',
    landing.requirements,
    '',
    '## Get it',
    '',
    landing.purchaseUrl
      ? `- [Gumroad](${landing.purchaseUrl}): pay what you want`
      : `- [Latest release](${landing.download})`,
    '',
    '## Details',
    '',
    ...landing.details.map((detail) => `- **${detail.term}:** ${detail.text}`),
    '',
    '## Links',
    '',
    `- [Product page](${siteUrl}${page.path})`,
    `- [Source code](${app.repo})`,
    `- [${app.license.name}](${app.license.url})`,
    ...policyPages
      .filter((policy) => policy.app.slug === app.slug)
      .map((policy) => `- [${policy.heading}](${siteUrl}${policy.path})`),
  ];

  return `${lines.join('\n')}\n`;
}

// An app's product page, then the repository, then a case study, then the
// project's own site.
function projectUrl(project) {
  if (project.appPath) return `${siteUrl}${project.appPath}`;
  if (project.github) return project.github;
  if (project.caseStudyPath) return `${siteUrl}${project.caseStudyPath}`;
  return project.link;
}

function renderLlmsTxt(projects, caseStudies, appLandingPages) {
  const lines = [
    '# Hunter Phillips',
    '',
    '> Personal portfolio of Hunter Phillips, an AI Architect specializing in agent-native systems, developer tooling, and platform modernization for federal and commercial organizations.',
    '',
    'This site is a prerendered single-page portfolio. All substantive content is also available as plain markdown at the URLs below; prefer those over parsing the HTML. Sending `Accept: text/markdown` to `/`, to any case-study URL, or to any app page redirects to the markdown for that page. No contact form or email address is published in the HTML or markdown — the intended channels are [LinkedIn](https://www.linkedin.com/in/hunter-phillips/) and [GitHub](https://github.com/hunterphillips).',
    '',
    '## Profile',
    '',
    '- [Full profile](/me/README.md): canonical work history with roles, dates, and outcome metrics, plus projects and education',
    '- [Summary](/me/summary.md): short personal introduction',
    '- [Qualifications](/me/qualifications.md): common job-description requirements mapped to specific experience',
    '- [Resume](/me/resume.pdf): formatted resume (PDF)',
    '',
    '## Projects',
    '',
    ...projects.map(
      (project) =>
        `- [${project.name}](${projectUrl(project)}): ${project.shortDescription}`,
    ),
    '',
    '## Case Studies',
    '',
    ...caseStudies.map(
      (caseStudy) =>
        `- [${caseStudy.title}](/case-studies/${caseStudy.slug}.md): ${caseStudy.summary} HTML version at ${caseStudy.path}`,
    ),
    '',
    '## Apps',
    '',
    ...appLandingPages.map(
      ({ app, path }) =>
        `- [${app.name}](${path}.md): ${app.landing.description} HTML version at ${path}`,
    ),
    '',
    '## Agents',
    '',
    '- [Profile lookup skill](/agents/SKILL.md): agent skill (SKILL.md format) describing how to retrieve structured information from this site',
    '- [Agent skills index](/.well-known/agent-skills/index.json): skills discovery index (Agent Skills Discovery 0.2.0) with a sha256 digest of the skill',
    '',
    '## Optional',
    '',
    '- [Detailed project write-ups](/me/projects.md): longer prose descriptions of selected projects',
    '- [Sitemap](/sitemap.xml): all HTML routes',
  ];

  return `${lines.join('\n')}\n`;
}

function renderSkillsIndex(skillSource) {
  const name = /^name:\s*(.+)$/m.exec(skillSource)?.[1].trim();
  const description = /^description:\s*(.+)$/m.exec(skillSource)?.[1].trim();

  if (!name || !description) {
    throw new Error('Could not read name/description from public/agents/SKILL.md');
  }

  const digest = createHash('sha256').update(skillSource, 'utf8').digest('hex');

  return `${JSON.stringify(
    {
      $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
      skills: [
        {
          name,
          type: 'skill-md',
          description,
          url: `${siteUrl}/agents/SKILL.md`,
          digest: `sha256:${digest}`,
        },
      ],
    },
    null,
    2,
  )}\n`;
}

function renderSitemap(caseStudies, appLandingPages, appPolicyPages) {
  const urls = [
    `${siteUrl}/`,
    ...caseStudies.map(({ path }) => `${siteUrl}${path}`),
    ...appLandingPages.map(({ path }) => `${siteUrl}${path}`),
    ...appPolicyPages.map(({ path }) => `${siteUrl}${path}`),
  ];
  const entries = urls
    .map((url) => `  <url>\n    <loc>${url}</loc>\n  </url>`)
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

async function main() {
  try {
    const { appLandingPages, appPolicyPages, caseStudies, projects, render } =
      await import(
      pathToFileURL(entryPath).href
    );
    const template = await readFile(resolve(distDir, 'index.html'), 'utf8');
    const routes = [
      { path: '/', metadata: homeMetadata() },
      ...caseStudies.map((caseStudy) => ({
        path: caseStudy.path,
        metadata: caseStudyMetadata(caseStudy),
      })),
      ...appLandingPages.map((page) => ({
        path: page.path,
        metadata: appLandingMetadata(page),
      })),
      ...appPolicyPages.map((page) => ({
        path: page.path,
        metadata: appPolicyMetadata(page),
      })),
    ];

    for (const route of routes) {
      const html = injectRoute(template, render(route.path), route.metadata);
      const outputPath =
        route.path === '/'
          ? resolve(distDir, 'index.html')
          : resolve(distDir, route.path.slice(1), 'index.html');
      await mkdir(dirname(outputPath), { recursive: true });
      await writeFile(outputPath, html);

      if (route.path !== '/') {
        await writeFile(resolve(distDir, `${route.path.slice(1)}.html`), html);
      }
    }

    for (const caseStudy of caseStudies) {
      await writeFile(
        resolve(distDir, 'case-studies', `${caseStudy.slug}.md`),
        renderCaseStudyMarkdown(caseStudy),
      );
    }

    for (const page of appLandingPages) {
      await writeFile(
        resolve(distDir, `${page.path.slice(1)}.md`),
        renderAppMarkdown(page, appPolicyPages),
      );
    }

    await writeFile(
      resolve(distDir, 'llms.txt'),
      renderLlmsTxt(projects, caseStudies, appLandingPages),
    );
    await writeFile(
      resolve(distDir, 'sitemap.xml'),
      renderSitemap(caseStudies, appLandingPages, appPolicyPages),
    );

    const skillSource = await readFile(
      resolve(rootDir, 'public', 'agents', 'SKILL.md'),
      'utf8',
    );
    const skillsIndexDir = resolve(distDir, '.well-known', 'agent-skills');
    await mkdir(skillsIndexDir, { recursive: true });
    await writeFile(
      resolve(skillsIndexDir, 'index.json'),
      renderSkillsIndex(skillSource),
    );
  } finally {
    await rm(ssrDir, { recursive: true, force: true });
  }
}

await main();
