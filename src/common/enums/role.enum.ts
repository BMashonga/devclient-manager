export const Role = {
  ADMINISTRATOR: 'administrator',
  PROJECT_MANAGER: 'project_manager',
  DEVELOPER: 'developer',
  CLIENT: 'client',
} as const;

export type Role = (typeof Role)[keyof typeof Role];