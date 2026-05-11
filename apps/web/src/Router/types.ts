export const ROUTES = {
  users: '/users',
  userNew: '/users/new',
  userEdit: (id: string) => `/users/${id}/edit`,
} as const;
