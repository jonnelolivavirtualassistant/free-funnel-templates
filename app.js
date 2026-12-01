/* SUGAR RUSH — small, dependency-free behaviour. */
(() => {
  const C = window.FUNNEL || {}
  const $ = (s, r = document) => r.querySelector(s)
  const $$ = (s, r = document) => [...r.querySelectorAll(s)]

  // year
  $$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()))

  // checkout links
  $$('[data-checkout]').forEach((a) => {
    const url = a.dataset.checkout === 'vip' ? C.checkoutUrlVip : C.checkoutUrl
    if (url) a.href = url
  })

  // reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) } })
  }, { threshold: 0.12 })
  $$('.reveal').forEach((el) => io.observe(el))

  // sticky bar: hide near the top and while a form/pricing block is on screen
  const sticky = $('.sticky')
  if (sticky) {
    const targets = $$('[data-hide-sticky]')
    const update = () => {
      const nearTop = window.scrollY < 500
      const overTarget = targets.some((t) => {
        const r = t.getBoundingClientRect()
        return r.top < window.innerHeight && r.bottom > 0
      })
      sticky.classList.toggle('is-hidden', nearTop || overTarget)
    }
    addEventListener('scroll', update, { passive: true }); update()
  }

  // video embed
  const video = $('.video')
  if (video) {
    const play = $('.video__play', video)
    play?.addEventListener('click', () => {
      if (!C.videoUrl) return
      const f = document.createElement('iframe')
      f.src = C.videoUrl + (C.videoUrl.includes('?') ? '&' : '?') + 'autoplay=1'
      f.allow = 'autoplay; fullscreen; picture-in-picture'
      f.title = 'Video'
      video.appendChild(f); play.remove()
    })
  }

  // countdown to a real, fixed deadline
  const cd = $('[data-countdown]')
  if (cd) {
    const end = C.deadline ? new Date(C.deadline).getTime() : NaN
    if (isNaN(end) || end < Date.now()) {
      cd.closest('[data-countdown-wrap]')?.setAttribute('hidden', '')
    } else {
      const tick = () => {
        let s = Math.max(0, Math.floor((end - Date.now()) / 1000))
        const d = Math.floor(s / 86400); s -= d * 86400
        const h = Math.floor(s / 3600); s -= h * 3600
        const m = Math.floor(s / 60); s -= m * 60
        cd.innerHTML = [[d, 'days'], [h, 'hrs'], [m, 'min'], [s, 'sec']]
          .map(([n, l]) => `<div><b>${String(n).padStart(2, '0')}</b><span>${l}</span></div>`).join('')
      }
      tick(); setInterval(tick, 1000)
    }
  }

  // opt-in forms
  $$('form[data-optin]').forEach((form) => {
    const msg = $('.form-msg', form.parentElement) || $('.form-msg')
    form.addEventListener('submit', async (e) => {
      e.preventDefault()
      const data = Object.fromEntries(new FormData(form))
      if (!/\S+@\S+\.\S+/.test(data.email || '')) {
        if (msg) msg.textContent = 'Please enter a valid email address.'
        return
      }
      const btn = $('button[type=submit]', form)
      const label = btn.innerHTML
      btn.disabled = true; btn.textContent = 'Sending…'
      try {
        if (C.web3formsKey) {
          const res = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ access_key: C.web3formsKey, subject: 'New opt-in: ' + (data.name || data.email), ...data }),
          })
          if (!res.ok) throw new Error()
        }
        sessionStorage.setItem('optin-name', data.name || '')
        location.href = C.thankYouPage || 'thank-you.html'
      } catch {
        btn.disabled = false; btn.innerHTML = label
        if (msg) msg.textContent = 'Something went wrong. Please try again.'
      }
    })
  })

  // thank-you: personalise + confetti
  const nameEl = $('[data-name]')
  if (nameEl) {
    const n = sessionStorage.getItem('optin-name')
    if (n) nameEl.textContent = ', ' + n.split(' ')[0]
  }
  const canvas = $('#confetti')
  if (canvas && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = canvas.getContext('2d')
    const css = getComputedStyle(document.documentElement)
    const colors = ['--pink', '--orange', '--yellow', '--lilac', '--mint', '--blue'].map((v) => css.getPropertyValue(v).trim())
    const size = () => { canvas.width = innerWidth; canvas.height = innerHeight }
    size(); addEventListener('resize', size)
    const bits = Array.from({ length: 160 }, () => ({
      x: Math.random() * canvas.width, y: -20 - Math.random() * canvas.height * 0.6,
      w: 6 + Math.random() * 8, h: 8 + Math.random() * 10, r: Math.random() * Math.PI,
      vy: 2 + Math.random() * 3, vx: -1.5 + Math.random() * 3, vr: -0.1 + Math.random() * 0.2,
      c: colors[Math.floor(Math.random() * colors.length)],
    }))
    const start = performance.now()
    const draw = (t) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      bits.forEach((b) => {
        b.x += b.vx; b.y += b.vy; b.r += b.vr
        ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.r); ctx.fillStyle = b.c
        ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); ctx.restore()
      })
      if (t - start < 5000) requestAnimationFrame(draw)
      else ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
    requestAnimationFrame(draw)
  }
})()
