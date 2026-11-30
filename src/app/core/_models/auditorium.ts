export const AUDITORIUM_ATTRIBUTES = [
  { id: 'climate', label: 'Klimaanlage' },
  { id: 'pair-seats', label: 'Pärchensitze' },
  { id: 'curved-screen', label: 'gekrümmte Leinwand' },
  { id: 'loge', label: 'Loge' },
  { id: 'leg-space', label: 'Beinfreiheit' },
  { id: 'piano', label: 'Klavier' },
  { id: 'bar', label: 'Bar im Kino' },
];

export const PROJECTOR_35_SINGLE = {
  id: '1x35mm',
  label: 'Nur ein 35mm Projektor',
};
export const PROJECTOR_35_DUAL = {
  id: '2x35mm',
  label: '35mm Überblendbetrieb',
};
export const PROJECTOR_DCP = {
  id: 'dcp',
  label: 'DCP',
};

export const PROJECTORS_OPTIONS = [
  { id: '70mm', label: '70mm Projektor :)' },
  PROJECTOR_35_SINGLE,
  PROJECTOR_35_DUAL,
  PROJECTOR_DCP,
  { id: 'bluray', label: 'Bluray' },
  { id: '16mm', label: '16mm' },
  { id: '8mm', label: '8mm' },
];

export const SOUND_MONO = { id: 'mono', label: 'Mono' };
export const SOUND_STEREO = { id: 'stereo', label: 'Stereo' };

export const SOUND_OPTIONS = [
  SOUND_MONO,
  SOUND_STEREO,
  { id: '5.1', label: '5.1' },
  { id: '7.1', label: '7.1' },
];

export interface AuditoriumCreate {
  title: string;
  attributes: string[];
  projectors: string[];
  screen: string;
  seats: number;
  sound: string[];
  text: string;
}

export interface Auditorium extends AuditoriumCreate {
  id: string;
  createdAt: string;
  lastModifiedAt: string;
  title: string;
  attributes: string[];
  projectors: string[];
  screen: string;
  seats: number;
  sound: string[];
  text: string;
  images: string[];
  cinemaRef?: string;
  reportRefs?: string[];
}
