/**
 * Validate theme name.
 * @param permissions - user permissions coming from the server.
 * @param userPermission - user permissions to compare with.
 * @returns boolean
 */

export const hasPermission = (permissions: Permission[], userPermission: string): boolean => {
  return permissions.some((permission) => permission.name === userPermission)
}
