# Yiamas — yiamas.studio

Static site built from `WEBSITE.psd`. No build step, no dependencies. Every file
here is the file the browser downloads.

```
index.html          the whole page
style.css           all styling
script.js           marquees, mobile menu, nav highlighting
robots.txt
.nojekyll           tells GitHub Pages not to run Jekyll on the files
assets/
  logo.svg          your wordmark
  logo-light.svg    same wordmark in cream, for use on dark backgrounds
  globe.png         faint wireframe behind the hero
  og-image.png      the preview image shown when the link is shared
  fonts/            Anton, Space Mono, Inter (self-hosted, 96 KB total)
  clients/          the 14 "Work delivered for" logos
  work/             put your project thumbnails here (currently empty)
```

---

## Putting it on GitHub Pages

**1. Make the repo.** On GitHub, create a new **public** repository. Private
repos can only use Pages on a paid plan.

**2. Upload.** Easiest route: on the repo's front page click **Add file →
Upload files**, then drag in the *contents* of this folder — `index.html`,
`style.css`, `script.js`, and the `assets` folder. Don't drag the folder
itself, or everything ends up one level too deep and the site won't load.

`.nojekyll` starts with a dot, so your file manager may be hiding it. On macOS
press `Cmd + Shift + .` in Finder to show hidden files; on Windows, View →
Show → Hidden items. If it doesn't upload, the site still works — it's a
safety net, not a requirement.

**3. Turn Pages on.** Repo **Settings → Pages**. Under "Build and deployment"
set Source to **Deploy from a branch**, branch **main**, folder **/ (root)**.
Save. First build takes a minute or two, then you're live at
`https://<your-username>.github.io/<repo-name>/`.

Check it works at that address *before* touching DNS. It removes a variable.

## Pointing your own domain at it

**1. Tell GitHub about it.** Repo **Settings → Pages → Custom domain**, enter
`yiamas.studio`, click Save. This creates a `CNAME` file in your repo. Let it —
don't delete it, or the domain unbinds on your next push.

**2. Set the DNS records** at your registrar. For the apex domain
(`yiamas.studio` with no `www`) you need four A records, all with host `@`:

```
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

Then one CNAME record so the `www` version works too:

```
Host: www    →    <your-username>.github.io
```

**3. Wait, then tick the box.** DNS takes anywhere from ten minutes to a few
hours. Once GitHub shows a green check next to the domain, tick **Enforce
HTTPS** on the same Pages settings screen. If the box is greyed out, the
certificate isn't issued yet — come back later. Don't skip this; without it
the site serves over plain HTTP.

Those four IPs are GitHub's and are stable, but they have changed once before.
If the site ever goes dark for no reason, re-check them against GitHub's
current Pages documentation.

## Email

Deliberate mismatch: the site lives at **yiamas.studio**, the contact address is
**hello@yiamas.co.uk**. Nothing to fix — that's how it's meant to be.

Worth knowing that these are two independent things. The A records and CNAME you
set at Namecheap point `yiamas.studio` at GitHub and have no bearing on mail.
The mailbox is set up on `yiamas.co.uk`, using MX records at whichever registrar
holds that domain.

The address needs to actually exist before you share the site around, or the
contact button opens a mail app addressed to nowhere. Forwarding is the cheap
route — mail sent to `hello@yiamas.co.uk` lands in your normal inbox, and most
registrars sell it for a few pounds a year. Cloudflare Email Routing does it
free. Forwarding only lets you *receive*, so replies come from your personal
address; to send as `hello@yiamas.co.uk` you need a real mailbox (Fastmail,
Migadu, Google Workspace).

Keep the `.co.uk` renewing. If it lapses, the contact button on your site breaks
along with it.

---

## Adding a project

Six placeholder cards are in `index.html` under the `<!-- WORK -->` comment.
Each one looks like this:

```html
<a class="project" href="#">
  <img alt="">
  <div class="project-meta">
    <p class="cat">VIDEO EDIT</p>
    <p class="title">Project Title 01</p>
  </div>
</a>
```

Three edits per card:

1. `href="#"` → where the card should link
2. `<img alt="">` → `<img src="assets/work/your-file.jpg" alt="Short description">`
3. The category and title text

Copy a whole block to add a seventh project, or delete one to drop to five —
the grid re-flows on its own, no CSS changes needed.

**Image sizing.** Cards are portrait, roughly 2:3. Export around 800 × 1180 px
and keep each file under ~300 KB. JPG for photography, PNG only if you need
transparency. A card with no image shows the grey placeholder gradient rather
than breaking, so half-finished is fine to publish.

## Swapping in an animated logo

The hero is currently your static SVG. To drop a looping video in, replace the
`<img class="hero-logo">` in `index.html` with:

```html
<div class="hero-video-wrap">
  <video class="hero-video" autoplay muted loop playsinline
         poster="assets/hero-poster.jpg">
    <source src="assets/hero-logo.mp4" type="video/mp4">
  </video>
</div>
```

and add to `style.css`:

```css
.hero { background: var(--black); color: var(--cream); }
.hero-bg { display: none; }
.hero-disciplines, .clients-label, .scroll-cue { color: #8F8C85; }
.scroll-dot { background: var(--cream); color: var(--ink); }
.marquee--clients img { filter: invert(1); opacity: .62; }
.hero-video-wrap {
  width: min(72rem, 88vw);
  aspect-ratio: 16 / 8.4;
  overflow: hidden;
}
.hero-video {
  width: 100%; height: 100%; object-fit: cover;
  mix-blend-mode: screen;
  filter: contrast(1.18);
}
```

The hero has to go black for this. A render on a black background can't sit on
cream — inverting it turns the pink sparkle green. So either the artwork is
built with a transparent background (export ProRes 4444 or WebM with alpha), or
the hero section goes dark to match the footage.

Two things worth getting right when you make the new one: compress it hard
(under ~1 MB — the original 6-second render was 8.5 MB, which is a slow hero on
mobile data), and make the last frame match the first so the loop doesn't jump.

---

## Notes

**Fonts are self-hosted.** Anton, Space Mono and Inter live in `assets/fonts/`
rather than loading from Google. Faster, one less third-party request, and
nothing breaks if Google changes a URL. All three are open-licensed (SIL Open
Font License), so this is fine commercially.

**Client logos are 1x.** They were rasterised in the PSD at their display size,
so they're very slightly soft on a high-DPI screen. If you have vector versions,
drop them into `assets/clients/` and update the filenames in `index.html`.

**The sparkle in your SVG is pink.** The PSD export had it black. Pink is what
came through in `Asset_3.svg`, so that's what's live. Change the `fill` in the
SVG's `<style>` block if you'd rather have black.

**Renewal.** `.studio` is one of the pricier new gTLDs — expect roughly £25–35
a year, often after a cheap first year. Turn on auto-renew and make sure the
card on file doesn't expire. A lapsed domain can be picked up by someone else.

**Editing safely.** Before changing anything, keep a copy of the working
version. GitHub keeps history for you, but only after you've pushed at least
once.
