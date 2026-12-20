import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { AlertTriangle, CheckCircle2, Loader2, Send } from 'lucide-react'
import { useLang } from '../context/LanguageContext'

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const configured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY)

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const empty = { name: '', email: '', subject: '', message: '', company_website: '' }

function validate(values, t) {
  const e = {}
  if (!values.name.trim()) e.name = t.form.errRequired
  if (!values.email.trim()) e.email = t.form.errRequired
  else if (!EMAIL_RE.test(values.email.trim())) e.email = t.form.errEmail
  if (!values.subject.trim()) e.subject = t.form.errRequired
  if (!values.message.trim()) e.message = t.form.errRequired
  else if (values.message.trim().length < 10) e.message = t.form.errShort
  return e
}

export default function ContactForm() {
  const { t } = useLang()
  const [values, setValues] = useState(empty)
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [errorText, setErrorText] = useState('')

  // Errors are derived from the current language so they re-translate instantly.
  const errors = validate(values, t)
  const show = (f) => (touched[f] ? errors[f] : '')

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }))
  const onBlur = (e) => setTouched((s) => ({ ...s, [e.target.name]: true }))

  async function onSubmit(e) {
    e.preventDefault()
    if (status === 'sending') return // prevent duplicate submissions
    setTouched({ name: true, email: true, subject: true, message: true })
    if (Object.keys(errors).length) {
      const firstBad = ['name', 'email', 'subject', 'message'].find((f) => errors[f])
      document.getElementById(`cf-${firstBad}`)?.focus()
      return
    }
    // Honeypot: real visitors never fill this hidden field.
    if (values.company_website) {
      setStatus('success')
      return
    }
    if (!configured) {
      setErrorText(t.form.notConfigured)
      setStatus('error')
      return
    }
    setStatus('sending')
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: values.name.trim(),
          from_email: values.email.trim(),
          reply_to: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        },
        { publicKey: PUBLIC_KEY },
      )
      setValues(empty)
      setTouched({})
      setStatus('success')
    } catch (err) {
      console.error('EmailJS error:', err)
      setErrorText(t.form.errorText)
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="grid justify-items-center gap-3 p-6 text-center sm:p-10">
        <CheckCircle2 size={48} aria-hidden="true" style={{ color: '#1faa59' }} />
        <h3 className="text-2xl font-semibold">{t.form.successTitle}</h3>
        <p style={{ color: 'var(--muted)' }}>{t.form.successText}</p>
        <button type="button" className="btn btn-ghost mt-2" onClick={() => setStatus('idle')}>
          {t.form.sendAnother}
        </button>
      </div>
    )
  }

  const sending = status === 'sending'
  const Field = ({ name, label, placeholder, type = 'text', area }) => {
    const id = `cf-${name}`
    const err = show(name)
    const common = {
      id, name, value: values[name], onChange, onBlur, placeholder, disabled: sending,
      className: 'input', 'aria-invalid': err ? 'true' : 'false', 'aria-describedby': err ? `${id}-err` : undefined,
      autoComplete: { name: 'name', email: 'email' }[name] || 'off',
    }
    return (
      <div className="field">
        <label htmlFor={id}>{label}</label>
        {area ? <textarea rows={6} {...common} /> : <input type={type} {...common} />}
        {err && <p id={`${id}-err`} className="field-error">{err}</p>}
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      {Field({ name: 'name', label: t.form.name, placeholder: t.form.namePh })}
      {Field({ name: 'email', label: t.form.email, placeholder: t.form.emailPh, type: 'email' })}
      {Field({ name: 'subject', label: t.form.subject, placeholder: t.form.subjectPh })}
      {Field({ name: 'message', label: t.form.message, placeholder: t.form.messagePh, area: true })}

      {/* Honeypot field (hidden from people and screen readers) */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
        <label htmlFor="cf-company_website">Website</label>
        <input id="cf-company_website" name="company_website" tabIndex={-1} autoComplete="off" value={values.company_website} onChange={onChange} />
      </div>

      {status === 'error' && (
        <div role="alert" className="flex gap-3 rounded-xl border p-4" style={{ borderColor: '#e5484d', background: 'color-mix(in srgb, #e5484d 10%, transparent)' }}>
          <AlertTriangle size={22} aria-hidden="true" style={{ color: '#e5484d', flexShrink: 0 }} />
          <div>
            <p className="font-semibold">{t.form.errorTitle}</p>
            <p style={{ color: 'var(--muted)' }}>{errorText}</p>
          </div>
        </div>
      )}

      <button type="submit" className="btn btn-primary justify-self-start" disabled={sending} aria-busy={sending}>
        {sending ? <Loader2 size={19} className="animate-spin" aria-hidden="true" /> : <Send size={19} aria-hidden="true" />}
        {sending ? t.form.sending : t.form.send}
      </button>
    </form>
  )
}
