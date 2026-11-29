import guideCitation from './guideCitation.js'; // the curriculum guide's title and authors for the JSON-LD
import courseData from '../pages/course/course.11tydata.js'; // guideSections (the /course/<section>/ pages) and the index description

// The production address is fixed: the canonical URLs and the podcast feed must never carry a preview hostname.
export const productionUrl = 'https://podcast.lakeback.org';
export const url = process.env.ELEVENTY_ENV === 'production' ? productionUrl : 'http://localhost:8080';
export const siteName = 'Healing the Sacred';
export const siteSubtitle = 'Restoring Onondaga Lake through Story, Ceremony, and Public Scholarship';
export const siteDescription = siteSubtitle;
export const locale = 'en_US';
export const lang = 'en';
export const skipContent = 'Skip to content';
export const author = {
  name: 'American Indian Law Alliance',
  website: 'https://aila.ngo',
  email: 'media@aila.ngo',
  // AILA's Organization node, shared @id with aila.ngo, aila.social and lakeback.org: keep it identical to
  // aila.ngo's (src/_includes/schemas/Organization.njk and src/_data/organization.yaml there).
  organization: {
    "name": "American Indian Law Alliance",
    "alternateName": "AILA",
    "description": "An NGO in consultative status with the United Nations Economic & Social Council (ECOSOC)",
    "url": "https://aila.ngo/",
    "logo": "https://aila.ngo/icon-512x512.png",
    "email": "aila@aila.ngo",
    "address": {
      "@type": "PostalAddress",
      "postOfficeBoxNumber": "336",
      "addressLocality": "DeWitt",
      "addressRegion": "NY",
      "postalCode": "13214-9211",
      "addressCountry": "US"
    },
    "sameAs": [
      "https://aila.social/",
      "https://lakeback.org/",
      "https://podcast.lakeback.org/",
      "https://www.youtube.com/playlist?list=PLE98CAQgldhg",
      "https://doctrineofdiscovery.org/",
      "https://podcast.doctrineofdiscovery.org/",
      "https://www.sullivanclinton.com/",
      "https://www.instagram.com/americanindianlawalliance",
      "https://www.facebook.com/americanindianlawalliance",
      "https://bsky.app/profile/aila.social",
      "https://www.linkedin.com/company/american-indian-law-alliance",
      "https://x.com/ailanyc",
      "https://www.youtube.com/@aila-ngo",
      "https://social.lol/@aila"
    ]
  }
};
export const links = {
  lakeback: 'https://lakeback.org',
  mastodon: 'https://social.lol/@aila'
};
// The licence for the podcast's content (the code's licence is in LICENSE). The footer reads this.
export const license = {
  label: 'Content licensed under',
  name: 'CC BY 4.0',
  url: 'https://creativecommons.org/licenses/by/4.0/deed.en',
  icon: 'cc-by' // src/assets/svg/cc-by.svg, a local copy of the Creative Commons 88x31 button
};
// The curriculum guide page (/course/) and its PDF. Set `published` to false and only `npm run dev` builds them.
export const curriculumGuide = {
  published: true,
  pdf: '/assets/curriculum-guide/healing-the-sacred-curriculum-guide.pdf' // copied from src/_materials/curriculum-guide/
};
export const themeLight = '#c9dfe0'; // meta theme-color, close to the light page colour
export const themeDark = '#0f2a30'; // meta theme-color, close to the dark page colour
export const cover = '/assets/images/template/cover-3000.jpg'; // podcast feed artwork
export const opengraph_default_alt =
  'Healing the Sacred: Restoring Onondaga Lake through Story, Ceremony, and Public Scholarship, lettered in gold over fish and an eel swimming through the teal water of Onondaga Lake.';
