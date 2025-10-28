# JavaScript Snippets Collection

A comprehensive collection of JavaScript, DOM, React, and React Native code snippets organized into separate files for easy integration with code editors.

## 📁 File Structure

```
snippid/
├── core-js.json        # Core JavaScript snippets
├── dom.json            # DOM manipulation snippets
├── react.json          # React snippets
├── react-native.json   # React Native snippets
├── tables.md           # Complete reference documentation
└── README.md           # This file
```

## 📚 Categories

### Core JavaScript (`core-js.json`)
- **Console & Debugging** - Logging, timing, and debugging utilities
- **Variables & Declarations** - const, let, var, destructuring
- **Functions** - Regular, arrow, async, IIFE patterns
- **Array Methods** - map, filter, reduce, forEach, find
- **Objects** - Keys, values, entries manipulation
- **Async/Promise** - Promise handling, try/catch, fetch
- **Modules** - ESM and CommonJS import/export

### DOM Manipulation (`dom.json`)
- **Selectors** - getElementById, querySelector, querySelectorAll
- **Element Manipulation** - Create, append, remove elements
- **Attributes & Classes** - Add, remove, toggle classes
- **Events** - Event listeners, prevent default, stop propagation
- **Storage** - LocalStorage and SessionStorage operations

### React (`react.json`)
- **Components** - Function components, memo, exports
- **Hooks** - useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer
- **Custom Hooks** - Custom hook skeleton
- **JSX Patterns** - Map, conditional rendering, ternary
- **Event Handlers** - onChange, onClick, onSubmit patterns

### React Native (`react-native.json`)
- **Components** - FlatList, TextInput, Button, ScrollView, SafeAreaView
- **Styling** - StyleSheet creation
- **Hooks** - useWindowDimensions
- **Platform-specific** - React Native specific patterns

## 🚀 Usage

### VS Code / Cursor
1. Copy the JSON files to your snippets directory:
   - **Windows**: `%APPDATA%\Code\User\snippets\`
   - **Mac**: `~/Library/Application Support/Code/User/snippets/`
   - **Linux**: `~/.config/Code/User/snippets/`

2. Rename files to match language:
   - `core-js.json` → `javascript.json`
   - `react.json` → `javascriptreact.json`
   - `react-native.json` → `javascriptreact.json` (merge with react)

### Sublime Text
1. Go to `Tools` → `Developer` → `New Snippet`
2. Convert JSON format to Sublime's XML format
3. Save with `.sublime-snippet` extension

### Atom
1. Go to `File` → `Snippets`
2. Convert JSON to CSON format
3. Add to your snippets file

## 📖 Documentation

See **`tables.md`** for a complete reference of all snippets organized by category with:
- Prefix shortcuts
- Descriptions
- Example usage
- Quick reference sections

## 💡 Examples

### Core JavaScript
```javascript
// Type: logv → Tab
console.log(variable);

// Type: afn → Tab
const myFunc = (params) => {
  // code
};

// Type: map → Tab
array.map((item, index) => {
  // transform
});
```

### DOM Manipulation
```javascript
// Type: qs → Tab
document.querySelector('selector')

// Type: addevent → Tab
element.addEventListener('click', (e) => {
  // handle event
});
```

### React
```javascript
// Type: rafc → Tab
const MyComponent = (props) => {
  return (
    <div></div>
  );
};
export default MyComponent;

// Type: ustate → Tab
const [state, setState] = useState(defaultValue);

// Type: jsxmap → Tab
{array.map((item, i) => (
  <div key={i}>{item}</div>
))}
```

### React Native
```javascript
// Type: rnstyle → Tab
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

// Type: rnflatlist → Tab
<FlatList
  data={data}
  keyExtractor={item => item.id}
  renderItem={({ item }) => (
    <Component {...item} />
  )}
/>
```

## 🔍 Quick Prefix Reference

| Prefix | Category | Description |
|--------|----------|-------------|
| `log*` | Console | Logging utilities |
| `c*` | Variables | Const declarations |
| `*fn` | Functions | Function patterns |
| `for*` | Loops | Loop patterns |
| `ge*` / `qs*` | DOM | Selectors |
| `ev*` | Events | Event handling |
| `rafc` | React | Component |
| `u*` | React | Hooks |
| `jsx*` | React | JSX patterns |
| `rn*` | React Native | Components/Hooks |

## 📝 Notes

- All snippets use VSCode snippet syntax with tab stops (`${1:placeholder}`)
- Snippets are optimized for modern JavaScript (ES6+)
- React snippets assume React 16.8+ (Hooks)
- React Native snippets are compatible with latest React Native versions

## 🤝 Contributing

To add new snippets:
1. Add to appropriate JSON file
2. Update `tables.md` with documentation
3. Follow existing naming conventions
4. Include clear descriptions and examples

## 📄 License

Free to use and modify for personal and commercial projects.

---

**Total Snippets**: 100+
**Last Updated**: 2025
**Maintained by**: Community
