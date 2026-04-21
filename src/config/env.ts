import dotenv from 'dotenv';

dotenv.config();

const required = [
  'BASE_UI_URL',
  'LOGIN_URL',
  'API_BASE_URL',
  'API_AUTH_TOKEN',
  'E2E_USERNAME',
  'E2E_PASSWORD'
] as const;

for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing required env var: ${key}`);
  }
}

export const env = {
  baseUiUrl: process.env.BASE_UI_URL as string,
  loginUrl: process.env.LOGIN_URL as string,
  apiBaseUrl: process.env.API_BASE_URL as string,
  apiAuthToken: process.env.API_AUTH_TOKEN as string,
  username: process.env.E2E_USERNAME as string,
  password: process.env.E2E_PASSWORD as string
};