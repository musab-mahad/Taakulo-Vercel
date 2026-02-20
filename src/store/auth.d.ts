export type AuthState = null | {
  user?: {
    name?: string;
    email?: string;
    role?: string;
  };
  [key: string]: any;
};

export function getAuth(): AuthState;
export function setAuth(auth: AuthState): void;
export function clearAuth(): void;
export function onAuthChange(cb: (next: AuthState) => void): () => void;
export function isAuthed(): boolean;
export function hasRole(allow?: string[]): boolean;
export function mockLogin(payload: {
  email: string;
  password: string;
}): AuthState;
export function mockSignup(payload: any): AuthState;
