import ContactForm from './ContactForm.jsx'
import { contactLinks } from '../data.js'

export default function Footer() {
  return (
    <footer id="contact">
      <div className="container">
        <h2>Для связи со мной</h2>
        <div className="contact__layout">
          <div className="contact__buttons">
            {contactLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="contact__social"
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
              >
                <span className="text-main">
                  {link.labelLines.map((line, index) => (
                    <span key={`${link.href}-${line}`}>
                      {line}
                      {index < link.labelLines.length - 1 ? <br /> : null}
                    </span>
                  ))}
                </span>
              </a>
            ))}
          </div>

          <ContactForm />
        </div>

        <div className="contact__handle" aria-label="@YRMIIR">
          <span className="contact__handle-logo" aria-hidden="true"></span>
        </div>
      </div>
    </footer>
  )
}
