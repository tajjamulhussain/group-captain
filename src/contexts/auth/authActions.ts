export interface ActionTypes {
  USER_LOGIN: string;
  USER_LOGOUT: string;
  CURRENT_USER: string;
}
export const auth_action: ActionTypes = {
  USER_LOGIN: 'USER_LOGIN',
  USER_LOGOUT: 'USER_LOGOUT',
  CURRENT_USER: 'CURRENT_USER',
};
