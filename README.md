# Ram Mandir wedding invitation (single page)

Open `index.html` in any browser to preview. Everything works offline except the Google Fonts and the venue map.

## Change the details
Edit **js/config.js**. Names, dates, family lines, events, venue, the RSVP WhatsApp number and photos all live there. Every value in it right now is a placeholder.

## Change the music
Replace **music/bhajan.mp3** with your own bhajan (keep the same file name), or set `music:` in js/config.js to another file. The included track is an original instrumental (tanpura, flute, temple bell) made for this site, so it is free to use.

## Add photos
Make an `images/` folder next to index.html, put your photos in it and set `entryPhoto`, `groomPhoto`, `bridePhoto` and `gallery` in js/config.js. The entry photo is shown in black and white automatically.

## Put it online
Upload the whole folder to any static host (Netlify Drop, GitHub Pages, Vercel). No server code is needed.
