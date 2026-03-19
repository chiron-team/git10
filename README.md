# test

A modern, production-ready HTML website project with best practices and clean architecture.

## Features

- Clean, semantic HTML5 structure
- Responsive design with modern CSS
- Optimized for performance and SEO
- Accessibility-friendly
- Cross-browser compatible
- Development-ready with linting and formatting tools

## Project Structure

```
.
├── index.html          # Main entry point
├── src/
│   ├── css/           # Stylesheets
│   │   ├── main.css   # Main styles
│   │   ├── reset.css  # CSS reset
│   │   └── variables.css # CSS variables
│   ├── js/            # JavaScript files
│   │   └── main.js    # Main JavaScript
│   └── assets/        # Images, fonts, etc.
│       └── images/    # Image assets
├── .gitignore         # Git ignore rules
├── .editorconfig      # Editor configuration
├── .htmlhintrc        # HTML linting rules
└── package.json       # Project metadata and scripts
```

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, or Edge)
- A local web server (optional, for development)

### Running Locally

#### Option 1: Simple HTTP Server (Python)

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

#### Option 2: Using Node.js

```bash
# Install dependencies (includes live-server)
npm install

# Start development server
npm start
```

#### Option 3: Using VS Code

Install the "Live Server" extension and click "Go Live" in the status bar.

Then open your browser to `http://localhost:8000` (or the port shown in your terminal).

## Development

### Available Scripts

- `npm start` - Start development server with live reload
- `npm run lint:html` - Lint HTML files
- `npm run lint:css` - Lint CSS files
- `npm run format` - Format code with Prettier

### Code Style

This project uses:

- **HTMLHint** for HTML linting
- **Stylelint** for CSS linting
- **Prettier** for code formatting
- **EditorConfig** for consistent coding styles

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized HTML structure
- CSS is organized and minification-ready
- JavaScript is modular and tree-shakeable
- Images should be optimized before deployment

## Deployment

### Static Hosting Options

This project can be deployed to any static hosting service:

- **Netlify**: Drag and drop the project folder
- **Vercel**: Connect your Git repository
- **GitHub Pages**: Push to GitHub and enable Pages
- **AWS S3**: Upload files to an S3 bucket
- **Firebase Hosting**: Use Firebase CLI

### Build for Production

1. Minify CSS and JavaScript files
2. Optimize images
3. Add cache headers
4. Enable compression (gzip/brotli)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Author

Your Name

## Acknowledgments

- HTML5 Boilerplate for inspiration
- Modern CSS Reset by Andy Bell
