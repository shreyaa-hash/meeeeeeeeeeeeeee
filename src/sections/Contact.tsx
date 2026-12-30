import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  Send,
} from 'lucide-react';
import { useId, useState, type FormEvent } from 'react';
import { Magnetic } from '../components/motion/Magnetic';
import { Reveal } from '../components/motion/Reveal';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { CONTACT_CONFIG } from '../data/contact';

interface FormValues {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmitState =
  | { status: 'idle' }
  | { status: 'integration-required'; message: string }
  | { status: 'sent'; message: string }
  | { status: 'error'; message: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter a message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }

  return errors;
}

export function Contact() {
  const formId = useId();
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [pendingNotice, setPendingNotice] = useState<string | null>(null);

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState.status !== 'idle') {
      setSubmitState({ status: 'idle' });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState({
        status: 'error',
        message: 'Please review the highlighted fields before sending.',
      });
      return;
    }

    setErrors({});

    // Do not fake message delivery when no backend/form endpoint is configured.
    if (!CONTACT_CONFIG.formEndpoint) {
      setSubmitState({
        status: 'integration-required',
        message:
          'Input validated. Live delivery requires configuring a backend endpoint or email service in src/data/contact.ts.',
      });
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await fetch(CONTACT_CONFIG.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setValues({ name: '', email: '', message: '' });
      setSubmitState({
        status: 'sent',
        message: 'Thank you — your message has been sent.',
      });
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'Unable to send right now. Please try again or reach out via the direct links.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="rn-section rn-contact-section"
      aria-labelledby="contact-heading"
    >
      <div className="rn-contact-glow" aria-hidden="true" />

      <Container>
        <div className="rn-contact-grid">
          {/* Left Intro & Direct Channels */}
          <div className="rn-contact-info">
            <Reveal>
              <div className="rn-section-meta">
                <span className="rn-section-index">06 /</span>
                <span className="rn-section-eyebrow">CLOSING SCENE · CONTACT</span>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <h2 id="contact-heading" className="rn-contact-heading">
                HAVE AN IDEA?
                <br />
                <span className="font-serif-italic rn-contact-heading-serif">
                  LET&apos;S BUILD IT.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="rn-contact-description">
                Have an interesting idea, an opportunity or just want to
                connect? I&apos;d love to hear from you.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="rn-contact-methods" aria-label="Direct contact channels">
                {/* 1. Email */}
                {CONTACT_CONFIG.email ? (
                  <Magnetic strength={0.16}>
                    <a
                      href={`mailto:${CONTACT_CONFIG.email}`}
                      className="rn-contact-link"
                    >
                      <span className="rn-contact-link-icon" aria-hidden="true">
                        <Mail size={18} />
                      </span>
                      <span className="rn-contact-link-body">
                        <span className="rn-contact-link-label">Email</span>
                        <span className="rn-contact-link-title">
                          Get in touch
                        </span>
                      </span>
                      <ArrowUpRight
                        size={16}
                        className="rn-contact-link-arrow"
                        aria-hidden="true"
                      />
                    </a>
                  </Magnetic>
                ) : (
                  <button
                    type="button"
                    className="rn-contact-link rn-contact-link--pending"
                    onClick={() =>
                      setPendingNotice(
                        'Email address pending configuration — add CONTACT_CONFIG.email in src/data/contact.ts to enable mailto:.',
                      )
                    }
                  >
                    <span className="rn-contact-link-icon" aria-hidden="true">
                      <Mail size={18} />
                    </span>
                    <span className="rn-contact-link-body">
                      <span className="rn-contact-link-label">
                        Email · Pending
                      </span>
                      <span className="rn-contact-link-title">Get in touch</span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="rn-contact-link-arrow"
                      aria-hidden="true"
                    />
                  </button>
                )}

                {/* 2. GitHub */}
                <Magnetic strength={0.16}>
                  <a
                    href={CONTACT_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rn-contact-link"
                  >
                    <span className="rn-contact-link-icon" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.96c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2z" />
                      </svg>
                    </span>
                    <span className="rn-contact-link-body">
                      <span className="rn-contact-link-label">GitHub</span>
                      <span className="rn-contact-link-title">
                        Explore my GitHub
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="rn-contact-link-arrow"
                      aria-hidden="true"
                    />
                  </a>
                </Magnetic>

                {/* 3. LinkedIn */}
                {CONTACT_CONFIG.linkedInUrl ? (
                  <Magnetic strength={0.16}>
                    <a
                      href={CONTACT_CONFIG.linkedInUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rn-contact-link"
                    >
                      <span className="rn-contact-link-icon" aria-hidden="true">
                        <svg
                          viewBox="0 0 24 24"
                          width="18"
                          height="18"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                        </svg>
                      </span>
                      <span className="rn-contact-link-body">
                        <span className="rn-contact-link-label">LinkedIn</span>
                        <span className="rn-contact-link-title">
                          Connect on LinkedIn
                        </span>
                      </span>
                      <ArrowUpRight
                        size={16}
                        className="rn-contact-link-arrow"
                        aria-hidden="true"
                      />
                    </a>
                  </Magnetic>
                ) : (
                  <button
                    type="button"
                    className="rn-contact-link rn-contact-link--pending"
                    onClick={() =>
                      setPendingNotice(
                        'LinkedIn profile URL pending — add CONTACT_CONFIG.linkedInUrl in src/data/contact.ts.',
                      )
                    }
                  >
                    <span className="rn-contact-link-icon" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                      </svg>
                    </span>
                    <span className="rn-contact-link-body">
                      <span className="rn-contact-link-label">
                        LinkedIn · Link Pending
                      </span>
                      <span className="rn-contact-link-title">
                        Connect on LinkedIn
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="rn-contact-link-arrow"
                      aria-hidden="true"
                    />
                  </button>
                )}

                {pendingNotice && (
                  <p className="rn-contact-pending-note" role="status">
                    {pendingNotice}
                  </p>
                )}
              </div>
            </Reveal>
          </div>

          {/* Right Minimal Contact Form */}
          <Reveal delay={0.14}>
            <SurfaceCard className="rn-contact-form-card">
              <form
                className="rn-contact-form"
                onSubmit={handleSubmit}
                noValidate
              >
                <div className="rn-contact-form-head">
                  <span className="rn-section-eyebrow">DIRECT MESSAGE</span>
                  <h3 className="rn-contact-form-title">Send a note</h3>
                </div>

                <div className="rn-form-field">
                  <label htmlFor={`${formId}-name`} className="rn-form-label">
                    Name
                  </label>
                  <input
                    id={`${formId}-name`}
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={values.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? `${formId}-name-err` : undefined
                    }
                    className={`rn-form-input ${errors.name ? 'is-error' : ''}`}
                  />
                  {errors.name && (
                    <span id={`${formId}-name-err`} className="rn-form-error">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="rn-form-field">
                  <label htmlFor={`${formId}-email`} className="rn-form-label">
                    Email
                  </label>
                  <input
                    id={`${formId}-email`}
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? `${formId}-email-err` : undefined
                    }
                    className={`rn-form-input ${errors.email ? 'is-error' : ''}`}
                  />
                  {errors.email && (
                    <span id={`${formId}-email-err`} className="rn-form-error">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="rn-form-field">
                  <label htmlFor={`${formId}-message`} className="rn-form-label">
                    Message
                  </label>
                  <textarea
                    id={`${formId}-message`}
                    name="message"
                    rows={4}
                    placeholder="Tell me about your idea, project, or opportunity..."
                    value={values.message}
                    onChange={(e) =>
                      handleFieldChange('message', e.target.value)
                    }
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? `${formId}-message-err` : undefined
                    }
                    className={`rn-form-input rn-form-textarea ${
                      errors.message ? 'is-error' : ''
                    }`}
                  />
                  {errors.message && (
                    <span id={`${formId}-message-err`} className="rn-form-error">
                      {errors.message}
                    </span>
                  )}
                </div>

                <div className="rn-form-actions">
                  <Button
                    type="submit"
                    variant="primary"
                    magnetic
                    disabled={isSubmitting}
                  >
                    <Send size={15} aria-hidden="true" />
                    <span>
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </span>
                  </Button>
                </div>

                {submitState.status !== 'idle' && (
                  <div
                    role="status"
                    className={`rn-form-feedback rn-form-feedback--${submitState.status}`}
                  >
                    {submitState.status === 'sent' ? (
                      <CheckCircle2 size={16} aria-hidden="true" />
                    ) : (
                      <AlertCircle size={16} aria-hidden="true" />
                    )}
                    <span>{submitState.message}</span>
                  </div>
                )}
              </form>
            </SurfaceCard>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