export const podcast = {
  // The JSON-LD PodcastSeries description; siteDescription stays the feeds' and meta description's text.
  description:
    'Healing the Sacred is an eleven-episode limited series from the American Indian Law Alliance on restoring Onondaga Lake through story, ceremony, and public scholarship.',
  guid: '9b5206e1-7ddf-5780-a901-bfaad18d7e3b', // podcast:guid in the Buzzsprout feed
  // Series credits as on /colophon/. Each role is the PodcastSeries property it fills; bio = src/bios/<bio>.md (name must equal its front-matter name).
  // ponytail: producer/editor emit @id refs, so anyone with a bio in those roles must also be an actor (defined in full there).
  credits: [
    {name: 'Betty Lyons Hill', bio: 'betty-lyons-hill', alternateName: ['Betty Hill (Lyons)', 'Betty Lyons'], roles: ['actor', 'producer', 'editor']},
    {name: 'Patricia Nolan Vogt', bio: 'patricia-nolan-vogt', roles: ['actor']},
    {name: 'Adam DJ Brett', bio: 'adam-dj-brett', sameAs: ['https://adamdjbrett.com'], roles: ['actor', 'producer', 'editor']},
    {name: 'Michael Wais', roles: ['editor']},
    {name: 'Cole Belmont', roles: ['editor']},
    {name: 'Chris Thomas', bio: 'chris-thomas', roles: ['contributor']}
  ],
  author: 'American Indian Law Alliance',
  ownerEmail: author.email, // left out of the feed when empty
  category: 'Society & Culture',
  subcategory: 'Documentary',
  explicit: false,
  type: 'episodic',
  copyright: 'American Indian Law Alliance',
  feed: '/feed/feed.rss', // the podcast feed, the one to submit to directories
  // the hosted feed (JSON-LD webFeed points here); color = player progress bar, the --color-primary ochre as hex
  buzzsprout: {id: 2667694, feed: 'https://feeds.buzzsprout.com/2667694.rss', color: 'd49838'},
  // Where the show is listed (Buzzsprout > Directories). Rendered with icons on /subscribe/ and the home page,
  // and listed as the podcast's sameAs in the JSON-LD. Icon = src/assets/svg/directories/<icon>.svg.
  // ponytail: Amazon Music and Pocket Casts are left out until Buzzsprout shows them as listed.
  directories: [
    {name: 'Apple Podcasts', icon: 'apple-podcasts', url: 'https://podcasts.apple.com/us/podcast/healing-the-sacred/id6838173635'},
    {name: 'Spotify', icon: 'spotify', url: 'https://open.spotify.com/show/65Tj23KRuMYTJJFxhJkY5n'},
    {name: 'YouTube', icon: 'youtube', url: 'https://www.youtube.com/playlist?list=PLE98CAQgldhg'},
    {name: 'iHeartRadio', icon: 'iheartradio', url: 'https://www.iheart.com/podcast/953-healing-the-sacred-350604028/'},
    {name: 'Overcast', icon: 'overcast', url: 'https://overcast.fm/itunes6838173635'},
    {name: 'Castro', icon: 'castro', url: 'https://castro.fm/itunes/6838173635'},
    {name: 'Podcast Addict', icon: 'podcast-addict', url: 'https://podcastaddict.com/podcast/healing-the-sacred/7388092'},
    {name: 'Castbox', icon: 'castbox', url: 'https://castbox.fm/vic/6838173635'},
    {name: 'Deezer', icon: 'deezer', url: 'https://www.deezer.com/show/1003785271'},
    {name: 'Player FM', icon: 'player-fm', url: 'https://player.fm/series/series-3768423'},
    {name: 'Goodpods', icon: 'goodpods', url: 'https://www.goodpods.com/podcasts-aid/6838173635'},
    {name: 'Podchaser', icon: 'podchaser', url: 'https://www.podchaser.com/podcasts/healing-the-sacred-6684909'},
    {name: 'Podcast Index', icon: 'podcast-index', url: 'https://podcastindex.org/podcast/8126159'},
    {name: 'TrueFans', icon: 'truefans', url: 'https://truefans.fm/9b5206e1-7ddf-5780-a901-bfaad18d7e3b'},
    {name: 'Listen Notes', icon: 'listen-notes', url: 'https://www.listennotes.com/podcasts/healing-the-sacred-american-indian-law-YlGn_XgM3cE/'}
  ]
};
export const navigation = {
  ariaTop: 'Main',
  ariaBottom: 'Complementary'
};
export const themeSwitch = {
  title: 'Theme',
  light: 'light',
  dark: 'dark'
};

