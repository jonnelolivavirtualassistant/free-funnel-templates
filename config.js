/* ============================================================
   SUGAR RUSH — your settings. This is the only file most
   buyers need to touch besides the text in the HTML.
   ============================================================ */
window.FUNNEL = {
  // Free form inbox: get a key at https://web3forms.com (no account needed).
  // Leave empty to skip sending and just go to the thank-you page (good for testing).
  web3formsKey: '',

  // Where the opt-in form sends people after they sign up.
  thankYouPage: 'thank-you.html',

  // Your checkout link (Stripe Payment Link, Gumroad, Lemon Squeezy, Stan, ThriveCart…).
  // Every button with data-checkout uses it.
  checkoutUrl: '#pricing',
  checkoutUrlVip: '#pricing',

  // Optional launch deadline for the sales-page countdown, e.g. '2027-01-15T23:59:00-05:00'.
  // Use a REAL date. Leave empty to hide the countdown. (No fake resetting timers.)
  deadline: '',

  // Optional video embed URL for the sales page (YouTube/Vimeo/Loom embed link).
  videoUrl: '',
}
