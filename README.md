# Faceless Video Creator (UI prototype)

A React interface concept for making videos without showing your face: pick a background, write a script, record a voice-over and edit captions.

> **This is a prototype.** It does not render a real video yet. "Generate Video" shows a placeholder image, the sample projects are demo data, and nothing is saved after you reload the page.

## What works

- Project dashboard with sample data
- Background picker
- Script editor that splits the text into timed captions
- Caption editor
- Voice recording in the browser

## What is missing

- Combining the background, voice and captions into a video file
- Saving projects
- Custom background uploads

Pull requests are welcome.

## Run it locally

You need [Node.js](https://nodejs.org/) 18 or newer.

```bash
npm install
npm run dev
```

Built with React, TypeScript, Vite and Tailwind CSS.

## License

[MIT](LICENSE)
