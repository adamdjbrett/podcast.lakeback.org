# YouTube upgrades (2026-11-28)

Backup of what went onto the 11 videos in the [Healing the Sacred playlist](https://www.youtube.com/playlist?list=PLE98CAQgldhg). Eleventy ignores `src/_materials/`, so none of this is built.

- `epNN-thumbnail.png`: the custom 1280×720 thumbnail uploaded to each video.
- `epNN-description-addon.txt`: the block (chapters, episode page, transcript, discussion questions, previous/next, playlist, subscribe, sister show) added below each video's original description. `all-descriptions.txt` holds all 11 with their Studio links.
- `build.mjs`: rebuilds both from `src/_data/chapters.json` and the episode front matter: `node src/_materials/youtube/build.mjs`.

Saving a description in Studio stops YouTube from updating that video's description from the Buzzsprout RSS feed. If show notes change in Buzzsprout, change the YouTube description by hand too.

Same day: both shows' podrolls list each other, and Episode 1 went into the Mapping the Doctrine of Discovery feed as a bonus episode. The 11 vertical Shorts (one per episode, 34–44 s, captioned) were cut in the Descript project "Healing the Sacred — Shorts" (Short E01 to E11) and published as public Shorts on the same channel.

- `shorts.json`: each Short's title, description and `short` URL.
- `shorts-background.jpg`: the 2160×3840 background behind the captions (cover art at the top, lake band at the bottom).