// Every feed, in one place: the head's alternate links, the Subscribe page and humans.txt all loop over this.
export const feeds = [
  // alternate: the head's <link rel="alternate"> points crawlers and apps at the hosted feed, not this copy
  {title: 'Podcast RSS', url: podcast.feed, alternate: podcast.buzzsprout.feed, type: 'application/rss+xml', note: 'For podcast apps: carries the audio.'},
  {title: 'Atom', url: '/feed/feed.xml', type: 'application/atom+xml', note: 'For feed readers.'},
  {title: 'JSON Feed', url: '/feed/feed.json', type: 'application/feed+json', note: 'For feed readers.'},
  {title: 'twtxt', url: '/feed/twtxt.txt', type: 'text/plain', note: 'For twtxt clients.'}
];
// Citation downloads written to /assets/citations/<episode>.<ext> on build. The formats live in src/_config/filters/cite.js.
export const citations = {
  path: '/assets/citations/',
  formats: [
    {ext: 'ris', label: 'RIS'},
    {ext: 'csl.json', label: 'CSL JSON'},
    {ext: 'bib', label: 'BibTeX'}
  ]
};
export const themeColor = '#0f3d45'; // web app manifest

/** "Richard W. Hill, Sr." -> "Hill, Richard W., Sr.": the inverted form DC and Zotero expect for personal names. */
export const sortName = name => {
  const [, given, family, suffix] = String(name).trim().match(/^(.+?)\s+(\S+?)(?:,?\s+(Jr\.|Sr\.|II|III|IV))?$/) || [];
  return family ? [family, given, suffix].filter(Boolean).join(', ') : name;
};

// JSON-LD keyword for a front-matter tag: hyphens become spaces, except where that loses spelling.
const keyword = tag => ({'womens-rights': "women's rights"})[tag] || tag.replace(/-/g, ' ');

const seconds = d => String(d).split(':').reduce((t, n) => t * 60 + Number(n), 0); // "29:38" or "1:02:03"
/** "29:38" -> "PT29M38S", "1:02:03" -> "PT1H2M3S"; a number is taken as seconds. undefined when empty. */
export const isoDuration = d => {
  if (!d) return undefined;
  const s = typeof d === 'number' ? d : seconds(d);
  const [h, mi, sec] = [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60];
  return `PT${h ? `${h}H` : ''}${mi ? `${mi}M` : ''}${sec || !(h || mi) ? `${sec}S` : ''}`;
};

// The article the podcast takes its name from (/about/), as on its JMU Scholarly Commons page (DOI from its citation_doi). No page numbers: the page gives none.
// The JSON-LD and /llms.txt read this; authors are bio file names in byline order (Brett, Syracuse University; Hill, AILA).
export const article = {
  doi: '10.62365/2576-0955.1133',
  title: 'Healing the Sacred: The Fight to Restore Onondaga Lake and Honor Indigenous Land',
  url: 'https://commons.lib.jmu.edu/ijr/vol9/iss1/2/',
  pdf: 'https://commons.lib.jmu.edu/cgi/viewcontent.cgi?article=1133&context=ijr',
  license: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
  year: '2026',
  authors: ['adam-dj-brett', 'betty-lyons-hill'],
  journal: {name: 'International Journal on Responsibility', issn: '2576-0955', url: 'https://commons.lib.jmu.edu/ijr/', volume: '9', issue: '1'}
};

