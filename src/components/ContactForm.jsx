import { useEffect, useRef, useState } from 'react'

const initialValues = {
  name: '',
  telegram: '',
  email: '',
}

const allowedLocalPartPattern = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+$/

function getEmailError(value) {
  const trimmedValue = value.trim()

  if (!trimmedValue) {
    return 'Введите email'
  }

  if (trimmedValue !== value) {
    return 'Уберите пробелы в начале или в конце email'
  }

  if (/\s/.test(value)) {
    return 'Email не должен содержать пробелы'
  }

  if (value.length < 6) {
    return 'Email слишком короткий'
  }

  if (value.length > 254) {
    return 'Email слишком длинный'
  }

  const atParts = value.split('@')

  if (atParts.length !== 2) {
    return 'Email должен содержать один символ @'
  }

  const [localPart, domainPart] = atParts

  if (!localPart || !domainPart) {
    return 'Укажите имя ящика и домен'
  }

  if (localPart.length > 64) {
    return 'Часть email до @ не должна быть длиннее 64 символов'
  }

  if (
    localPart.startsWith('.') ||
    localPart.endsWith('.') ||
    localPart.includes('..')
  ) {
    return 'В части до @ нельзя ставить точку в начале, в конце или подряд'
  }

  if (!allowedLocalPartPattern.test(localPart)) {
    return 'В части до @ есть недопустимые символы'
  }

  if (!domainPart.includes('.')) {
    return 'После @ должен быть домен с точкой'
  }

  const domainLabels = domainPart.split('.')

  if (domainLabels.some((label) => !label)) {
    return 'В домене не должно быть пустых частей'
  }

  const hasInvalidDomainLabel = domainLabels.some((label) => {
    return (
      label.startsWith('-') ||
      label.endsWith('-') ||
      !/^[A-Za-z0-9-]+$/.test(label)
    )
  })

  if (hasInvalidDomainLabel) {
    return 'Домен может содержать только буквы, цифры и дефис'
  }

  const topLevelDomain = domainLabels[domainLabels.length - 1]

  if (!/^[A-Za-z]{2,24}$/.test(topLevelDomain)) {
    return 'Доменная зона должна состоять из 2-24 латинских букв'
  }

  return ''
}

export default function ContactForm() {
  const [values, setValues] = useState(initialValues)
  const [emailError, setEmailError] = useState('')
  const [statusMessage, setStatusMessage] = useState('')
  const timeoutRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const clearStatus = () => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }

    setStatusMessage('')
  }

  const showStatus = (message) => {
    clearStatus()
    setStatusMessage(message)

    timeoutRef.current = window.setTimeout(() => {
      setStatusMessage('')
      timeoutRef.current = null
    }, 3000)
  }

  const handleChange = (event) => {
    const { name, value } = event.target

    setValues((current) => ({
      ...current,
      [name]: value,
    }))

    clearStatus()

    if (name === 'email') {
      setEmailError(getEmailError(value))
    }
  }

  const handleEmailBlur = () => {
    setEmailError(getEmailError(values.email))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextEmailError = getEmailError(values.email)
    setEmailError(nextEmailError)

    if (nextEmailError) {
      return
    }

    setValues(initialValues)
    setEmailError('')
    showStatus('Форма отправлена')
  }

  return (
    <form className="contact-form" action="#" method="get" noValidate onSubmit={handleSubmit}>
      <label className="contact-form__label">
        <span className="contact-form__name text-small">имя</span>
        <input
          type="text"
          name="name"
          className="contact-form__input text-main"
          placeholder="Ваше имя"
          value={values.name}
          onChange={handleChange}
        />
      </label>

      <label className="contact-form__label">
        <span className="contact-form__name text-small">ник в Telegram</span>
        <input
          type="text"
          name="telegram"
          className="contact-form__input text-main"
          placeholder="@username"
          value={values.telegram}
          onChange={handleChange}
        />
      </label>

      <label className="contact-form__label">
        <span className="contact-form__name text-small">почта</span>
        <input
          type="email"
          name="email"
          className={`contact-form__input text-main${emailError ? ' is-invalid' : ''}`}
          placeholder="name@mail.com"
          autoComplete="email"
          aria-describedby="email-error"
          aria-invalid={Boolean(emailError)}
          value={values.email}
          onChange={handleChange}
          onBlur={handleEmailBlur}
        />
        <span className="contact-form__error text-small" id="email-error" aria-live="polite">
          {emailError}
        </span>
      </label>

      <div className="contact-form__actions">
        <button type="submit" className="btn btn--primary">
          отправить
        </button>
        <span className="contact-form__status text-main" id="contact-form-status" aria-live="polite">
          {statusMessage}
        </span>
      </div>
    </form>
  )
}
