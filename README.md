# Code Snippets & Shortcuts Hub 🚀

A comprehensive, interactive web application for learning, practicing, and managing code snippets and keyboard shortcuts for JavaScript, React, CSS, and Node.js/Express.

## Features ✨

### 🔍 Advanced Search & Filtering
- **Global Search**: Search across all snippets by name, prefix, description, or code content
- **Language Filter**: Quickly switch between JavaScript, React, CSS, and Node/Express
- **Category Filter**: Browse snippets by auto-categorized topics
- **Smart Filters**: Filter by favorites, practiced status, and custom sorting options
- **Multiple Sort Options**: Sort by name, recently added, or most used

### 📚 Comprehensive Snippet Library
- **1000+ Snippets**: Extensive collection covering:
  - JavaScript Core (variables, functions, arrays, objects, strings, async/await)
  - React (components, hooks, context, routing, state management)
  - CSS (layouts, animations, responsive design, utilities)
  - Node.js/Express (routes, controllers, models, middleware)

### 💡 Interactive Learning Modes

#### Code View
- View complete snippet code with syntax highlighting
- Copy snippets with one click
- See detailed descriptions and use cases
- Language-specific formatting

#### Preview Mode
- Step-by-step instructions on how snippets work in VS Code
- Visual demonstration of prefix expansion
- Expected output preview
- Keyboard shortcuts guide

#### Practice Mode
- Interactive typing practice for muscle memory
- Real-time accuracy tracking
- Time tracking for completion
- Instant feedback on correctness
- Progress tracking with completion badges

### 🎨 Beautiful UI/UX
- **Modern Design**: Clean, professional interface with attention to detail
- **Dark Mode**: Toggle between light and dark themes
- **Responsive**: Works perfectly on desktop, tablet, and mobile
- **Grid/List Views**: Choose your preferred layout
- **Smooth Animations**: Polished micro-interactions throughout
- **Accessibility**: Keyboard navigation and screen reader support

### 💾 Data Persistence
- **Favorites**: Save your most-used snippets
- **Practice Progress**: Track which snippets you've practiced
- **Theme Preference**: Remember your dark/light mode choice
- **Local Storage**: All data saved in your browser

## Quick Start 🏁

### Option 1: Direct File Access
Simply open `index.html` in your web browser:
```bash
# From the project directory
open index.html
# or double-click the file
```

### Option 2: Local Server (Recommended)
Using Python:
```bash
# Python 3
python -m http.server 8000

# Then visit: http://localhost:8000
```

Using Node.js:
```bash
npx http-server -p 8000

# Then visit: http://localhost:8000
```

Using PHP:
```bash
php -S localhost:8000

# Then visit: http://localhost:8000
```

## How to Use 📖

### Basic Navigation
1. **Select a Language**: Click on JavaScript, React, CSS, or Node/Express in the sidebar
2. **Browse Categories**: Choose a specific category or view all snippets
3. **Search**: Use the global search bar to find specific snippets
4. **Filter**: Apply filters for favorites, practiced items, or custom sorting

### Working with Snippets
1. **View Details**: Click any snippet card to open the detailed modal
2. **Copy Code**: Use the copy button to copy snippet code to clipboard
3. **Practice**: Switch to Practice tab to type and memorize the prefix
4. **Favorite**: Click the heart icon to save snippets for quick access

### Practice Mode Tips
- Start typing the prefix shown at the top
- Watch real-time accuracy percentage
- Complete the prefix correctly to mark as practiced
- Use the reset button to try again

### Customization
- **Toggle Theme**: Click the moon/sun icon in the header
- **Change View**: Switch between grid and list views
- **Sort Options**: Organize snippets by name, recent, or popularity

## File Structure 📁

```
project/
├── index.html          # Main HTML structure
├── styles.css          # All styling and themes
├── app.js             # Application logic and interactivity
├── core-js.json       # JavaScript snippets database
├── react.json         # React snippets database
├── css.json           # CSS snippets database
├── nodeexpress.json   # Node/Express snippets database
├── js-dom.json        # Additional JS DOM snippets
└── README.md          # This file
```

