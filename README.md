# Free Funnel Templates: Sugar Rush

A bright, candy-colored 3-page sales funnel for coaches, course creators and digital product sellers.
**It's 100% free.** Use it, change it and use it for clients. No sign-up, no fee.

**Live demo:** [opt-in](https://jonnelolivavirtualassistant.github.io/free-funnel-templates/) · [sales page](https://jonnelolivavirtualassistant.github.io/free-funnel-templates/sales.html) · [thank-you](https://jonnelolivavirtualassistant.github.io/free-funnel-templates/thank-you.html)

It comes in two versions:

| Version | Best for | Where |
|---|---|---|
| **HTML** | Hosting free on GitHub Pages, Netlify or Cloudflare, with a working form and checkout links | the files in this repo |
| **Canva** | Editing visually in Canva with no code | [`canva/`](canva/README.md) |

![Opt-in page preview](canva/preview-optin.png)

## The three pages

| Page | File | Job |
|---|---|---|
| 1. Opt-in | `index.html` | Collect emails with a free lead magnet |
| 2. Sales page | `sales.html` | Sell your course, program or product |
| 3. Thank-you | `thank-you.html` | Confirm the sign-up, celebrate with confetti, and offer the next step |

## HTML quick start (about 15 minutes)

1. **Get the files.** Click **Code → Download ZIP** above, or **Use this template** to copy the repo into your own GitHub account.
2. **Edit your text.** Open each `.html` file in any text editor (VS Code, Notepad, TextEdit) and replace the placeholder words. Search for `YourBrand` and `[Your Name]` first.
3. **Set up your settings.** Open `config.js`:
   - `web3formsKey`: get a free key at [web3forms.com](https://web3forms.com) and paste it here. Opt-ins then land in your inbox. Leave it empty while testing.
   - `checkoutUrl` / `checkoutUrlVip`: paste your Stripe Payment Link, Gumroad, Lemon Squeezy, Stan or ThriveCart links.
   - `deadline`: a real enrollment close date, or leave it empty to hide the countdown.
   - `videoUrl`: a YouTube, Vimeo or Loom *embed* link for the sales-page video.
4. **Recolor it.** In `styles.css`, change the color variables at the top (`--pink`, `--yellow` and the rest). The whole kit updates.
5. **Add your photo.** Put your image in an `images/` folder and replace the `photo__ph` placeholder with `<img src="images/you.jpg" alt="Your name">`.
6. **Publish it** for free. On GitHub, go to **Settings → Pages → Deploy from branch → main**. On Netlify Drop or Cloudflare Pages, drag the folder in.

### Want to use an email platform instead of Web3Forms?
Replace the opt-in `<form>` with the embed form from ConvertKit (Kit), MailerLite, Flodesk or Mailchimp, then add the classes `optin` and `btn btn--candy` so it keeps the look.

## Honest-marketing notes
- The testimonials are **placeholders**. Only publish real reviews you have permission to use.
- The countdown only runs to a **real date** you set. It never fakes or resets the timer.
- Keep a visible unsubscribe link in your emails, and add your own Privacy and Terms pages (linked in the footer).

## License
Free under the [MIT License](LICENSE). Use it for personal or client projects, change anything, and keep or remove the credit as you like.

Fonts: Bricolage Grotesque, DM Sans and Caveat from Google Fonts (SIL Open Font License, free for commercial use). No stock photos are included. Every visual in the HTML version is pure CSS.

Made by [Jonnel Oliva](https://www.linkedin.com/in/jonnelolivavirtualassistant/).
