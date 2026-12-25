# Naman Chittora

[Visit the portfolio](https://naman-chittora.vercel.app/)

My portfolio brings together software development, AI/ML, UI/UX design and photography. The site uses plain HTML, CSS and JavaScript, with a scroll-driven Canvas star field. All photos, fonts and artwork are served locally.

## Run locally

Open `index.html` directly or run a server from the repository root.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

On Windows, substitute `py` for `python3`. Visit [localhost](http://127.0.0.1:8000/).

## Update the portfolio

- Edit `content.js` for roles, biography, skills, projects, links, gallery and experience.
- Replace `assets/Naman-Chittora-Resume.pdf` to update both résumé buttons.
- Replace `assets/naman.webp` for the header and footer portrait. Adjust its crop in `style.css` under `.logo img`.
- Place new photos and their thumbnails in `assets/photos/`. Add their paths, dimensions, category, featured flag and alt text in `content.js`.
- Use `app.js` for the page and gallery controls and `space.js` for the background and pointer effects.

## Deploy on Vercel

Select the repository root and use the Other framework preset. No install step, build command or environment variables are required. Use `main` for production. Review the downloadable résumé and photos before publishing changes.

## Credits

DM Sans and Lucide license files are in `assets/`. The SpaceLab logo comes from [SpaceLab UFSC](https://github.com/spacelab-ufsc). Photographs by Naman Chittora.
