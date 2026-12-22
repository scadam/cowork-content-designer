// Stand-in for '@microsoft/power-apps/data'. Same shape as IOperationResult in the
// Copilot Managed Runtime SDK (@microsoft/cmr-apps/data).
export interface IOperationResult<TResponse> {
  success: boolean;
  data: TResponse;
  error?: Error | { message: string; status?: number; code?: string; requestId?: string };
  skipToken?: string;
  count?: number;
  fileName?: string;
}
