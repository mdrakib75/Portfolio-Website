// Builds a correct URL for files in the /public folder.
// It respects the "base" setting in vite.config.js, so images and the resume
// keep working after you deploy to GitHub Pages.
export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
