// Stand-in for the generated SharePoint actions service: only the operation the kit uses,
// with the signature generated for "Get file content using path".
import type { IOperationResult } from '@microsoft/power-apps/data';

export declare class SharePointService {
  static GetFileContentByPath(
    dataset: string,
    path: string,
    inferContentType?: boolean,
    queryParametersSingleEncoded?: boolean,
  ): Promise<IOperationResult<string>>;
}
