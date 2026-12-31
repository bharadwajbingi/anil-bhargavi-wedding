# Anil & Bhargavi

[Open the wedding invitation](https://bharadwajbingi.github.io/anil-bhargavi-wedding/)

A mobile-first Hindu wedding invitation for Sunday, 21 February 2027. The artwork, fonts, interactive schedule, gallery and optional original music are bundled in `index.html`. It can be opened directly in a browser or hosted on GitHub Pages.

## Edit the invitation

Open the [invitation editor](https://bharadwajbingi.github.io/anil-bhargavi-wedding/#edit) to set the ceremony times in IST, venue addresses, map links, messages and photos. Times and venues are still pending. Events without a confirmed time are saved as all-day calendar entries.

Edits stay on your device. To publish changes, choose **Export → Download invitation HTML**, review the file and replace `index.html` in the main branch. Saving a preview does not change what guests see.

## Source and build

[Download the React and TypeScript project](./Anil-Bhargavi-Source.zip) including Vite configuration, original web assets, licenses, build scripts and tests. Unzip it and use Node.js 22.13+ or 24 in the folder containing package.json.

```bash
npm ci
npm test
npm run dev
npm run build
```

To deploy a rebuilt standalone version, copy `dist/invitation.html` to the root of this repository as `index.html`. GitHub Pages serves the main branch from the root. The workflow inside the ZIP is an alternative for deployments from the extracted project.

## Credits

The event details and gallery artwork come from the supplied wedding invitation project. The painted portrait is an illustration. The new artwork was made with OpenAI image generation and the original instrumental music with Sound. Font and dependency licenses are bundled with the page and source.
