// Stand-in for a generated table service (same members and signatures).
import type { IOperationResult } from '@microsoft/power-apps/data';
import type { IGetAllOptions, IGetOptions } from '../models/CommonModels';
import type { LearningcatalogueRead, LearningcatalogueWrite } from '../models/LearningcatalogueModel';

export declare class LearningcatalogueService {
  static create(record: Omit<LearningcatalogueWrite, 'ID'>): Promise<IOperationResult<LearningcatalogueRead>>;
  static update(
    id: string,
    changedFields: Partial<Omit<LearningcatalogueWrite, 'ID'>>,
  ): Promise<IOperationResult<LearningcatalogueRead>>;
  static delete(id: string): Promise<void>;
  static get(id: string, options?: IGetOptions): Promise<IOperationResult<LearningcatalogueRead>>;
  static getAll(options?: IGetAllOptions): Promise<IOperationResult<LearningcatalogueRead[]>>;
  static getReferencedEntity(search: string, referencedEntityKeyNormalized: string): Promise<IOperationResult<unknown>>;
}
