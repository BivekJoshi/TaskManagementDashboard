export const APP_NAME = 'Taskflow'

export const ROUTES = {
  login: '/login',
  dashboard: '/dashboard',
  tasks: '/tasks',
  task: (id: string) => `/tasks/${id}`,
} as const

/** Key used by redux-persist. Bump to invalidate stale persisted shapes. */
export const PERSIST_KEY = 'taskflow'
export const PERSIST_VERSION = 1

/** The mock backend accepts any password; these prefill the login form. */
export const DEMO_CREDENTIALS = {
  email: 'demo@taskflow.dev',
  password: 'password',
} as const
