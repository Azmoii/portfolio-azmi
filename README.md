# Muhammad Azmi — Portfolio

My personal portfolio website: who I am, my projects, experience, education and certificates, with an interactive 3D keyboard of the skills I work with.

**Built with:** Next.js, React, TypeScript, Tailwind CSS, Three.js and GSAP.

> Built on the [3D Portfolio template](https://github.com/Naresh-Khatri/3d-portfolio) by [Naresh Khatri](https://github.com/Naresh-Khatri). Thank you for making it open source!

## Run it locally

You need Node.js 20.9 or newer and pnpm.

```bash
pnpm install
cp .env.example .env.local   # then fill in the values
pnpm dev
```

Open http://localhost:3000.

### Environment variables

| Name | Needed? | What it's for |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes, for the contact form | Sends contact-form messages by email through [Resend](https://resend.com). |
| `NEXT_PUBLIC_GA_ID` | Optional | Google Analytics measurement ID. |
| `NEXT_PUBLIC_WS_URL` | Optional | WebSocket server for live cursors and the multiplayer game. Leave empty to turn them off. |

## Editing the content

All the text and images live in `src/data/`:

- `config.ts`: name, site description, email, social links
- `profile.ts`: About page
- `constants.ts`: skills (the 3D keyboard) and work experience
- `projects.tsx`: projects
- `education.ts`, `certificates.ts`: education and certificates

Images go in `public/assets/`.

## Credits

This site is built on the open-source **[3D Portfolio](https://github.com/Naresh-Khatri/3d-portfolio)** template created by **Naresh Khatri** ([GitHub](https://github.com/Naresh-Khatri) · [website](https://nareshkhatri.dev)). The design, the interactive 3D keyboard and much of the code are his work. I've replaced the content with my own and added pages for my about, education, experience, projects and certificates.

The template is used under the MIT License, and his original copyright notice is kept in [`LICENSE`](LICENSE). If you like this portfolio, please give [the original repo](https://github.com/Naresh-Khatri/3d-portfolio) a star.
