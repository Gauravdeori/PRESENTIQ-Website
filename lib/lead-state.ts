import type { FieldErrors, Intent } from './validation'

export type LeadFormState = {
  status: 'idle' | 'success' | 'invalid' | 'error' | 'limited'
  errors: FieldErrors
  message?: string
  values: Record<string, string>
  /** Set on success: what was sent, for the confirmation */
  sent?: { intent: Intent; preference: string }
}

export const initialLeadState: LeadFormState = { status: 'idle', errors: {}, values: {} }
