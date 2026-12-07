# Pravalika Chada: Portfolio (Angular 19)

Standalone components, Signals and OnPush change detection.

## Run
```bash
npm install
npm start          # http://localhost:4200
npm run build      # output in dist/pravalika-portfolio/browser
```

## Deployment
The `main` branch automatically builds and deploys to [GitHub Pages](https://pravalikagnits.github.io/pravalika-portfolio/).

## Edit content
All text lives in `src/app/portfolio.data.ts`. Replace the photo at `public/profile.png`.

## Structure
```
public/profile.png
src/
  index.html, main.ts, styles.scss     (global tokens: colours, fonts)
  app/
    portfolio.data.ts                  (profile, skills, jobs, projects)
    app.component.{ts,html,scss}
```
