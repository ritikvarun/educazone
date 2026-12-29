import { useState, useRef, useEffect } from 'react'
import { Search, ShoppingCart, User, X, ChevronDown, ChevronRight, Menu } from 'lucide-react'
import logoBadge from '../assets/educazone-badge.png'

const booksSolutionCategories = [
  { name: 'Question Bank', slug: 'question-bank' },
  { name: 'Sample Question Paper', slug: 'sample-question-paper' },
  { name: 'Previous Year Question', slug: 'previous-year-question' },
]

const booksSolutionSubjects = [
  { name: 'Math', slug: 'math' },
  { name: 'Science', slug: 'science' },
  { name: 'Social', slug: 'social' },
  {
    name: 'English',
    slug: 'english',
    subOptions: [
      { name: 'English R1', slug: 'r1' },
      { name: 'English R2', slug: 'r2' },
    ],
  },
  {
    name: 'Hindi',
    slug: 'hindi',
    subOptions: [
      { name: 'Hindi A', slug: 'hindi-a' },
      { name: 'Hindi B', slug: 'hindi-b' },
    ],
  },
]

const booksSolutionOptions = [
  { name: 'Class 9', slug: 'class-9', href: '/class-9' },
  { name: 'Class 10', slug: 'class-10', href: '/class-10' },
  { name: 'Class 11', slug: 'class-11', href: '/class-11' },
  { name: 'Class 12', slug: 'class-12', href: '/class-12' },
  { name: 'Entrance Exams', slug: 'entrance-exams', href: '/entrance-exams' },
  { name: 'K-8 Solutions', slug: 'k-8-solutions', href: '/k-8-solutions' },
  { name: 'K-8 E-Learning', slug: 'k-8-e-learning', href: '/k-8-e-learning' },
]

const freeMaterialOptions = [
  { name: 'CBSE', underlined: 'CBSE', suffix: '', href: '/cbse', key: 'cbse' },
  { name: 'NCERT', underlined: 'NCERT', suffix: '', href: '#ncert', key: 'ncert' },
]

const subNavItems = [
  { name: 'About Us', href: '#about-us' },
  { name: 'Books', href: '#books' },
  { name: 'Books Solution', isDropdown: true, dropdownType: 'booksSolution' },
  { name: 'Paid Test Series', href: '#paid-test-series' },
  { name: 'Free Material', isDropdown: true, dropdownType: 'freeMaterial' },
  { name: 'Previous Year Papers', href: '#previous-year-papers' },
  { name: 'Job Alerts', href: '#job-alerts' },
  { name: 'Blogs', href: '#blogs' },
  { name: 'Contact Us', href: '#contact-us' },
]

