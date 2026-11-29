import dataset from './archiveDataset.json';
import type {
  ArchiveDataset,
  HeritageRecord,
  SourceDirectoryRecord,
  WorkRecord,
} from '../types/archive';

const typedDataset = dataset as ArchiveDataset;

export const WORKS_DATA: WorkRecord[] = typedDataset.works;
export const HERITAGE_DATA: HeritageRecord[] = typedDataset.heritage;
export const SOURCES_DATA: SourceDirectoryRecord[] = typedDataset.sources;

export const HERO_LIBRARY_IMAGE = '/src/assets/images/hero_ancient_archive_1795952229384.jpg';

export const WORK_CATEGORIES: string[] = Array.from(
  new Set(WORKS_DATA.map((w) => w.category))
);

export const WORK_AUTHORS: string[] = Array.from(
  new Set(WORKS_DATA.map((w) => w.author))
);

export const WORK_PERIODS: string[] = Array.from(
  new Set(WORKS_DATA.map((w) => w.period))
);

export const HERITAGE_REGIONS: string[] = Array.from(
  new Set(HERITAGE_DATA.map((h) => h.cultural_region))
);
