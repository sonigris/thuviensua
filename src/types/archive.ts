export interface WorkRecord {
  id: string;
  title: string;
  author: string;
  period: string;
  category: string;
  origin: string;
  location_current: string;
  location_historical: string;
  description: string;
  cultural_value: string;
  content: string;
  content_permission: string;
  image: string | null;
  image_permission_note: string;
  source: string;
  featured?: boolean;
}

export interface HeritageRecord {
  id: string;
  heritage_name: string;
  local_name: string;
  practice: string;
  cultural_region: string;
  ethnic_group: string;
  community: string;
  location_current: string;
  location_historical: string;
  description: string;
  context: string;
  contributor: string;
  permission: string;
  source: string;
  image: string | null;
  image_permission_note: string;
}

export interface SourceDirectoryRecord {
  id: string;
  title: string;
  url: string;
  archive_institution: string;
  provider_credit: string;
  usage_scope: string;
  preservation_recognition: string;
  related_record_ids: string[];
}

export interface ArchiveDataset {
  works: WorkRecord[];
  heritage: HeritageRecord[];
  sources: SourceDirectoryRecord[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  error?: string;
  timestamp: string;
}

export type AppPage = 'home' | 'catalog' | 'detail' | 'qa' | 'sources' | 'about';
export type DetailSelection =
  | { kind: 'work'; id: string }
  | { kind: 'heritage'; id: string };