export default function Navbar({
  cartCount = 0,
  onNavigateHome,
  onNavigateBooksSolution,
  onNavigateCbse,
  currentPage = 'home'
}) {
  const isBooksPageActive = booksSolutionOptions.some((opt) => opt.slug === currentPage)
  const [searchQuery, setSearchQuery] = useState('')
  const [isBooksSolutionOpen, setIsBooksSolutionOpen] = useState(false)
  const [activeBooksClass, setActiveBooksClass] = useState(null)
  const [activeBooksCategory, setActiveBooksCategory] = useState(null)
  const [activeBooksSubject, setActiveBooksSubject] = useState(null)
  const [isFreeMaterialOpen, setIsFreeMaterialOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMobileBooksOpen, setIsMobileBooksOpen] = useState(false)
  const [mobileBooksClass, setMobileBooksClass] = useState(null)
  const [mobileBooksCategory, setMobileBooksCategory] = useState(null)
  const [mobileBooksSubject, setMobileBooksSubject] = useState(null)
  const [isMobileFreeMaterialOpen, setIsMobileFreeMaterialOpen] = useState(false)
  const booksDropdownRef = useRef(null)
  const freeMaterialDropdownRef = useRef(null)

  const closeBooksSolutionMenu = () => {
    setIsBooksSolutionOpen(false)
    setActiveBooksClass(null)
    setActiveBooksCategory(null)
    setActiveBooksSubject(null)
  }

  const handleDirectClassSelect = (e, classOpt, isMobile = false) => {
    if (isMobile) {
      setIsMobileMenuOpen(false)
      setIsMobileBooksOpen(false)
      setMobileBooksClass(null)
      setMobileBooksCategory(null)
      setMobileBooksSubject(null)
    } else {
      closeBooksSolutionMenu()
    }

    if (onNavigateBooksSolution) {
      e.preventDefault()
      onNavigateBooksSolution({
        classSlug: classOpt.slug,
        className: classOpt.name,
        category: '',
        subject: '',
      })
    }
  }

  const handleCategoryDirectSelect = (e, classOpt, categoryOpt, isMobile = false) => {
    if (isMobile) {
      setIsMobileMenuOpen(false)
      setIsMobileBooksOpen(false)
      setMobileBooksClass(null)
      setMobileBooksCategory(null)
      setMobileBooksSubject(null)
    } else {
      closeBooksSolutionMenu()
    }

    if (onNavigateBooksSolution) {
      e.preventDefault()
      onNavigateBooksSolution({
        classSlug: classOpt.slug,
        className: classOpt.name,
        category: categoryOpt.name,
        subject: '',
      })
    }
  }

  const handleSubjectSelect = (e, classOpt, categoryOpt, subjectOpt, isMobile = false) => {
    if (isMobile) {
      setIsMobileMenuOpen(false)
      setIsMobileBooksOpen(false)
      setMobileBooksClass(null)
      setMobileBooksCategory(null)
      setMobileBooksSubject(null)
    } else {
      closeBooksSolutionMenu()
    }

    if (onNavigateBooksSolution) {
      e.preventDefault()
      onNavigateBooksSolution({
        classSlug: classOpt.slug,
        className: classOpt.name,
        category: categoryOpt.name,
        subject: subjectOpt.name,
      })
    }
  }

  // Close dropdowns on click outside or Escape
  useEffect(() => {
    function handleClickOutside(event) {
      if (booksDropdownRef.current && !booksDropdownRef.current.contains(event.target)) {
        closeBooksSolutionMenu()
      }
      if (freeMaterialDropdownRef.current && !freeMaterialDropdownRef.current.contains(event.target)) {
        setIsFreeMaterialOpen(false)
      }
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        closeBooksSolutionMenu()
        setIsFreeMaterialOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMobileMenuOpen])

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md shadow-xs transition-all">
        
        {/* ================= DESKTOP VIEW (md and up) ================= */}
        <div className="hidden md:flex max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 items-center justify-between gap-6">
          {/* Left: Brand Logo */}
          <div className="flex items-center shrink-0">
            <a
              href="/"
              onClick={(e) => {
                if (onNavigateHome) {
                  e.preventDefault()
                  onNavigateHome()
                }
              }}
              className="flex items-center cursor-pointer"
            >
              <img
                src={logoBadge}
                alt="EducaZone Logo"
                className="h-13 sm:h-15 lg:h-16 w-auto object-contain transition-transform duration-200 hover:scale-[1.02]"
              />
            </a>
          </div>

          {/* Center: Search Bar with inner red button */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (searchQuery.trim()) {
                console.log('Searching for:', searchQuery)
              }
            }}
            className="flex-1 max-w-lg lg:max-w-xl mx-4"
          >
            <div className="relative flex items-center bg-white rounded-full border border-slate-200/90 hover:border-slate-300 focus-within:border-red-500 focus-within:ring-3 focus-within:ring-red-500/15 p-1.5 pl-4 transition-all shadow-2xs">
              <Search className="w-4.5 h-4.5 text-slate-400 shrink-0 mr-3 pointer-events-none" strokeWidth={1.8} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by exam, class or book — JEE, NEET, Class 10..."
                className="w-full bg-transparent text-slate-800 placeholder-slate-400 text-sm font-normal outline-none pr-1.5"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="p-1 mr-1 text-slate-400 hover:text-slate-600 rounded-full transition-colors cursor-pointer"
                  title="Clear"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="submit"
                className="shrink-0 bg-red-600 hover:bg-red-700 active:scale-95 text-white font-semibold text-sm px-5 py-2 rounded-full transition-all duration-200 shadow-xs cursor-pointer select-none"
              >
                Search
              </button>
            </div>
          </form>

          {/* Right Actions: Login & Cart (Wishlist Removed) */}
          <div className="flex items-center gap-6 shrink-0">
            <button
              type="button"
              className="flex flex-col items-center justify-center text-slate-800 hover:text-red-600 transition-colors group cursor-pointer"
            >
              <User className="w-5 h-5 text-slate-700 group-hover:text-red-600 transition-colors" strokeWidth={1.8} />
              <span className="text-[11px] font-medium mt-0.5 text-slate-600 group-hover:text-red-600">Login</span>
            </button>

            <button
              type="button"
              className="relative flex flex-col items-center justify-center text-slate-800 hover:text-red-600 transition-colors group cursor-pointer"
            >
              <div className="relative">
                <ShoppingCart className="w-5 h-5 text-slate-700 group-hover:text-red-600 transition-colors" strokeWidth={1.8} />
                <span className="absolute -top-1.5 -right-2 bg-red-600 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                  {cartCount}
                </span>
              </div>
              <span className="text-[11px] font-medium mt-0.5 text-slate-600 group-hover:text-red-600">Cart</span>
            </button>
          </div>
        </div>

        {/* ================= MOBILE VIEW (Row 1: Logo & Actions, Row 2: Search Bar) ================= */}
        <div className="md:hidden flex flex-col">
          {/* Row 1: Hamburger + Logo on Left, Login + Cart on Right */}
          <div className="px-3.5 py-2.5 flex items-center justify-between">
            {/* Left: Hamburger Button + Logo */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-1.5 -ml-1 text-slate-800 hover:text-red-600 transition-colors cursor-pointer active:scale-95 rounded-lg"
                aria-label="Open Navigation Menu"
              >
                <Menu className="w-6 h-6 stroke-[2]" />
              </button>

              <a
                href="/"
                onClick={(e) => {
                  if (onNavigateHome) {
                    e.preventDefault()
                    onNavigateHome()
                  }
                }}
                className="flex items-center cursor-pointer"
              >
                <img
                  src={logoBadge}
                  alt="EducaZone Logo"
                  className="h-11 sm:h-12 w-auto object-contain"
                />
              </a>
            </div>

            {/* Right: Login, Cart (Wishlist removed) */}
            <div className="flex items-center gap-4">
              <button
                type="button"
                className="flex flex-col items-center justify-center text-slate-800 hover:text-red-600 transition-colors group cursor-pointer"
              >
                <User className="w-5 h-5 text-slate-800 group-hover:text-red-600 transition-colors" strokeWidth={1.8} />
                <span className="text-[10px] font-medium mt-0.5 text-slate-600 group-hover:text-red-600">Login</span>
              </button>

              <button
                type="button"
                className="relative flex flex-col items-center justify-center text-slate-800 hover:text-red-600 transition-colors group cursor-pointer"
              >
                <div className="relative">
                  <ShoppingCart className="w-5 h-5 text-slate-800 group-hover:text-red-600 transition-colors" strokeWidth={1.8} />
                  <span className="absolute -top-1.5 -right-2 bg-red-600 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                    {cartCount}
                  </span>
                </div>
                <span className="text-[10px] font-medium mt-0.5 text-slate-600 group-hover:text-red-600">Cart</span>
              </button>
            </div>
          </div>

          {/* Row 2: Full-width Search Bar with Red Border */}
          <div className="px-3.5 pb-2.5">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (searchQuery.trim()) {
                  console.log('Searching for:', searchQuery)
                }
              }}
              className="w-full"
            >
              <div className="relative flex items-center bg-white rounded-full border border-red-500 px-3.5 py-2 shadow-2xs">
                <Search className="w-4 h-4 text-slate-400 shrink-0 mr-2.5 pointer-events-none" strokeWidth={1.8} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by exam, class, or book — JEE, NEET, Class 10..."
                  className="w-full bg-transparent text-slate-800 placeholder-slate-400 text-xs font-normal outline-none pr-1.5"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="p-1 mr-0.5 text-slate-400 hover:text-slate-600 rounded-full transition-colors cursor-pointer"
                    title="Clear"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* ================= SUB NAVBAR ROW (Desktop & Tablet) ================= */}
        <nav className="hidden md:block w-full border-t border-slate-200/60 bg-white/95 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ul className="flex items-center justify-center gap-5 sm:gap-7 md:gap-9 py-2.5 overflow-x-auto sm:overflow-visible whitespace-nowrap no-scrollbar text-xs sm:text-sm font-medium text-slate-700">
              {subNavItems.map((item) => (
                <li key={item.name} className="shrink-0">
                  {item.isDropdown && item.dropdownType === 'booksSolution' ? (
                    <div className="relative inline-block text-left" ref={booksDropdownRef}>
                      <button
                        type="button"
                        onClick={() => {
                          if (isBooksSolutionOpen) {
                            closeBooksSolutionMenu()
                          } else {
                            setIsBooksSolutionOpen(true)
                            setIsFreeMaterialOpen(false)
                          }
                        }}
                        className={`inline-flex items-center gap-1 py-0.5 cursor-pointer font-medium transition-colors duration-150 ${
                          isBooksSolutionOpen || isBooksPageActive ? 'text-red-600 font-semibold' : 'hover:text-red-600'
                        }`}
                        aria-expanded={isBooksSolutionOpen}
                      >
                        <span>{item.name}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isBooksSolutionOpen ? 'rotate-180 text-red-600' : 'text-slate-500'
                          }`}
                        />
                      </button>

                      {/* Multi-Level Cascading Dropdown Menu in RBW Theme */}
                      {isBooksSolutionOpen && (
                        <div className="absolute left-0 top-full mt-2 bg-white rounded-md shadow-2xl border border-slate-200/90 z-50 overflow-hidden text-left animate-in fade-in slide-in-from-top-1 duration-150">
                          {/* Top Red Accent Stripe */}
                          <div className="h-[3px] bg-red-600 w-full" />

                          <div className="flex items-stretch">
                            {/* Level 1: Class / Program List (Hover to preview submenu, Click to open page directly) */}
                            <ul className="w-40 sm:w-48 shrink-0 divide-y divide-slate-100 py-0.5 bg-white">
                              {booksSolutionOptions.map((opt) => {
                                const isSelected = activeBooksClass?.slug === opt.slug
                                return (
                                  <li
                                    key={opt.slug}
                                    onMouseEnter={() => {
                                      if (activeBooksClass?.slug !== opt.slug) {
                                        setActiveBooksClass(opt)
                                        setActiveBooksCategory(null)
                                        setActiveBooksSubject(null)
                                      }
                                    }}
                                  >
                                    <a
                                      href={opt.href}
                                      onClick={(e) => handleDirectClassSelect(e, opt, false)}
                                      className={`w-full flex items-center justify-between px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-bold tracking-tight transition-all duration-150 cursor-pointer text-left ${
                                        isSelected
                                          ? 'text-red-600 bg-red-50/80'
                                          : opt.slug === 'class-9' && !activeBooksClass
                                          ? 'text-red-600 bg-red-50/40 hover:bg-red-50 hover:text-red-700'
                                          : 'text-slate-900 hover:text-red-600 hover:bg-red-50/50'
                                      }`}
                                    >
                                      <span>{opt.name}</span>
                                      <ChevronRight
                                        className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                                          isSelected ? 'text-red-600 translate-x-0.5' : 'text-slate-400'
                                        }`}
                                      />
                                    </a>
                                  </li>
                                )
                              })}
                            </ul>

                            {/* Level 2: Question Bank, Sample Question Paper, Previous Year Question */}
                            {activeBooksClass && (
                              <div className="w-48 sm:w-56 shrink-0 border-l border-slate-200/80 bg-slate-50/40 flex flex-col">
                                <a
                                  href={activeBooksClass.href}
                                  onClick={(e) => handleDirectClassSelect(e, activeBooksClass, false)}
                                  className="px-4 py-2 bg-slate-50 hover:bg-red-50 border-b border-slate-200/70 text-[10px] font-extrabold uppercase tracking-wider text-slate-600 hover:text-red-600 flex items-center justify-between transition-colors"
                                >
                                  <span>{activeBooksClass.name}</span>
                                  <span className="text-[9px] text-red-600">View All &rarr;</span>
                                </a>
                                <ul className="divide-y divide-slate-100 py-0.5 flex-1">
                                  {booksSolutionCategories.map((cat) => {
                                    const isCatSelected = activeBooksCategory?.slug === cat.slug
                                    return (
                                      <li
                                        key={cat.slug}
                                        onMouseEnter={() => {
                                          if (activeBooksCategory?.slug !== cat.slug) {
                                            setActiveBooksCategory(cat)
                                            setActiveBooksSubject(null)
                                          }
                                        }}
                                      >
                                        <a
                                          href={activeBooksClass.href}
                                          onClick={(e) =>
                                            handleCategoryDirectSelect(e, activeBooksClass, cat, false)
                                          }
                                          className={`w-full flex items-center justify-between gap-2 px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-bold tracking-tight transition-all duration-150 cursor-pointer text-left whitespace-normal ${
                                            isCatSelected
                                              ? 'text-red-600 bg-red-50/90'
                                              : 'text-slate-800 hover:text-red-600 hover:bg-white'
                                          }`}
                                        >
                                          <span>{cat.name}</span>
                                          <ChevronRight
                                            className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                                              isCatSelected ? 'text-red-600 translate-x-0.5' : 'text-slate-400'
                                            }`}
                                          />
                                        </a>
                                      </li>
                                    )
                                  })}
                                </ul>
                              </div>
                            )}

                            {/* Level 3: Subjects (Math, Science, Social, English, Hindi) */}
                            {activeBooksClass && activeBooksCategory && (
                              <div className="w-36 sm:w-44 shrink-0 border-l border-slate-200/80 bg-white flex flex-col">
                                <div className="px-4 py-2 bg-red-50/60 border-b border-red-100 text-[10px] font-extrabold uppercase tracking-wider text-red-600 truncate">
                                  {activeBooksCategory.name}
                                </div>
                                <ul className="divide-y divide-slate-100 py-0.5 flex-1">
                                  {booksSolutionSubjects.map((subj) => {
                                    const hasSubOptions = Boolean(subj.subOptions?.length)
                                    const isSubjSelected = activeBooksSubject?.slug === subj.slug
                                    return (
                                      <li
                                        key={subj.slug}
                                        onMouseEnter={() => {
                                          if (hasSubOptions) {
                                            setActiveBooksSubject(subj)
                                          } else if (activeBooksSubject) {
                                            setActiveBooksSubject(null)
                                          }
                                        }}
                                      >
                                        <a
                                          href={activeBooksClass.href}
                                          onClick={(e) =>
                                            handleSubjectSelect(e, activeBooksClass, activeBooksCategory, subj, false)
                                          }
                                          className={`flex items-center justify-between px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-bold transition-all duration-150 ${
                                            isSubjSelected
                                              ? 'text-red-600 bg-red-50/90'
                                              : 'text-slate-800 hover:text-red-600 hover:bg-red-50/60'
                                          }`}
                                        >
                                          <span>{subj.name}</span>
                                          {hasSubOptions ? (
                                            <ChevronRight
                                              className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                                                isSubjSelected ? 'text-red-600 translate-x-0.5' : 'text-slate-400'
                                              }`}
                                            />
                                          ) : (
                                            <span className="text-red-500/70 text-xs font-extrabold">&rsaquo;</span>
                                          )}
                                        </a>
                                      </li>
                                    )
                                  })}
                                </ul>
                              </div>
                            )}

                            {/* Level 4: Subject Variants (English R1/R2, Hindi A/B) */}
                            {activeBooksClass && activeBooksCategory && activeBooksSubject?.subOptions && (
                              <div className="w-36 sm:w-44 shrink-0 border-l border-slate-200/80 bg-slate-50/30 flex flex-col">
                                <div className="px-4 py-2 bg-slate-100/80 border-b border-slate-200/70 text-[10px] font-extrabold uppercase tracking-wider text-slate-600 truncate">
                                  {activeBooksSubject.name}
                                </div>
                                <ul className="divide-y divide-slate-100 py-0.5 flex-1">
                                  {activeBooksSubject.subOptions.map((subOpt) => (
                                    <li key={subOpt.slug}>
                                      <a
                                        href={activeBooksClass.href}
                                        onClick={(e) =>
                                          handleSubjectSelect(e, activeBooksClass, activeBooksCategory, subOpt, false)
                                        }
                                        className="flex items-center justify-between px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-slate-800 hover:text-red-600 hover:bg-red-50/70 transition-all duration-150"
                                      >
                                        <span>{subOpt.name}</span>
                                        <span className="text-red-500/70 text-xs font-extrabold">&rsaquo;</span>
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : item.isDropdown && item.dropdownType === 'freeMaterial' ? (
                    <div className="relative inline-block text-left" ref={freeMaterialDropdownRef}>
                      <button
                        type="button"
                        onClick={() => {
                          setIsFreeMaterialOpen((prev) => !prev)
                          setIsBooksSolutionOpen(false)
                        }}
                        className={`inline-flex items-center gap-1 py-0.5 cursor-pointer font-medium transition-colors duration-150 ${
                          isFreeMaterialOpen || currentPage === 'cbse' ? 'text-red-600 font-semibold' : 'hover:text-red-600'
                        }`}
                        aria-expanded={isFreeMaterialOpen}
                      >
                        <span>{item.name}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isFreeMaterialOpen ? 'rotate-180 text-red-600' : 'text-slate-500'
                          }`}
                        />
                      </button>

                      {/* Dropdown Menu matching user's screenshot */}
                      {isFreeMaterialOpen && (
                        <div className="absolute left-0 top-full mt-2 w-48 sm:w-52 bg-white rounded-md shadow-2xl border border-slate-200/90 z-50 overflow-hidden text-left animate-in fade-in slide-in-from-top-1 duration-150">
                          {/* Top Red Accent Stripe */}
                          <div className="h-[3px] bg-red-600 w-full" />

                          {/* List Items with Dividers */}
                          <ul className="divide-y divide-slate-100 py-0.5">
                            {freeMaterialOptions.map((opt) => (
                              <li key={opt.key}>
                                <a
                                  href={opt.href}
                                  onClick={(e) => {
                                    setIsFreeMaterialOpen(false)
                                    if (opt.key === 'cbse' && onNavigateCbse) {
                                      e.preventDefault()
                                      onNavigateCbse()
                                    }
                                  }}
                                  className={`flex items-center justify-between px-4 py-2.5 sm:py-3 transition-colors duration-150 group cursor-pointer ${
                                    opt.key === 'cbse' && currentPage === 'cbse'
                                      ? 'bg-red-50/70 text-red-600'
                                      : 'hover:bg-slate-50'
                                  }`}
                                >
                                  {/* Text with red underline like reference screenshot */}
                                  <span className="font-bold text-slate-900 group-hover:text-red-600 text-xs sm:text-sm tracking-wide transition-colors">
                                    <span className="border-b-2 border-red-600 pb-0.5">{opt.underlined}</span>
                                    {opt.suffix}
                                  </span>

                                  {/* Bold Double Chevron (») */}
                                  <span className="text-slate-900 group-hover:text-red-600 font-extrabold text-sm sm:text-base leading-none select-none transition-colors">
                                    &raquo;
                                  </span>
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ) : (
                    <a
                      href={item.href}
                      className="hover:text-red-600 transition-colors duration-150 py-0.5 inline-block"
                    >
                      {item.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </nav>

      </header>

      {/* ================= MOBILE MENU DRAWER (Outside header to prevent backdrop-filter containment) ================= */}
      {/* Backdrop */}
      <div
        onClick={() => setIsMobileMenuOpen(false)}
        className={`fixed inset-0 bg-black/60 backdrop-blur-xs z-[998] transition-opacity duration-300 md:hidden ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden="true"
      />

      {/* Full-height Drawer from Left */}
      <aside
        className={`fixed inset-y-0 left-0 h-screen h-dvh w-[300px] max-w-[85vw] bg-white z-[999] shadow-2xl flex flex-col transition-transform duration-300 ease-in-out md:hidden border-r border-slate-200 ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Mobile Navigation Drawer"
      >
        {/* Top Red Accent Line */}
        <div className="h-1 bg-red-600 w-full shrink-0" />

        {/* Drawer Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200/80 shrink-0">
          <a
            href="/"
            onClick={(e) => {
              setIsMobileMenuOpen(false)
              if (onNavigateHome) {
                e.preventDefault()
                onNavigateHome()
              }
            }}
            className="flex items-center cursor-pointer"
          >
            <img src={logoBadge} alt="EducaZone Logo" className="h-11 w-auto object-contain" />
          </a>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-1.5 rounded-full text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-4 py-3">
          {/* Navigation Links in RBW Theme */}
          <nav>
            <ul className="space-y-1">
              {subNavItems.map((item) => (
                <li key={item.name}>
                  {item.isDropdown && item.dropdownType === 'booksSolution' ? (
                    <div>
                      <button
                        type="button"
                        onClick={() => {
                          setIsMobileBooksOpen((prev) => {
                            if (prev) {
                              setMobileBooksClass(null)
                              setMobileBooksCategory(null)
                              setMobileBooksSubject(null)
                            }
                            return !prev
                          })
                        }}
                        className={`w-full flex items-center justify-between py-2.5 px-3.5 rounded-xl font-bold text-sm transition-all text-left cursor-pointer ${
                          isMobileBooksOpen || isBooksPageActive
                            ? 'bg-red-600 text-white shadow-sm'
                            : 'bg-red-50 text-red-600 border border-red-200/80 hover:bg-red-100/70'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              isMobileBooksOpen || isBooksPageActive ? 'bg-white' : 'bg-red-600 animate-pulse'
                            }`}
                          />
                          <span>{item.name}</span>
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isMobileBooksOpen ? 'rotate-180 text-white' : 'text-red-600'
                          }`}
                        />
                      </button>

                      {/* Expandable Multi-Level Accordion for Books Solution */}
                      {isMobileBooksOpen && (
                        <div className="mt-1.5 ml-2 pl-3 border-l-2 border-red-600 bg-red-50/40 rounded-r-xl py-1">
                          <ul className="space-y-0.5">
                            {booksSolutionOptions.map((opt) => {
                              const isClassOpen = mobileBooksClass === opt.slug
                              return (
                                <li key={opt.slug}>
                                  <div
                                    className={`flex items-center justify-between rounded-lg transition-colors ${
                                      isClassOpen
                                        ? 'text-red-600 bg-red-100/80'
                                        : 'text-slate-800 hover:text-red-600 hover:bg-white'
                                    }`}
                                  >
                                    <a
                                      href={opt.href}
                                      onClick={(e) => handleDirectClassSelect(e, opt, true)}
                                      className="flex-1 py-2 pl-3 pr-2 text-xs font-bold text-left"
                                    >
                                      {opt.name}
                                    </a>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        if (isClassOpen) {
                                          setMobileBooksClass(null)
                                          setMobileBooksCategory(null)
                                          setMobileBooksSubject(null)
                                        } else {
                                          setMobileBooksClass(opt.slug)
                                          setMobileBooksCategory(null)
                                          setMobileBooksSubject(null)
                                        }
                                      }}
                                      aria-label={`Toggle ${opt.name} categories`}
                                      className="p-2 cursor-pointer"
                                    >
                                      <ChevronDown
                                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                          isClassOpen ? 'rotate-180 text-red-600' : 'text-slate-400'
                                        }`}
                                      />
                                    </button>
                                  </div>

                                  {/* Level 2: Categories */}
                                  {isClassOpen && (
                                    <div className="mt-1 ml-2 pl-2.5 border-l-2 border-red-300 space-y-0.5 py-0.5">
                                      <a
                                        href={opt.href}
                                        onClick={(e) => handleDirectClassSelect(e, opt, true)}
                                        className="block py-1.5 px-2.5 text-[11px] font-extrabold text-red-600 hover:bg-white rounded-md transition-colors"
                                      >
                                        View All {opt.name} &rarr;
                                      </a>
                                      {booksSolutionCategories.map((cat) => {
                                        const isCatOpen = mobileBooksCategory === cat.slug
                                        return (
                                          <div key={cat.slug}>
                                            <button
                                              type="button"
                                              onClick={() => {
                                                if (isCatOpen) {
                                                  setMobileBooksCategory(null)
                                                  setMobileBooksSubject(null)
                                                } else {
                                                  setMobileBooksCategory(cat.slug)
                                                  setMobileBooksSubject(null)
                                                }
                                              }}
                                              className={`w-full flex items-center justify-between py-1.5 px-2.5 text-[11px] font-bold rounded-md transition-colors cursor-pointer text-left ${
                                                isCatOpen
                                                  ? 'text-red-600 bg-white shadow-2xs'
                                                  : 'text-slate-700 hover:text-red-600 hover:bg-white/80'
                                              }`}
                                            >
                                              <span>{cat.name}</span>
                                              <ChevronDown
                                                className={`w-3 h-3 shrink-0 transition-transform duration-200 ${
                                                  isCatOpen ? 'rotate-180 text-red-600' : 'text-slate-400'
                                                }`}
                                              />
                                            </button>

                                            {/* Level 3: Subjects */}
                                            {isCatOpen && (
                                              <ul className="mt-1 ml-2 pl-2.5 border-l border-slate-300 space-y-0.5 py-0.5">
                                                {booksSolutionSubjects.map((subj) => {
                                                  const hasSubOptions = Boolean(subj.subOptions?.length)
                                                  const isSubjOpen = mobileBooksSubject === subj.slug
                                                  return (
                                                    <li key={subj.slug}>
                                                      {hasSubOptions ? (
                                                        <div>
                                                          <button
                                                            type="button"
                                                            onClick={() =>
                                                              setMobileBooksSubject(isSubjOpen ? null : subj.slug)
                                                            }
                                                            className={`w-full flex items-center justify-between py-1.5 px-2.5 text-[11px] font-semibold rounded-md transition-colors cursor-pointer text-left ${
                                                              isSubjOpen
                                                                ? 'text-red-600 bg-white'
                                                                : 'text-slate-700 hover:text-red-600 hover:bg-white'
                                                            }`}
                                                          >
                                                            <span>{subj.name}</span>
                                                            <ChevronDown
                                                              className={`w-3 h-3 shrink-0 transition-transform duration-200 ${
                                                                isSubjOpen ? 'rotate-180 text-red-600' : 'text-slate-400'
                                                              }`}
                                                            />
                                                          </button>

                                                          {/* Level 4: English R1/R2, Hindi A/B */}
                                                          {isSubjOpen && (
                                                            <ul className="mt-0.5 ml-2 pl-2.5 border-l border-red-200 space-y-0.5 py-0.5">
                                                              {subj.subOptions.map((subOpt) => (
                                                                <li key={subOpt.slug}>
                                                                  <a
                                                                    href={opt.href}
                                                                    onClick={(e) =>
                                                                      handleSubjectSelect(e, opt, cat, subOpt, true)
                                                                    }
                                                                    className="block py-1.5 px-2.5 text-[11px] font-semibold text-slate-600 hover:text-red-600 hover:bg-white rounded-md transition-colors"
                                                                  >
                                                                    {subOpt.name}
                                                                  </a>
                                                                </li>
                                                              ))}
                                                            </ul>
                                                          )}
                                                        </div>
                                                      ) : (
                                                        <a
                                                          href={opt.href}
                                                          onClick={(e) =>
                                                            handleSubjectSelect(e, opt, cat, subj, true)
                                                          }
                                                          className="block py-1.5 px-2.5 text-[11px] font-semibold text-slate-700 hover:text-red-600 hover:bg-white rounded-md transition-colors"
                                                        >
                                                          {subj.name}
                                                        </a>
                                                      )}
                                                    </li>
                                                  )
                                                })}
                                              </ul>
                                            )}
                                          </div>
                                        )
                                      })}
                                    </div>
                                  )}
                                </li>
                              )
                            })}
                          </ul>
                        </div>
                      )}
                    </div>
                  ) : item.isDropdown && item.dropdownType === 'freeMaterial' ? (
                    <div>
                      <button
                        type="button"
                        onClick={() => setIsMobileFreeMaterialOpen((prev) => !prev)}
                        className={`w-full flex items-center justify-between py-2.5 px-3.5 rounded-xl font-bold text-sm transition-all text-left cursor-pointer ${
                          isMobileFreeMaterialOpen || currentPage === 'cbse'
                            ? 'bg-red-600 text-white shadow-sm'
                            : 'bg-red-50 text-red-600 border border-red-200/80 hover:bg-red-100/70'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              isMobileFreeMaterialOpen || currentPage === 'cbse' ? 'bg-white' : 'bg-red-600 animate-pulse'
                            }`}
                          />
                          <span>{item.name}</span>
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isMobileFreeMaterialOpen ? 'rotate-180 text-white' : 'text-red-600'
                          }`}
                        />
                      </button>

                      {/* Expandable Accordion for Free Material */}
                      {isMobileFreeMaterialOpen && (
                        <div className="mt-1.5 ml-2 pl-3 border-l-2 border-red-600 bg-red-50/40 rounded-r-xl py-1">
                          <ul className="space-y-0.5">
                            {freeMaterialOptions.map((opt) => (
                              <li key={opt.key}>
                                <a
                                  href={opt.href}
                                  onClick={(e) => {
                                    setIsMobileMenuOpen(false)
                                    if (opt.key === 'cbse' && onNavigateCbse) {
                                      e.preventDefault()
                                      onNavigateCbse()
                                    }
                                  }}
                                  className={`flex items-center justify-between py-2 px-3 text-xs font-bold rounded-lg transition-colors ${
                                    opt.key === 'cbse' && currentPage === 'cbse'
                                      ? 'text-red-600 bg-red-100/70'
                                      : 'text-slate-800 hover:text-red-600 hover:bg-white'
                                  }`}
                                >
                                  <span>
                                    <span className="border-b-2 border-red-600 pb-0.5">{opt.underlined}</span>
                                    {opt.suffix}
                                  </span>
                                  <span className="text-slate-900 font-black text-xs">&raquo;</span>
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ) : (
                    <a
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-2.5 px-3 rounded-xl font-bold text-sm text-slate-900 hover:bg-red-50/60 hover:text-red-600 transition-colors"
                    >
                      {item.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Drawer Footer */}
        <div className="p-4 border-t border-slate-200/80 bg-slate-50/60 text-xs text-slate-500 flex items-center justify-between shrink-0">
          <span className="font-semibold text-slate-700">EducaZone</span>
          <span className="text-[11px] font-bold text-red-600 tracking-wider">LEARN | GROW | SUCCEED</span>
        </div>
      </aside>
    </>
  )
}
