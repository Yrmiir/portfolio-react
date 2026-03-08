import { useEffect, useRef, useState } from 'react'

const navLinks = [
  { href: '#about', label: 'обо мне' },
  { href: '#portfolio', label: 'портфолио' },
  { href: '#contact', label: 'контакты' },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const headerRef = useRef(null)

  useEffect(() => {
    const closeMenu = () => {
      setIsMenuOpen(false)
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeMenu()
      }
    }

    const handleResize = () => {
      if (window.innerWidth > 576) {
        closeMenu()
      }
    }

    const handlePointerDown = (event) => {
      if (window.innerWidth > 576 || !isMenuOpen) {
        return
      }

      if (
        headerRef.current &&
        event.target instanceof Node &&
        !headerRef.current.contains(event.target)
      ) {
        closeMenu()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('resize', handleResize)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [isMenuOpen])

  const toggleMenu = () => {
    if (window.innerWidth > 576) {
      return
    }

    setIsMenuOpen((current) => !current)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header
      className={`header text-accent${isMenuOpen ? ' is-menu-open' : ''}`}
      ref={headerRef}
    >
      <div className="header__inner">
        <a href="#contact">@yrmiir</a>

        <button
          className="header__menu-btn"
          type="button"
          aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={isMenuOpen}
          aria-controls="header-nav"
          onClick={toggleMenu}
        >
          <span className="header__menu-icon" aria-hidden="true"></span>
        </button>

        <nav className="header__nav" id="header-nav" aria-label="Основная навигация">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="header__link"
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
