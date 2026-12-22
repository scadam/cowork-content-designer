// Stand-in for a generated table service (same members and signatures).
import type { IOperationResult } from '@microsoft/power-apps/data';
import type { IGetAllOptions, IGetOptions } from '../models/CommonModels';
import type { LearningrecordsRead, LearningrecordsWrite } from '../models/LearningrecordsModel';

export declare class LearningrecordsService {
  static create(record: Omit<LearningrecordsWrite, 'ID'>): Promise<IOperationResult<LearningrecordsRead>>;
  static update(
    id: string,
    changedFields: Partial<Omit<LearningrecordsWrite, 'ID'>>,
  ): Promise<IOperationResult<LearningrecordsRead>>;
  static delete(id: string): Promise<void>;
  static get(id: string, options?: IGetOptions): Promise<IOperationResult<LearningrecordsRead>>;
  static getAll(options?: IGetAllOptions): Promise<IOperationResult<LearningrecordsRead[]>>;
  static getReferencedEntity(search: string, referencedEntityKeyNormalized: string): Promise<IOperationResult<unknown>>;
}
