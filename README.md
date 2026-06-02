# Season of Learning (SOL)

This is the official landing page and platform for "Season of Learning," a flagship educational and motivational initiative by Sajan Shah.

## Architecture

The project has been refactored into a custom, lightweight component-based architecture for better maintainability.

- **`src/`**: Contains the source code of the project.
  - **`components/`**: Modular HTML sections (e.g. `hero.html`, `footer.html`).
  - **`css/`**: Component-specific CSS files.
  - **`js/`**: Component-specific JS files.
  - **`index_template.html`**: The main HTML template holding the `<head>` and structure.
- **`build.py`**: A Python script to compile the components together.
- **`public/`**: The final built website, ready for deployment.
  - **`assets/`**: Images, videos, and icons used in the site.

## How to Build

If you make changes in the `src/` folder, run the build script to compile them:
```bash
python build.py
```

This will automatically stitch your HTML, CSS, and JS files together and output them into the `public/` directory.

## Development

You can preview the live site by running a local Python server in the `public/` directory:
```bash
cd public
python -m http.server 8080
```
