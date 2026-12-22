// Stand-in for '@microsoft/power-apps/app', following the documented IContext
// (learn.microsoft.com/power-apps/developer/code-apps/how-to/retrieve-context).
export interface IAppContext {
  appId: string;
  environmentId: string;
  queryParams: Record<string, string>;
  dataverseOrgUrl: string;
  appUrl: string;
}
export interface IUserContext {
  fullName: string;
  objectId: string;
  systemUserId?: string;
  tenantId: string;
  userPrincipalName: string;
}
export interface IHostContext {
  platform?: string;
  sessionId: string;
}
export interface IContext {
  app: IAppContext;
  user: IUserContext;
  host: IHostContext;
}
export declare function getContext(): Promise<IContext>;