// The course sections in guide order, for /llms.txt (the course pages get them from their directory data).
export const guideSections = courseData.guideSections;

/**
 * JSON-LD for every page, one graph linked by @id: the website, the podcast, AILA, the companion article and (while the guide
 * is published) the course on every page; a BreadcrumbList on every page but home; plus the PodcastEpisode, the course
 * section's LearningResource or the bio's ProfilePage on those pages.
 * Takes meta as an argument (head/schema.njk passes it) so tests can render with overridden values.
 * `p` is the page as head/schema.njk builds it: {url, layout, title, description} plus the front matter the page nodes read.
 * `episodes` is collections.episodes: the series' hasPart, dates, keywords and run time. `pages` is collections.all: breadcrumb names.
 * lakeback.org copies the built PodcastSeries node into its _data/podcastSeries.json; rerun that export after changing it.
 */
export const jsonLd = (m, p = {url: '/'}, episodes = [], pages = []) => {
  const home = `${m.url}/`;
  const page = m.url + p.url;
  const ids = {
    site: `${home}#website`, podcast: `${home}#podcast`, org: `${m.author.website.replace(/\/$/, '')}/#organization`,
    article: `https://doi.org/${article.doi}`, course: `${home}course/#course`
  };
  const ref = id => ({'@id': id});
  const ymd = d => d && new Date(d).toISOString().slice(0, 10); // shared by the episode node and the hasPart stubs
  const bioId = slug => `${home}bios/${slug}/#person`;
  const episodeId = e => `${m.url}${e.url}#episode`;
  const pdf = url => ({'@type': 'MediaObject', contentUrl: url, encodingFormat: 'application/pdf'});
  // The Knowledge Commons Works DOI, written like the article's identifier below.
  const doiId = doi => (doi ? {'@type': 'PropertyValue', propertyID: 'DOI', value: doi, url: `https://doi.org/${doi}`} : undefined);
  const person = c =>
    c.bio
      ? {'@type': 'Person', '@id': bioId(c.bio), name: c.name, alternateName: c.alternateName, sameAs: c.sameAs, url: `${home}bios/${c.bio}/`}
      : {'@type': 'Person', name: c.name};
  // Full Person nodes for actor/contributor; @id refs elsewhere (see the credits comment in podcast).
  const credit = (role, full) => {
    const list = m.podcast.credits.filter(c => c.roles.includes(role)).map(c => (full || !c.bio ? person(c) : ref(bioId(c.bio))));
    return list.length ? list : undefined;
  };
  const sorted = [...episodes].sort((a, b) => a.data.episode - b.data.episode);
  const byNumber = n => sorted.find(e => e.data.episode === Number(n));
  const parts = sorted.map(e => ({
    '@type': 'PodcastEpisode', '@id': episodeId(e), url: m.url + e.url,
    name: e.data.title, episodeNumber: e.data.episode, datePublished: ymd(e.date)
  }));
  const dates = parts.map(p => p.datePublished).sort();
  const tags = [...new Set(sorted.flatMap(e => e.data.tags || []))].map(keyword);
  const lake = 'http://www.wikidata.org/entity/Q3825751'; // Onondaga Lake
  const showCourse = m.curriculumGuide.published || p.layout === 'course'; // dev renders unpublished course pages too
  const j = article.journal;
  const graph = [
    {
      '@type': 'WebSite', '@id': ids.site, url: home, name: m.siteName, description: m.siteDescription,
      inLanguage: m.lang, publisher: ref(ids.org), about: ref(ids.podcast)
    },
    {
      '@type': 'PodcastSeries', '@id': ids.podcast, url: home, name: m.siteName, alternativeHeadline: m.siteSubtitle,
      description: m.podcast.description, inLanguage: m.lang,
      image: {
        '@type': 'ImageObject', url: m.url + m.cover, contentUrl: m.url + m.cover,
        width: 3000, height: 3000, encodingFormat: 'image/jpeg', // cover-3000.jpg, checked with sips
        caption: m.opengraph_default_alt, creditText: 'Victoria Dickerson' // the art credit on /colophon/
      },
      webFeed: m.podcast.buzzsprout.feed,
      sameAs: m.podcast.directories.map(d => d.url),
      identifier: {'@type': 'PropertyValue', propertyID: 'podcast:guid', value: m.podcast.guid},
      genre: [m.podcast.category, m.podcast.subcategory],
      keywords: tags.length ? tags.join(', ') : undefined,
      about: [
        {'@type': 'LakeBodyOfWater', '@id': lake, name: 'Onondaga Lake', sameAs: 'https://en.wikipedia.org/wiki/Onondaga_Lake'},
        ref(`${m.links.lakeback}/#project`)
      ],
      contentLocation: ref(lake),
      publisher: ref(ids.org), creator: ref(ids.org),
      actor: credit('actor', true), producer: credit('producer'), editor: credit('editor'), contributor: credit('contributor', true),
      // as on /course/: funded by AILA and, in part, by the AAR's Public Scholarship Grant
      funder: [ref(ids.org)],
      funding: {
        '@type': 'Grant', name: 'Public Scholarship Grant',
        funder: {'@type': 'Organization', name: 'American Academy of Religion', url: 'https://aarweb.org/'}
      },
      copyrightHolder: ref(ids.org), copyrightYear: dates[0] && Number(dates[0].slice(0, 4)), license: m.license.url,
      isAccessibleForFree: true, accessMode: ['auditory'], accessibilityFeature: ['transcript'],
      isBasedOn: ref(ids.article),
      subjectOf: m.curriculumGuide.published ? ref(ids.course) : undefined,
      // A limited series: start and end dates plus the closed list of episodes.
      datePublished: dates[0], startDate: dates[0], endDate: dates.at(-1),
      hasPart: parts.length ? parts : undefined
    },
    {'@type': 'Organization', '@id': ids.org, ...m.author.organization},
    {
      '@type': 'ScholarlyArticle', '@id': ids.article, name: article.title, url: article.url, sameAs: ids.article,
      identifier: {'@type': 'PropertyValue', propertyID: 'DOI', value: article.doi},
      author: article.authors.map(a => ref(bioId(a))), datePublished: article.year, license: article.license,
      encoding: pdf(article.pdf),
      isPartOf: {
        '@type': 'PublicationIssue', issueNumber: j.issue,
        isPartOf: {'@type': 'PublicationVolume', volumeNumber: j.volume, isPartOf: {'@type': 'Periodical', name: j.name, issn: j.issn, url: j.url}}
      }
    }
  ];
  if (showCourse) {
    // the listening time of the whole series, when every episode has a duration
    const runTime = sorted.every(e => e.data.duration) && sorted.reduce((t, e) => t + seconds(e.data.duration), 0);
    graph.push({
      '@type': ['Course', 'LearningResource'], '@id': ids.course, url: `${home}course/`,
      name: guideCitation.title, description: courseData.eleventyComputed.description({}), // the index page's description
      author: guideCitation.authors.map(a => ref(`${m.url}${a.url}#person`)),
      provider: ref(ids.org), publisher: ref(ids.org), datePublished: String(guideCitation.year), identifier: doiId(guideCitation.doi),
      inLanguage: m.lang, isAccessibleForFree: true, license: m.license.url,
      learningResourceType: ['curriculum guide', 'discussion questions'],
      about: ref(ids.podcast), isBasedOn: ref(ids.article), encoding: pdf(m.url + m.curriculumGuide.pdf),
      timeRequired: isoDuration(runTime),
      hasPart: courseData.guideSections.map(s => ({'@type': 'LearningResource', '@id': `${m.url}${s.url}#learningresource`, name: s.title, url: m.url + s.url}))
    });
  }
  if (p.layout === 'course' && p.url !== '/course/') {
    const e = byNumber(p.url.match(/^\/course\/episode-(\d+)\//)?.[1]);
    graph.push({
      '@type': 'LearningResource', '@id': `${page}#learningresource`, url: page, name: p.title, description: p.description,
      inLanguage: m.lang, isPartOf: ref(ids.course), about: e ? ref(episodeId(e)) : undefined
    });
  }
  if (p.layout === 'episode') {
    const time = isoDuration(p.duration);
    const transcript = p.transcript ? m.url + p.transcript : undefined; // the HTML transcript page
    const person = name => {
      const bio = (p.bios || []).find(b => b.data.name === name)?.url; // same match as the bioUrl filter
      return bio ? {'@type': 'Person', '@id': `${m.url}${bio}#person`, name, url: m.url + bio} : {'@type': 'Person', name};
    };
    graph.push({
      '@type': 'PodcastEpisode', '@id': `${page}#episode`, url: page, mainEntityOfPage: page,
      name: p.title, description: p.description, episodeNumber: p.episode, identifier: doiId(p.doi),
      datePublished: ymd(p.date), inLanguage: m.lang, timeRequired: time,
      partOfSeries: ref(ids.podcast), publisher: ref(ids.org), copyrightHolder: ref(ids.org), license: m.license.url,
      creator: p.host ? person(p.host) : ref(ids.org),
      contributor: p.guests?.length ? p.guests.map(person) : undefined,
      keywords: p.tags?.length ? p.tags.map(keyword).join(', ') : undefined,
      accessibilityFeature: transcript ? ['transcript'] : undefined,
      isBasedOn: ref(ids.article),
      // schema.org's `transcript` is Text on AudioObject, not on the episode: here, the transcript page's address
      associatedMedia: p.audio?.url
        ? {'@type': 'AudioObject', contentUrl: p.audio.url, encodingFormat: p.audio.type, duration: time, transcript}
        : undefined
    });
  }
  if (p.layout === 'bio') {
    graph.push({
      '@type': 'ProfilePage', '@id': `${page}#webpage`, url: page, name: p.title, inLanguage: m.lang,
      isPartOf: ref(ids.site), breadcrumb: ref(`${page}#breadcrumb`),
      mainEntity: {
        '@type': 'Person', '@id': `${page}#person`, name: p.name, url: page, description: p.bio,
        image: p.avatar ? new URL(p.avatar, home).href : undefined,
        sameAs: p.links?.length ? p.links.map(l => new URL(l.url, home).href) : undefined,
        affiliation: p.affiliation, jobTitle: p.jobTitle
      }
    });
  }
  if (p.url !== '/') {
    // Home > section index (when it is a real page) > [the episode, for a transcript] > this page. Names are page titles.
    const [, section, slug] = p.url.split('/');
    const parent = {episodes: '/episodes/', course: '/course/', bios: '/about/', transcripts: '/episodes/'}[section];
    const heard = section === 'transcripts' && byNumber(slug.replace('episode-', ''));
    const trail = [
      {name: m.siteName, url: '/'},
      parent && parent !== p.url && {name: pages.find(x => x.url === parent)?.data.title, url: parent},
      heard && {name: heard.data.title, url: heard.url},
      {name: heard ? 'Transcript' : p.title, url: p.url}
    ].filter(c => c?.name);
    graph.push({
      '@type': 'BreadcrumbList', '@id': `${page}#breadcrumb`,
      itemListElement: trail.map((c, i) => ({'@type': 'ListItem', position: i + 1, name: c.name, item: m.url + c.url}))
    });
  }
  // A literal closing script tag must never escape the JSON-LD element.
  return JSON.stringify({'@context': 'https://schema.org', '@graph': graph}).replace(/</g, '\\u003c');
};
