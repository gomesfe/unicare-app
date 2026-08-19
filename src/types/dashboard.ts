export type ModuleSize = '1x1' | '2x1' | '2x2';

export interface DashboardModuleConfig {
  id: string;
  title: string;
  icon: string;
  description: string;
  size: ModuleSize;
  enabled: boolean;
  order: number;
}
