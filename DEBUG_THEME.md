# Dark Mode Debugging Guide

## How to Debug Dark Mode Issues

### Step 1: Open Browser Console
1. Press `F12` or `Right-click → Inspect`
2. Go to the **Console** tab

### Step 2: Check Console Logs
When you click the theme toggle, you should see logs like:
- `🖱️ [ThemeToggle] Toggle clicked`
- `🔄 [ThemeToggle] Toggling to: dark/light`
- `✅ [ThemeToggle] Immediately applied dark class`
- `📋 [ThemeToggle] HTML classes after toggle`

### Step 3: Manual Checks in Console

#### Check if dark class is on HTML element:
```javascript
document.documentElement.classList.contains('dark')
// Should return true when dark mode is active
```

#### Check localStorage:
```javascript
localStorage.getItem('theme')
// Should return 'dark' or 'light'
```

#### Check HTML element classes:
```javascript
document.documentElement.className
// Should include 'dark' when dark mode is active
```

#### Manually toggle dark mode:
```javascript
// Force dark mode
document.documentElement.classList.add('dark');
localStorage.setItem('theme', 'dark');

// Force light mode
document.documentElement.classList.remove('dark');
localStorage.setItem('theme', 'light');
```

### Step 4: Check Tailwind Configuration

Verify `tailwind.config.js` has:
```javascript
darkMode: 'selector'
```

### Step 5: Check CSS

Verify `index.css` has dark mode styles:
```css
html.dark {
  background-color: #11111b;
}
```

### Step 6: Check Component Classes

Look for components using `dark:` prefix:
```jsx
className="bg-white dark:bg-dark-100"
```

### Common Issues:

1. **Dark class not being added**
   - Check console for errors
   - Verify ThemeToggle is rendering
   - Check if onClick handler is firing

2. **Dark class added but styles not applying**
   - Check Tailwind config `darkMode: 'selector'`
   - Verify CSS is loading
   - Check browser cache (hard refresh: Ctrl+Shift+R)

3. **Theme resets on page reload**
   - Check localStorage is working
   - Verify index.html script runs before React

4. **Only some elements change**
   - Check if those elements have `dark:` classes
   - Verify Tailwind is processing those classes

### Quick Fix Commands:

```javascript
// Clear localStorage and reset
localStorage.removeItem('theme');
location.reload();

// Force dark mode
document.documentElement.classList.add('dark');
document.body.style.backgroundColor = '#11111b';

// Force light mode  
document.documentElement.classList.remove('dark');
document.body.style.backgroundColor = '#f8f9fa';
```

