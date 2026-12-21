# Arch Beauty website

A one-page site. No build step, no accounts needed.

## 1. Fill in the placeholders
Open `index.html` and search for `[`. Every piece of text in square brackets is a placeholder:
town, prices, times, the "Good to know" answers, contact details and opening times.
Replace each one, or delete the line. Prices, healing times and "who it is not suitable for" must come from the artist.

- WhatsApp: search for `wa.me`. Use the country code and no leading zero, for example `447123456789`.
- Instagram: search for `[handle]`.
- Email: search for `name@example.com`.
- The 3D eyeliner description is marked `[Confirm with the artist]`. Use her own words.

## 2. Languages (English and Chinese)
The English text is in `index.html`. The Traditional Chinese text is in `js/i18n.js`, one line per piece of text. The 中文 / EN button in the header switches, and the choice is remembered. Linking to `?lang=zh` opens the Chinese version.
- If you change an English sentence in `index.html`, change the matching line in `js/i18n.js` too, or Chinese visitors will still see the old Chinese.
- Placeholders in `[square brackets]` appear in both languages. Replace them in both.
- Have a Chinese speaker read the Chinese wording before launch, especially the treatment names.

## 3. Connect the booking form
The form needs somewhere to send requests, because a GitHub Pages site cannot receive them by itself. Until you connect it, the form shows a "not connected" message.

**Option A: Google Sheet plus email (free, recommended)**
1. Create a new, private Google Sheet called "Arch Beauty requests". Do not publish it or share the link. It will hold clients' names and phone numbers.
2. In the sheet: Extensions, Apps Script. Delete the sample code and paste in `docs/booking-form-apps-script.gs`. Change `OWNER_EMAIL` at the top.
3. Deploy, New deployment, type "Web app". Execute as: Me. Who has access: Anyone. Click Deploy and approve the permissions.
4. Copy the Web app URL, open `js/config.js` and paste it between the quotes after `formEndpoint:`.
5. Upload the changed file to GitHub, then send a test request from the live site. A new row and an email should arrive.
6. If you later edit the script, use Deploy, Manage deployments, Edit, New version. The URL stays the same.

**Option B: Formspree (simplest, free for a few requests a month)**
Create a form at formspree.io, then paste its URL into `formEndpoint`. Requests are emailed to the artist.

**Option C: WhatsApp only**
Leave `formEndpoint` empty and set `whatsapp` in `js/config.js` (for example `447123456789`). The button then opens WhatsApp with the details already written, and the client presses send.

Form notes:
- The form asks for name, phone, optional email, treatment, preferred times and notes. It tells clients not to send health details there.
- It collects personal data, so add a short privacy notice (what you collect, why, how long you keep it) and put its link in the consent line. Check whether you need to register with the ICO.
- A hidden field catches most spam bots. There is no captcha.
- A request is not a booking. The success message says so, so reply to each one.

## 4. Add photos
Put photos in `images/`, resized to about 1600 pixels on the long side.
- Hero: replace the `<svg>` inside `<figure class="hero-frame">` with `<img src="images/hero.jpg" alt="[Describe the photo]">`. It is cropped to an arch shape.
- Results: replace each `<div class="ph">` block with `<img src="images/result-1.jpg" alt="[Describe the photo]" loading="lazy">`.
- Only post a client's photo with their written permission.
- Treatment drawings can later be swapped for real close-up photos in the same way.

## 5. Change the colours
At the top of `css/style.css`, change the values in `:root`. Everything follows.

## 6. See it on your computer
Double-click `index.html`, or run `python3 -m http.server` in this folder and open http://localhost:8000.

## 7. Publish it free (GitHub Pages)
1. Create a free GitHub account and a new public repository, for example `arch-beauty`.
2. Upload all the files in this folder.
3. In the repository: Settings, Pages, deploy from the `main` branch, root folder.
4. After a minute the site is at `https://YOUR-USERNAME.github.io/arch-beauty/`.

For a shorter address, buy a domain and add it under Settings, Pages, Custom domain.

## Before you publish
- Don't put a home address or home phone number on a public page.
- Check whether the local council requires registration or licence details for semi-permanent makeup, and add them in the footer if so.
- Don't promise results or healing times the artist wouldn't stand behind.
