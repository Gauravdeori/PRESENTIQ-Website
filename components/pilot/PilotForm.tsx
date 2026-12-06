'use client'

import { useActionState, useEffect, useRef, useState, type ReactNode } from 'react'
import { submitLead } from '@/app/pilot/actions'
import { buttonClasses } from '@/components/ui/Button'
import { Check } from '@/components/ui/Check'
import { initialLeadState } from '@/lib/lead-state'
import { cn } from '@/lib/cn'
import { demoSlotLabels, requestModes } from '@/content/pilot'
import {
  DEMO_MAX_DAYS_AHEAD,
  HONEYPOT,
  demoSlots,
  fieldErrors,
  intents,
  leadSchema,
  roles,
  todayInIndia,
  type FieldErrors,
  type Intent,
  type LeadField,
} from '@/lib/validation'

function daysFrom(isoDate: string, days: number) {
  const d = new Date(`${isoDate}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + days)
  return d.toISOString().slice(0, 10)
}

const inputClass =
  'w-full min-h-12 rounded-md border border-rule bg-paper-raised px-3.5 py-3 text-base text-ink placeholder:text-muted/70 transition-colors hover:border-muted focus:border-ink focus:outline-2 focus:outline-offset-2 focus:outline-ink aria-[invalid=true]:border-accent'

function Field({
  id,
  label,
  hint,
  error,
  optional,
  children,
  className,
}: {
  id: LeadField
  label: string
  hint?: string
  error?: string
  optional?: boolean
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {optional && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="m-0 text-[13px] text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="m-0 text-[13px] font-medium text-accent">
          {error}
        </p>
      )}
    </div>
  )
}

function focusFirstError(form: HTMLFormElement | null, errs: FieldErrors) {
  const first = Object.keys(errs)[0]
  if (first) form?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
}

export function PilotForm({
  intent,
  onIntentChange,
}: {
  intent: Intent
  onIntentChange: (intent: Intent) => void
}) {
  const [state, formAction, pending] = useActionState(submitLead, initialLeadState)
  const [clientErrors, setClientErrors] = useState<FieldErrors>({})
  const formRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLHeadingElement>(null)
  const successBoxRef = useRef<HTMLDivElement>(null)
  const mode = requestModes[intent]
  const today = todayInIndia()

  useEffect(() => {
    if (state.status === 'success') {
      // Bring the whole confirmation into view below the floating header.
      successBoxRef.current?.scrollIntoView({ block: 'start' })
      successRef.current?.focus({ preventScroll: true })
    }
    if (state.status === 'invalid') focusFirstError(formRef.current, state.errors)
  }, [state])

  const errors: FieldErrors = { ...state.errors, ...clientErrors }
  const v = state.values

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    const data = Object.fromEntries(new FormData(e.currentTarget))
    const parsed = leadSchema.safeParse(data)
    if (!parsed.success) {
      e.preventDefault()
      const errs = fieldErrors(parsed.error)
      setClientErrors(errs)
      focusFirstError(formRef.current, errs)
      return
    }
    setClientErrors({})
  }

  function clearError(name: LeadField) {
    if (!clientErrors[name]) return
    setClientErrors((prev) => {
      const next = { ...prev }
      delete next[name]
      return next
    })
  }

  const describedBy = (id: LeadField, hint = false) =>
    errors[id] ? `${id}-error` : hint ? `${id}-hint` : undefined

  if (state.status === 'success') {
    const sent = requestModes[state.sent?.intent ?? intent]
    return (
      <div
        ref={successBoxRef}
        role="status"
        className="flex scroll-mt-28 flex-col gap-4 rounded-2xl border border-ink bg-paper-raised p-7 sm:p-10"
      >
        <span className="flex size-11 items-center justify-center rounded-full bg-ink text-paper">
          <Check strokeWidth={2} />
        </span>
        <h2
          ref={successRef}
          tabIndex={-1}
          className="m-0 text-[28px] leading-tight font-semibold tracking-[-0.03em] outline-none"
        >
          {sent.success.heading}
        </h2>
        <p className="m-0 max-w-[520px] text-ink-soft">{sent.success.body}</p>
        {state.sent?.preference && (
          <p className="m-0 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-rule-soft pt-4 text-[15px]">
            <span className="font-mono text-xs tracking-[0.06em] text-muted uppercase">
              You asked for
            </span>
            {state.sent.preference} (IST)
          </p>
        )}
      </div>
    )
  }

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={onSubmit}
      noValidate
      className="flex flex-col gap-7 rounded-2xl border border-rule bg-paper-raised p-6 sm:p-9"
      aria-describedby="form-status"
    >
      <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
        <legend className="mb-3 text-sm font-medium">What would you like to do?</legend>
        <div className="flex flex-wrap gap-2">
          {intents.map((key) => (
            <label
              key={key}
              className={cn(
                'flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink',
                intent === key
                  ? 'border-ink bg-ink text-paper'
                  : 'border-rule bg-paper hover:border-muted',
              )}
            >
              <input
                type="radio"
                name="intent"
                value={key}
                checked={intent === key}
                onChange={() => onIntentChange(key)}
                className="sr-only"
              />
              {requestModes[key].label}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Honeypot — hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={HONEYPOT}>Leave this empty</label>
        <input id={HONEYPOT} name={HONEYPOT} type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            defaultValue={v.name}
            onInput={() => clearError('name')}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy('name')}
            className={inputClass}
          />
        </Field>

        <Field id="role" label="Your role" error={errors.role}>
          <select
            id="role"
            name="role"
            required
            defaultValue={v.role ?? ''}
            onChange={() => clearError('role')}
            aria-invalid={!!errors.role}
            aria-describedby={describedBy('role')}
            className={cn(
              inputClass,
              'appearance-none bg-[length:12px] bg-[right_14px_center] bg-no-repeat pr-10',
            )}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' stroke='%23111110' fill='none' stroke-width='1.5'/%3E%3C/svg%3E\")",
            }}
          >
            <option value="" disabled>
              Choose one
            </option>
            {roles.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </Field>

        <Field
          id="institution"
          label="Institution"
          error={errors.institution}
          className="sm:col-span-2"
        >
          <input
            id="institution"
            name="institution"
            type="text"
            autoComplete="organization"
            required
            defaultValue={v.institution}
            onInput={() => clearError('institution')}
            aria-invalid={!!errors.institution}
            aria-describedby={describedBy('institution')}
            className={inputClass}
          />
        </Field>

        <Field id="location" label="City and state" error={errors.location}>
          <input
            id="location"
            name="location"
            type="text"
            autoComplete="address-level2"
            required
            placeholder="e.g. Jorhat, Assam"
            defaultValue={v.location}
            onInput={() => clearError('location')}
            aria-invalid={!!errors.location}
            aria-describedby={describedBy('location')}
            className={inputClass}
          />
        </Field>

        <Field
          id="students"
          label="Approximate student count"
          hint="A rough number is fine."
          error={errors.students}
        >
          <input
            id="students"
            name="students"
            type="number"
            inputMode="numeric"
            min={1}
            required
            defaultValue={v.students}
            onInput={() => clearError('students')}
            aria-invalid={!!errors.students}
            aria-describedby={describedBy('students', true)}
            className={cn(inputClass, 'font-mono')}
          />
        </Field>

        <Field id="email" label="Email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={v.email}
            onInput={() => clearError('email')}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy('email')}
            className={inputClass}
          />
        </Field>

        <Field id="phone" label="Phone" optional error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            defaultValue={v.phone}
            onInput={() => clearError('phone')}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy('phone')}
            className={cn(inputClass, 'font-mono')}
          />
        </Field>

        {intent === 'demo' && (
          <fieldset className="m-0 flex flex-col gap-5 rounded-xl border border-rule bg-paper p-5 sm:col-span-2">
            <legend className="float-left mb-1 w-full p-0 text-sm font-medium">
              When suits you? <span className="font-normal text-muted">(optional)</span>
            </legend>

            <Field
              id="preferredDate"
              label="Preferred day"
              hint="Times are in IST. We’ll confirm the exact time by email."
              error={errors.preferredDate}
              className="clear-both"
            >
              <input
                id="preferredDate"
                name="preferredDate"
                type="date"
                min={today}
                max={daysFrom(today, DEMO_MAX_DAYS_AHEAD)}
                defaultValue={v.preferredDate}
                onInput={() => clearError('preferredDate')}
                aria-invalid={!!errors.preferredDate}
                aria-describedby={describedBy('preferredDate', true)}
                className={cn(inputClass, 'font-mono sm:max-w-[260px]')}
              />
            </Field>

            <div
              role="radiogroup"
              aria-labelledby="preferredTime-label"
              className="flex flex-col gap-2"
            >
              <span id="preferredTime-label" className="text-sm font-medium">
                Time of day
              </span>
              <div className="flex flex-wrap gap-2">
                {demoSlots.map((slot) => (
                  <label
                    key={slot}
                    className="flex min-h-11 cursor-pointer items-center rounded-full border border-rule bg-paper-raised px-4 text-sm transition-colors hover:border-muted has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-paper has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink"
                  >
                    <input
                      type="radio"
                      name="preferredTime"
                      value={slot}
                      defaultChecked={v.preferredTime === slot}
                      className="sr-only"
                    />
                    {demoSlotLabels[slot]}
                  </label>
                ))}
              </div>
            </div>
          </fieldset>
        )}

        <Field
          id="message"
          label="Message"
          optional
          error={errors.message}
          className="sm:col-span-2"
        >
          <textarea
            id="message"
            name="message"
            rows={4}
            defaultValue={v.message}
            onInput={() => clearError('message')}
            aria-invalid={!!errors.message}
            aria-describedby={describedBy('message')}
            placeholder={mode.messagePlaceholder}
            className={cn(inputClass, 'resize-y')}
          />
        </Field>
      </div>

      <div className="flex flex-col gap-4 border-t border-rule-soft pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-status" role="status" aria-live="polite" className="m-0 text-sm">
          {state.message && state.status !== 'idle' ? (
            <span className="font-medium text-accent">{state.message}</span>
          ) : Object.keys(clientErrors).length > 0 ? (
            <span className="font-medium text-accent">
              Some details need fixing. Check the highlighted fields.
            </span>
          ) : (
            <span className="text-muted">We only use these details to reply to you.</span>
          )}
        </p>
        <button
          type="submit"
          disabled={pending}
          className={buttonClasses({
            className: 'shrink-0 disabled:cursor-wait disabled:opacity-70',
          })}
        >
          {pending ? 'Sending…' : mode.label}
          {!pending && <span aria-hidden="true">→</span>}
        </button>
      </div>
    </form>
  )
}