## Technologies Used 🛠️

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid, Flexbox, custom properties
- **Vanilla JavaScript**: No frameworks, pure ES6+
- **Remix Icons**: Beautiful icon library
- **Google Fonts**: Inter (UI) and JetBrains Mono (code)
- **Local Storage API**: Data persistence

## Snippet Categories 📂

### JavaScript
- Console & Logging
- Variables & Declarations
- Functions & Arrow Functions
- Arrays & Array Methods
- Objects & Object Methods
- Strings & String Methods
- Loops & Iteration
- Async/Await & Promises
- ES6+ Features

### React
- Components (Functional, Class, Memo, ForwardRef)
- Hooks (useState, useEffect, useContext, useReducer, etc.)
- Custom Hooks
- Context API
- Router & Navigation
- Forms & Controlled Components
- Testing with React Testing Library
- Redux & State Management

### CSS
- Layout (Flexbox, Grid, Positioning)
- Styling (Colors, Typography, Borders)
- Animations & Transitions
- Responsive Design
- Utilities & Helpers
- Modern CSS Features

### Node.js/Express
- Routes & Routing
- Controllers & CRUD Operations
- Models & Schemas (Mongoose)
- Middleware & Authentication
- Error Handling
- Database Operations
- API Patterns

## Keyboard Shortcuts ⌨️

- `Ctrl/Cmd + K`: Focus search bar
- `Escape`: Close modal
- `Tab`: Navigate between elements
- `Enter`: Select/Open snippet

## Browser Support 🌐

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

## Data Management 💾

All user data is stored locally in your browser:
- **Favorites**: `localStorage.favorites`
- **Practiced**: `localStorage.practiced`
- **Theme**: `localStorage.theme`

To reset all data:
```javascript
// In browser console
localStorage.clear();
location.reload();
```

## Customization Guide 🎨

### Adding New Snippets
Edit the respective JSON file (e.g., `core-js.json`):
```json
{
  "Your Snippet Name": {
    "prefix": "shortcut",
    "body": [
      "line 1",
      "line 2"
    ],
    "description": "What this snippet does"
  }
}
```

### Changing Colors
Modify CSS custom properties in `styles.css`:
```css
:root {
  --accent-primary: #3b82f6;  /* Change primary color */
  --success: #10b981;          /* Change success color */
  /* ... more variables */
}
```

### Adding New Languages
1. Add JSON file with snippets
2. Update `files` object in `app.js`
3. Add language button in `index.html`
4. Add language icon from Remix Icons

## Tips & Best Practices 💡

1. **Use Practice Mode**: Regular practice helps build muscle memory
2. **Organize with Favorites**: Save frequently used snippets
3. **Try Different Views**: Switch between grid and list based on your workflow
4. **Use Search**: Faster than browsing when you know what you're looking for
5. **Check Categories**: Discover related snippets in the same category

## Performance ⚡

- **Fast Loading**: All data loaded asynchronously
- **Efficient Filtering**: Smart algorithms for quick searches
- **Optimized Rendering**: Only visible elements are rendered
- **Local Storage**: No network requests after initial load

## Future Enhancements 🔮

Potential features for future versions:
- Export/Import snippets
- Custom snippet creation
- Spaced repetition for practice
- Statistics and progress tracking
- Multi-language support
- VS Code extension integration
- Snippet sharing via URL

## Troubleshooting 🔧

### Snippets not loading?
- Check browser console for errors
- Ensure JSON files are in the same directory
- Try a different browser

### Search not working?
- Clear browser cache
- Reset filters
- Check search query spelling

### Practice mode not responding?
- Refresh the page
- Clear localStorage
- Try a different snippet

## Contributing 🤝

This is a standalone educational tool. Feel free to:
- Add your own snippets
- Customize the design
- Extend functionality
- Share with others

## License 📄

Free to use for personal and educational purposes.

## Credits 🙏

- **Remix Icons**: Icon library
- **Google Fonts**: Inter & JetBrains Mono fonts
- **Community**: Snippet contributions and best practices

---

**Made with ❤️ for developers who love shortcuts**

Happy coding! 🚀
