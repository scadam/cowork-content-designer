// Stand-in for a generated SharePoint list model: choice columns read as
// { '@odata.type', Id, Value } and are written as { Value }.
export interface ChoiceValue {
  '@odata.type': string;
  Id: number;
  Value: string;
}
export interface LearningcatalogueBase {
  ID?: number;
  Title: string;
  LessonId?: string;
  Version?: string;
  Summary?: string;
  Audience?: string;
  Topics?: string;
  Minutes?: number;
  Questions?: number;
  PassMark?: number;
  Narrated?: boolean;
  Language?: string;
  PlayerPath?: string;
  LessonPath?: string;
  PosterPath?: string;
  PosterPortraitPath?: string;
  FolderUrl?: string;
  KeyPoints?: string;
  Transcript?: string;
  Sources?: string;
  Owner?: string;
  ReviewDue?: string;
  PublishedOn?: string;
  'Status#Id'?: number;
  'Format#Id'?: number;
  'Orientation#Id'?: number;
  Modified?: string;
  Created?: string;
}
export interface LearningcatalogueRead extends LearningcatalogueBase {
  Status?: ChoiceValue;
  Format?: ChoiceValue;
  Orientation?: ChoiceValue;
}
export interface LearningcatalogueWrite extends LearningcatalogueBase {
  Status?: { Value: string };
  Format?: { Value: string };
  Orientation?: { Value: string };
}
