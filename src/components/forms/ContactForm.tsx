import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, LoaderCircle, TriangleAlert } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { submitContact } from '@/services/contactClient';
import { profile } from '@/data/profile';
import {
  hasErrors,
  validateContact,
  type ContactErrors,
  type ContactInput,
} from '@/utils/contactValidation';
import { cn } from '@/utils/cn';

const emptyForm: ContactInput = { name: '', email: '', subject: '', message: '' };

function buildMailto(to: string, input: ContactInput): string {
  const subject = encodeURIComponent(input.subject);
  const body = encodeURIComponent(`Name: ${input.name}\nEmail: ${input.email}\n\n${input.message}`);
  return `mailto:${to}?subject=${subject}&body=${body}`;
}

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
  hint?: string;
}

function Field({ id, label, error, hint, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="tech-label block">
        {label}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="mt-2 text-xs text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-xs text-accent">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const inputClasses =
  'mt-2 w-full border border-soft/15 bg-obsidian px-3 py-3 text-sm text-soft placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none';

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(emptyForm);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');
  const [fallbackEmail, setFallbackEmail] = useState('');

  const update = (field: keyof ContactInput, value: string) => {
    setValues((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'submitting') return;

    const validation = validateContact(values);
    if (hasErrors(validation)) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setServerMessage('');
    setStatus('submitting');

    const result = await submitContact({ ...values, website: honeypot });

    if (result.ok) {
      setStatus('success');
      return;
    }

    setStatus('error');
    setServerMessage(result.message);
    if (result.fields) setErrors(result.fields);
    if (result.email) setFallbackEmail(result.email);
  };

  if (status === 'success') {
    return (
      <div className="panel corner-ticks p-8" role="status" aria-live="polite">
        <div className="flex items-center gap-3 text-accent">
          <Check className="h-5 w-5" aria-hidden="true" />
          <p className="tech-label text-accent">Message sent</p>
        </div>
        <h3 className="mt-4 font-display text-2xl text-soft">Thank you, {values.name}.</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Your message has been delivered. Gavin reads everything that arrives here.
        </p>
        <Button
          type="button"
          variant="secondary"
          className="mt-6"
          onClick={() => {
            setValues(emptyForm);
            setStatus('idle');
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="panel corner-ticks p-6 sm:p-8">
      <div className="space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <Field id="contact-name" label="Name" error={errors.name}>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(event) => update('name', event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              className={inputClasses}
            />
          </Field>

          <Field id="contact-email" label="Email" error={errors.email}>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(event) => update('email', event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              className={inputClasses}
            />
          </Field>
        </div>

        <Field id="contact-subject" label="Subject" error={errors.subject}>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            value={values.subject}
            onChange={(event) => update('subject', event.target.value)}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
            className={inputClasses}
          />
        </Field>

        <Field
          id="contact-message"
          label="Message"
          error={errors.message}
          hint="At least 20 characters. What are you building, and what would you like to explore?"
        >
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            value={values.message}
            onChange={(event) => update('message', event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : 'contact-message-hint'}
            className={cn(inputClasses, 'resize-y')}
          />
        </Field>

        {/* Honeypot field: hidden from people and assistive technology, filled in only by scripts. */}
        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </div>

        {status === 'error' ? (
          <div role="alert" className="border border-accent/40 bg-accent/5 p-4">
            <div className="flex items-start gap-3">
              <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="text-sm text-soft">{serverMessage}</p>
                {fallbackEmail ? (
                  <a
                    href={buildMailto(fallbackEmail, values)}
                    className="mt-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-accent hover:text-soft"
                  >
                    Open in your email app
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <Button type="submit" disabled={status === 'submitting'}>
            {status === 'submitting' ? (
              <>
                <LoaderCircle className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                Sending
              </>
            ) : (
              'Send message'
            )}
          </Button>
          <p className="tech-label">Delivered through a server-side handler</p>
        </div>

        <p className="text-xs leading-relaxed text-muted">
          Only what you type is sent. Nothing is stored in your browser, and no tracking is involved. Prefer email?
          <a href={`mailto:${profile.email}`} className="ml-1 text-soft underline decoration-soft/30 hover:text-accent">
            {profile.email}
          </a>
        </p>
      </div>
    </form>
  );
}
