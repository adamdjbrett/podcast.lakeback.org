/**
 * The page's 1200x630 social card: {% ogCard %} renders src/_typst/og.typ with Typst and prints the card's path,
 * /assets/og/<url-slug>.jpg. meta-info.njk writes the tags; the plugin's own {% ogImage %} is not used.
 */
import typst, {getImageService} from 'eleventy-plugin-typst-images/core';

const list = new Intl.ListFormat('en', {style: 'long', type: 'conjunction'});

// An Eleventy plugin, not a plain shortcode: getImageService needs the very config object the Typst plugin received.
export const ogCards = config => {
  config.addPlugin(typst, {fonts: 'src/_typst/fonts', dependencies: ['src/_typst/cover.jpg']});
  const cards = getImageService(config);
  config.addShortcode('ogCard', function () {
    const {meta, page, title, layout, episode, host, guests, transcript, collections} = this.ctx;
    const episodes = collections.episodes || [];
    const card = {kicker: 'Podcast', title: title || meta.siteName, line: '', series: meta.siteName, org: meta.author.name};
    if (page.url === '/') card.line = meta.siteSubtitle;
    else if (layout === 'episode') Object.assign(card, {kicker: `Episode ${episode}`, line: guests?.length ? `${host} with ${list.format(guests)}` : host || ''});
    else if (layout === 'course') card.kicker = page.url === '/course/' ? 'Teaching companion' : 'Curriculum guide';
    else if (transcript?.title) Object.assign(card, {kicker: `Transcript · Episode ${transcript.episode}`, title: transcript.title});
    else if (layout === 'bio') card.kicker = episodes.some(item => item.data.host === title) ? 'Host' : episodes.some(item => item.data.guests?.includes(title)) ? 'Guest' : 'Bio';
    return cards.source(
      {file: 'src/_typst/og.typ', width: 1200, height: 630, type: 'jpeg', quality: 85, data: card},
      'assets/og',
      page.url.replace(/^\/|\/$/g, '').replace(/[^a-z0-9]+/gi, '-') || 'index'
    );
  });
};
