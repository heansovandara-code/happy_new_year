import type { TeamPhoto } from '../types/experience'

/**
 * Optional manual list. Use public paths such as `/images/team/team-01.jpg`
 * after placing files in `public/images/team/`.
 * Leave empty to auto-load from `src/assets/images/team/`.
 */
export const TEAM_PHOTOS: TeamPhoto[] = [
  // {
  //   id: 'team-01',
  //   src: '/images/team/team-01.jpg',
  //   alt: 'Team memory 1',
  //   caption: 'Together, We Grow',
  // },
]

const photoModules = import.meta.glob(
  '../assets/images/team/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  },
) as Record<string, string>

const PLACEHOLDER_CAPTIONS = [
  'Together, We Grow',
  'Creating Memories',
  'Every challenge, side by side',
  'The team that kept showing up',
  'Quiet wins and loud celebrations',
  'Memories we carry into 2027',
]

const PHOTO_CAPTIONS: Record<string, string> = {
  'team-01.png': 'A smile that lights up the team',
  'team-02.jpg': 'Celebrating this moment together',
  'team-03.jpg': 'A quiet pause, still side by side',
  'team-04.jpg': 'Joy in the everyday moments',
}

function captionForIndex(index: number): string {
  return PLACEHOLDER_CAPTIONS[index % PLACEHOLDER_CAPTIONS.length]
}

function photosFromAssets(): TeamPhoto[] {
  return Object.entries(photoModules)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, src], index) => {
      const fileName = path.split('/').pop() ?? `team-${index + 1}`
      return {
        id: fileName,
        src,
        alt: `Team memory ${index + 1}`,
        caption: PHOTO_CAPTIONS[fileName] ?? captionForIndex(index),
      }
    })
}

function placeholderPhotos(): TeamPhoto[] {
  return PLACEHOLDER_CAPTIONS.map((caption, index) => ({
    id: `placeholder-${index + 1}`,
    src: null,
    alt: `Team photo placeholder ${index + 1}`,
    caption,
  }))
}

/**
 * Real team photos only. Never substitute stock photos of other people.
 */
export function preloadTeamPhotos(limit = 2) {
  getTeamPhotos()
    .slice(0, limit)
    .forEach((photo) => {
      if (!photo.src) return
      const image = new Image()
      image.src = photo.src
    })
}

export function getTeamPhotos(): TeamPhoto[] {
  const configured = TEAM_PHOTOS.filter((photo) => photo.src)
  if (configured.length > 0) return configured

  const discovered = photosFromAssets()
  return discovered.length > 0 ? discovered : placeholderPhotos()
}
