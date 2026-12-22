// Stand-in for a generated SharePoint list model.
export interface ChoiceValue {
  '@odata.type': string;
  Id: number;
  Value: string;
}
export interface LearningrecordsBase {
  ID?: number;
  Title: string;
  LearnerEmail?: string;
  LessonId?: string;
  Version?: string;
  Score?: number;
  Attempts?: number;
  Seconds?: number;
  CompletedOn?: string;
  Answers?: string;
  'Status#Id'?: number;
  'Device#Id'?: number;
  Modified?: string;
  Created?: string;
}
export interface LearningrecordsRead extends LearningrecordsBase {
  Status?: ChoiceValue;
  Device?: ChoiceValue;
}
export interface LearningrecordsWrite extends LearningrecordsBase {
  Status?: { Value: string };
  Device?: { Value: string };
}
