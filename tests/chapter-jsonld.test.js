import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as meta from '../src/_data/meta.js';
import chapters from '../src/_data/chapters.json' with {type: 'json'};

const episodeNode = episode => JSON.parse(meta.jsonLd(meta, {
  url: `/episodes/${episode}/`, layout: 'episode', episode
}))['@graph'].find(node => node['@type'] === 'PodcastEpisode');

test('episode JSON-LD contains the matching chapter titles and offsets in seconds', () => {
  for (const entry of chapters) {
    const clips = episodeNode(String(entry.episode)).hasPart;
    assert.deepEqual(clips, entry.chapters.map(chapter => ({
      '@type': 'Clip',
      name: chapter.title,
      startOffset: chapter.start_time.split(':').reduce((total, part) => total * 60 + Number(part), 0)
    })));
  }
  assert.equal(episodeNode(1).hasPart[0].startOffset, 0);
  assert.equal(episodeNode(1).hasPart[1].startOffset, 68);
});

test('episodes without chapter data omit hasPart', () => {
  assert.equal(episodeNode(999).hasPart, undefined);
});
