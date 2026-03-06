import './styles/base.css'
import './styles/presentation.css'
import './styles/slide1.css'
import './styles/slide2.css'
import './styles/slide3.css'
import './styles/slide4.css'
import './styles/slide5.css'
import './styles/slide6.css'
import './styles/slide7.css'
import './styles/slide8.css'
import './styles/slide9.css'
import './styles/slide10.css'
import './styles/slide11.css'
import './styles/slide12.css'
import './styles/slide13.css'

import slide1 from './slides/slide1.js'
import slide2 from './slides/slide2.js'
import slide3 from './slides/slide3.js'
import slide4 from './slides/slide4.js'
import slide5 from './slides/slide5.js'
import slide6 from './slides/slide6.js'
import slide7 from './slides/slide7.js'
import slide8 from './slides/slide8.js'
import slide9 from './slides/slide9.js'
import slide10 from './slides/slide10.js'
import slide11 from './slides/slide11.js'
import slide12 from './slides/slide12.js'
import slide13 from './slides/slide13.js'

const slides = [
  slide1,
  slide2,
  slide3,
  slide4,
  slide5,
  slide6,
  slide7,
  slide8,
  slide9,
  slide10,
  slide11,
  slide12,
  slide13
]

document.addEventListener('DOMContentLoaded', () => {

  const app = document.querySelector('#app')
  if (!app) return

  const presentation = document.createElement('div')
  presentation.classList.add('presentation')
  app.appendChild(presentation)

  slides.forEach(slideHTML => {
    presentation.innerHTML += slideHTML.trim()
  })

  const progressBar = document.createElement('div')
  progressBar.classList.add('progress-bar')
  app.appendChild(progressBar)

  const counter = document.createElement('div')
  counter.classList.add('slide-counter')
  app.appendChild(counter)

  let currentSlide = 0
  const totalSlides = slides.length

  function restartAnimations(slide) {

    const animatedElements = slide.querySelectorAll(`
      .header-section,
      .bullet-item,
      .step-container,
      .step-item,
      .footer
    `)

    animatedElements.forEach(el => {
      el.style.animation = 'none'
      el.offsetHeight
      el.style.animation = ''
    })

  }

  function updateSlide() {

    presentation.style.transform = `translateX(-${currentSlide * 100}vw)`
    progressBar.style.width = `${((currentSlide + 1) / totalSlides) * 100}%`
    counter.textContent = `${currentSlide + 1} / ${totalSlides}`

    const allSlides = document.querySelectorAll('.slide')

    allSlides.forEach((slide, index) => {

      slide.classList.remove('active')

      if (index === currentSlide) {

        void slide.offsetWidth

        setTimeout(() => {

          slide.classList.add('active')

          restartAnimations(slide)

        }, 300)

      }

    })

  }

  /* ================= NAVEGACIÓN CON TECLADO ================= */

  document.addEventListener('keydown', e => {

    let slideChanged = false

    if (e.key === 'ArrowRight' && currentSlide < totalSlides - 1) {
      currentSlide++
      slideChanged = true
    }

    if (e.key === 'ArrowLeft' && currentSlide > 0) {
      currentSlide--
      slideChanged = true
    }

    if (slideChanged) {
      e.preventDefault()
      updateSlide()
    }

  })

  /* ================= SCROLL ================= */

  let scrollLock = false

  window.addEventListener('wheel', e => {

    if (scrollLock) return

    scrollLock = true

    if (e.deltaY > 0 && currentSlide < totalSlides - 1) currentSlide++
    if (e.deltaY < 0 && currentSlide > 0) currentSlide--

    updateSlide()

    setTimeout(() => {
      scrollLock = false
    }, 600)

  })

  /* ================= SWIPE ================= */

  let touchStartX = 0

  window.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX
  })

  window.addEventListener('touchend', e => {

    const diff = touchStartX - e.changedTouches[0].screenX

    if (diff > 50 && currentSlide < totalSlides - 1) currentSlide++
    if (diff < -50 && currentSlide > 0) currentSlide--

    updateSlide()

  })

  updateSlide()

})