'use server';
 
import { signIn } from '@/auth';
import { AuthError } from 'next-auth';
 
// adopted from 
// https://nextjs.org/learn/dashboard-app/adding-authentication#adding-the-pages-option

export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    await signIn('credentials', formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid credentials.';
        default:
          return 'Something went wrong.';
      }
    }
    throw error;
  }
}