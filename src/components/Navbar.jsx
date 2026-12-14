import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, FileText, Globe2, Menu, Search, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import MegaDropdown from './MegaDropdown'
import { megaMenus } from '../config/megaMenus'
import { changeLanguage, languages } from '../i18n'

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState(null)
  const [languageOpen, setLanguageOpen] = useState(false)
  const navRef = useRef(null)
  const languageMenuRef = useRef(null)
  const triggerRefs = useRef({})
  const menuButtonRef = useRef(null)
  const closeTimerRef = useRef(null)
  const menuPinnedRef = useRef(false)
  const currentLanguage = languages.find(({ code }) => code === i18n.resolvedLanguage) || languages[0]

  useEffect(() => () => window.clearTimeout(closeTimerRef.current), [])

  const closeMenus = () => {
    window.clearTimeout(closeTimerRef.current)
    menuPinnedRef.current = false
    setActiveMenu(null)
    setMobileOpen(false)
  }

  const keepDropdownOpen = () => window.clearTimeout(closeTimerRef.current)

  const openDropdownOnHover = (id) => {
    keepDropdownOpen()
    if (!window.matchMedia('(min-width: 901px)').matches) return
    if (activeMenu === id && menuPinnedRef.current) return
    menuPinnedRef.current = false
    setActiveMenu(id)
  }

  const queueDropdownClose = () => {
    if (!window.matchMedia('(min-width: 901px)').matches || menuPinnedRef.current) return
    window.clearTimeout(closeTimerRef.current)
    closeTimerRef.current = window.setTimeout(() => {
      menuPinnedRef.current = false
      setActiveMenu(null)
    }, 140)
  }

  useEffect(() => {
    if (!activeMenu && !mobileOpen && !languageOpen) return undefined

    const closeOnOutsideClick = (event) => {
      if (!navRef.current?.contains(event.target)) {
        menuPinnedRef.current = false
        setActiveMenu(null)
        setMobileOpen(false)
        setLanguageOpen(false)
      } else if (languageOpen && !languageMenuRef.current?.contains(event.target)) {
        setLanguageOpen(false)
      }
    }

    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return
      if (languageOpen) setLanguageOpen(false)
      if (activeMenu) {
        menuPinnedRef.current = false
        setActiveMenu(null)
        if (mobileOpen) menuButtonRef.current?.focus()
        else triggerRefs.current[activeMenu]?.focus()
      }
      if (mobileOpen) {
        setMobileOpen(false)
        if (!activeMenu) menuButtonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [activeMenu, languageOpen, mobileOpen])

  const selectLanguage = (code) => {
    changeLanguage(code)
    setLanguageOpen(false)
    closeMenus()
  }

  const toggleMenu = (id) => {
    if (activeMenu === id && menuPinnedRef.current) {
      menuPinnedRef.current = false
      setActiveMenu(null)
    } else {
      menuPinnedRef.current = true
      setActiveMenu(id)
    }
  }

  return (
    <header className="navbar">
      <div className="nav-inner" ref={navRef}>
        <Link className="brand" to="/" onClick={closeMenus}>
          <span className="brand-mark"><FileText size={22} /></span>
          <span>PDF <span>Kigali</span></span>
        </Link>

        <nav className={mobileOpen ? 'nav-links open' : 'nav-links'} id="primary-navigation" aria-label={t('nav.primary')}>
          <Link className="nav-home-link" to="/" onClick={closeMenus}>{t('nav.home')}</Link>
          <Link className="nav-all-tools-link" to="/#tools" onClick={closeMenus}>{t('nav.allTools')}</Link>
          {megaMenus.map((menu) => {
            const expanded = activeMenu === menu.id
            const triggerId = `mega-trigger-${menu.id}`
            return (
              <div
                className={`nav-menu-item${expanded ? ' expanded' : ''}`}
                key={menu.id}
                onMouseEnter={() => openDropdownOnHover(menu.id)}
                onMouseLeave={queueDropdownClose}
              >
                <button
                  className="nav-menu-trigger"
                  type="button"
                  id={triggerId}
                  ref={(element) => { triggerRefs.current[menu.id] = element }}
                  aria-expanded={expanded}
                  aria-controls={`mega-dropdown-${menu.id}`}
                  aria-haspopup="true"
                  onClick={() => toggleMenu(menu.id)}
                  onKeyDown={(event) => {
                    if (event.key === 'ArrowDown') {
                      event.preventDefault()
                      menuPinnedRef.current = true
                      setActiveMenu(menu.id)
                      window.requestAnimationFrame(() => {
                        document.querySelector(`#mega-dropdown-${menu.id} a`)?.focus()
                      })
                    }
                  }}
                >
                  {t(menu.titleKey)} <ChevronDown size={14} aria-hidden="true" />
                </button>
                <MegaDropdown
                  menu={menu}
                  open={expanded}
                  onNavigate={closeMenus}
                />
              </div>
            )
          })}
        </nav>

        <div className="nav-actions">
          <Link className="search-button" to="/#tools" aria-label={t('nav.searchTools')} onClick={closeMenus}><Search size={19} /></Link>
          <div className="language-selector" ref={languageMenuRef}>
            <button
              className="language-toggle"
              type="button"
              aria-label={t('nav.language')}
              aria-haspopup="menu"
              aria-expanded={languageOpen}
              aria-controls="language-dropdown"
              onClick={() => setLanguageOpen((value) => !value)}
            >
              <Globe2 size={17} aria-hidden="true" />
              <span>{currentLanguage.shortCode}</span>
              <ChevronDown size={13} aria-hidden="true" />
            </button>
            {languageOpen && (
              <div className="language-dropdown" id="language-dropdown" role="menu" aria-label={t('nav.language')}>
                {languages.map(({ code, name }) => (
                  <button
                    className={currentLanguage.code === code ? 'language-option selected' : 'language-option'}
                    type="button"
                    role="menuitemradio"
                    aria-checked={currentLanguage.code === code}
                    key={code}
                    lang={code}
                    dir={code === 'ar' ? 'rtl' : 'ltr'}
                    onClick={() => selectLanguage(code)}
                  >
                    {name}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            className="menu-button"
            type="button"
            ref={menuButtonRef}
            aria-controls="primary-navigation"
            onClick={() => {
              setMobileOpen((value) => !value)
              menuPinnedRef.current = false
              setActiveMenu(null)
            }}
            aria-label={t('nav.toggleMenu')}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
