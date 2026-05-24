<script lang="ts">
  import ScrollReveal from '$lib/components/ScrollReveal.svelte';
  import ProjectCard from '$lib/components/ProjectCard.svelte';
  import { SITE_URL } from '$lib/constants';
  import { projects } from '$lib/data';

  const pageTitle = 'Projects | Ghulam Mohiuddin';
  const pageDescription =
    "Case studies by Ghulam Mohiuddin covering AI apps, LLM integrations, SwiftUI iOS products, FastAPI backends, RAG systems, and production mobile engineering.";
  const pageUrl = `${SITE_URL}/projects`;
  const ogImage = `${SITE_URL}/og-image.png`;
  const projectsSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#collection`,
        url: pageUrl,
        name: pageTitle,
        description: pageDescription,
        isPartOf: {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          name: 'Ghulam Mohiuddin Portfolio',
          url: SITE_URL
        },
        about: ['AI engineering', 'iOS development', 'SwiftUI apps', 'LLM applications']
      },
      {
        '@type': 'ItemList',
        '@id': `${pageUrl}#projects`,
        name: 'AI and iOS portfolio projects',
        itemListElement: projects.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${SITE_URL}/projects/${project.slug}`,
          name: project.title,
          description: project.description
        }))
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Projects',
            item: pageUrl
          }
        ]
      }
    ]
  };
</script>

<svelte:head>
  <title>{pageTitle}</title>
  <meta name="title" content={pageTitle} />
  <meta name="description" content={pageDescription} />
  <meta name="keywords" content="Ghulam Mohiuddin projects, AI app portfolio, iOS app portfolio, SwiftUI case studies, LLM app developer, RAG developer, FastAPI backend projects" />
  <meta name="robots" content="index, follow" />
  <meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large" />
  <link rel="canonical" href={pageUrl} />
  <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs summary for Ghulam Mohiuddin" />

  <meta property="og:type" content="website" />
  <meta property="og:url" content={pageUrl} />
  <meta property="og:title" content={pageTitle} />
  <meta property="og:description" content={pageDescription} />
  <meta property="og:image" content={ogImage} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:site_name" content="Ghulam Mohiuddin" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:url" content={pageUrl} />
  <meta name="twitter:title" content={pageTitle} />
  <meta name="twitter:description" content={pageDescription} />
  <meta name="twitter:image" content={ogImage} />

  {@html `<script type="application/ld+json">${JSON.stringify(projectsSchema)}</script>`}
</svelte:head>

<div class="pt-[70px]">
  <section class="py-[110px]">
    <div class="max-w-[1200px] mx-auto px-6 lg:px-14">
      <ScrollReveal>
        <span class="font-mono text-[13px] text-green tracking-[0.12em] block mb-4">
          // Work
        </span>
        <h1
          class="font-display font-extrabold text-text tracking-[-0.04em] leading-[0.9]"
          style="font-size: clamp(56px, 7vw, 96px);"
        >
          Projects
        </h1>
        <p class="font-display font-light italic text-green text-[clamp(18px,2vw,26px)] mt-3 mb-4">
          Things I've shipped.
        </p>
        <p class="font-body text-[15px] font-light text-subtext0 leading-[1.85] max-w-[560px] mb-12">
          A selection of projects I've built, from intelligent AI systems and robust
          iOS apps to full-stack platforms. Each one presented unique challenges
          and learning opportunities.
        </p>
      </ScrollReveal>

      <div
        class="grid grid-cols-1 md:grid-cols-2"
        style="gap: 2px; background: var(--surface0);"
      >
        {#each projects as project, i}
          {@const isFeatured = i === 0}
          <div class="h-full {isFeatured ? 'md:col-span-2' : ''}">
            <ScrollReveal delay={i * 0.08} className="h-full">
              <ProjectCard {project} index={i} featured={isFeatured} />
            </ScrollReveal>
          </div>
        {/each}
      </div>
    </div>
  </section>
</div>
