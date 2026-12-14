import type { CollectionEntry } from 'astro:content';
import type { VideoEntry } from '../components/VideoStageCarousel';

const VIDEO_ORDER = ['live-sessions', 'crate-digs', 'studio-breakdowns', 'festival-docs'];

export function mapSortedVideos(rawVideos: CollectionEntry<'videos'>[]): VideoEntry[] {
  return [...rawVideos]
    .sort((a, b) => {
      const ia = VIDEO_ORDER.indexOf(a.id);
      const ib = VIDEO_ORDER.indexOf(b.id);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    })
    .map((v) => ({
      id: v.id,
      title: v.data.title,
      category: v.data.category,
      city: v.data.city,
      years: v.data.years,
      durationLabel: v.data.durationLabel,
      durationSec: v.data.durationSec,
      poster: v.data.poster,
      videoUrl: v.data.videoUrl,
      filmMode: v.data.filmMode,
      caption: v.data.caption,
      chapters: v.data.chapters,
      gear: v.data.gear,
    }));
}
