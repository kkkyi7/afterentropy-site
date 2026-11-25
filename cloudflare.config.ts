export default {
  name: 'afterentropy-site',
  main: './worker/index.js',
  compatibility_date: '2026-11-25',
  assets: {
    directory: './dist',
    binding: 'ASSETS',
    html_handling: 'auto-trailing-slash',
    not_found_handling: '404-page',
    run_worker_first: ['/media/*'],
  },
};
