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

## 3. Set up the booking section
Open `js/config.js` and choose how clients book by setting `mode`:

| mode | What visitors see | Use it for |
|---|---|---|
| `'whatsapp'` | WhatsApp and Call buttons. The enquiry form opens WhatsApp with the details already written. On phones a WhatsApp and Call bar stays at the bottom of the screen. | Salons, karaoke places and anyone who already takes bookings by WhatsApp or phone. This is the default. |
| `'form'` | The enquiry form is sent to you and saved in a Google Sheet. | Businesses that want requests emailed to them. Needs the setup below. |
| `'link'` | A "Book online" button that opens their booking page. | Anyone already using Fresha, Booksy, Setmore, Calendly or Square. |
| `'embed'` | Their booking calendar shown inside the page. | Same as above, if the tool allows embedding. |

Also fill in `whatsapp` (country code first, no plus and no leading zero, for example `447123456789`) and `phone` (for example `020 7123 4567`). Empty values hide the matching buttons.
For `link` and `embed`, copy the booking page address from the client's own booking tool into `bookingUrl`. The client keeps their own account and login.

**Setting up mode `'form'` (Google Sheet plus email, free)**
1. Create a new, private Google Sheet called "Arch Beauty requests". Do not publish it or share the link. It will hold clients' names and phone numbers.
2. In the sheet: Extensions, Apps Script. Delete the sample code and paste in `docs/booking-form-apps-script.gs`. Change `OWNER_EMAIL` at the top.
3. Deploy, New deployment, type "Web app". Execute as: Me. Who has access: Anyone. Click Deploy and approve the permissions.
4. Copy the Web app URL and paste it between the quotes after `formEndpoint:` in `js/config.js`, and set `mode: 'form'`.
5. Upload the changed file to GitHub, then send a test request from the live site. A new row and an email should arrive.
6. If you later edit the script, use Deploy, Manage deployments, Edit, New version. The URL stays the same.
You can use Formspree instead: create a form at formspree.io and paste its URL into `formEndpoint`.

Notes:
- The form asks for name, phone, optional email, treatment, preferred times and notes, and tells clients not to send health details.
- Modes `'form'` collects personal data, so add a short privacy notice (what you collect, why, how long you keep it) and put its link in the consent line. Check whether you need to register with the ICO.
- A hidden field catches most spam bots. There is no captcha.
- Embedded booking widgets can set cookies. A plain `link` button is simpler for privacy. Check the tool's cookie details if you embed.
- Check the booking works on a phone every few months, because a booking tool can change its embed code.

## 4. Add photos
Photos live in the `images/` folder and are already in place for the hero, one treatment and two before and after results. To replace one, save a new file with exactly the same name (JPG, about 1000 to 1600 pixels wide). There is no code to edit.

| File name | Where it appears |
|---|---|
| `hero.jpg` | The photo beside the headline at the top |
| `treatment-1.jpg` to `treatment-5.jpg` | Replaces the drawing for each treatment, in order: ombré powder, nano hair stroke, 4D combo, micro-nano eyeliner, 3D eyeliner. `treatment-2.jpg` is already added. Any you leave out keep their drawing |
| `wedding.jpg` | The photo beside Wedding and events makeup in Our services. Until you add it, a placeholder box shows |
| `result-1-before.jpg`, `result-1-after.jpg`, `result-2-before.jpg`, `result-2-after.jpg` | The Results section. The "Before" and "After" labels are added by the page, so use plain photos without text on them. To add a third pair, copy one of the Results list items in `index.html` |

- The result photos are wide strips about 8 to 3 in shape. Crop new ones to the same shape.
- Only post a client's photo with their written permission.

## 5. Change the colours
At the top of `css/style.css`, change the values in `:root`. Everything follows. The page is sand and taupe, with `--plum` (deep mocha) as the small accent. Fonts: Sacramento (script), Syne (headings), Fira Mono (small print) and Jost (text).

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
