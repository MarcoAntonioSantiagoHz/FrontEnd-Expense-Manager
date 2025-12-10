# 🔧 Troubleshooting Guide

## Common Issues and Solutions

### Issue: App shows blank page

**Possible Causes:**
1. JavaScript modules not loading
2. Browser doesn't support ES6 modules
3. CORS issues when opening from file system

**Solutions:**
✅ Use a local server instead of opening index.html directly
```bash
python -m http.server 8000
# Then open: http://localhost:8000
```

✅ Check browser console (F12) for errors

✅ Update your browser to latest version

✅ Try a different browser (Chrome, Firefox, Safari, Edge)

---

### Issue: Login not working

**Possible Causes:**
1. LocalStorage disabled
2. Private browsing mode
3. Wrong credentials

**Solutions:**
✅ Make sure you're using correct credentials:
```
Email: admin@example.com
Password: admin123
```

✅ Enable LocalStorage in browser settings

✅ Exit private/incognito mode

✅ Clear browser cache and try again

---

### Issue: Data not saving

**Possible Causes:**
1. LocalStorage quota exceeded
2. Browser blocking LocalStorage
3. Private browsing mode

**Solutions:**
✅ Clear some browser storage:
```javascript
// Open DevTools Console (F12)
localStorage.clear();
location.reload();
```

✅ Exit private browsing mode

✅ Check browser storage settings

---

### Issue: Styles not loading

**Possible Causes:**
1. CSS file path incorrect
2. File not found

**Solutions:**
✅ Verify file structure:
```
project/
├── index.html
└── css/
    └── main.css
```

✅ Check browser console for 404 errors

✅ Ensure file paths use forward slashes (/)

---

### Issue: JavaScript errors in console

**Possible Causes:**
1. Browser doesn't support ES6+ features
2. Module import errors

**Solutions:**
✅ Use modern browser:
- Chrome 61+
- Firefox 60+
- Safari 11+
- Edge 16+

✅ Check specific error message

✅ Verify all JS files exist in correct folders

---

### Issue: Responsive design not working

**Possible Causes:**
1. Viewport meta tag missing
2. CSS media queries not applying

**Solutions:**
✅ Verify meta tag in index.html:
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

✅ Clear browser cache (Ctrl+Shift+Delete)

✅ Test in browser's responsive mode (F12 → Device Toolbar)

---

### Issue: Modal not appearing

**Possible Causes:**
1. JavaScript error blocking modal
2. z-index issue

**Solutions:**
✅ Check console for JavaScript errors

✅ Verify modal-root div exists in index.html

✅ Clear browser cache

---

### Issue: Data lost after refresh

**Possible Causes:**
1. LocalStorage cleared
2. Private browsing mode
3. Browser settings

**Solutions:**
✅ Don't use private/incognito mode

✅ Check browser storage settings

✅ Data will persist in normal browsing mode

---

## Browser-Specific Issues

### Chrome/Edge
- Enable third-party cookies if needed
- Check site settings for LocalStorage permission

### Firefox
- Check privacy settings
- Enable storage in about:config if blocked

### Safari
- Enable JavaScript in preferences
- Check privacy settings for LocalStorage

---

## Debugging Tips

### Open Browser DevTools (F12)

**Console Tab:**
- See JavaScript errors
- Test code snippets
- Check logs

**Application/Storage Tab:**
- View LocalStorage data
- Clear storage if needed
- Check data structure

**Network Tab:**
- See file loading
- Check for 404 errors
- Verify all resources load

**Elements Tab:**
- Inspect HTML structure
- Check CSS styles
- Debug layout issues

---

## Reset Everything

If nothing works, try a complete reset:

### Method 1: Clear LocalStorage
```javascript
// In Browser Console (F12)
localStorage.clear();
sessionStorage.clear();
location.reload();
```

### Method 2: Clear Browser Data
1. Press Ctrl+Shift+Delete
2. Select "Cookies and other site data"
3. Select "Cached images and files"
4. Click "Clear data"
5. Refresh page

### Method 3: Fresh Start
1. Close all browser tabs
2. Clear browser cache
3. Restart browser
4. Open app again
5. Login with demo credentials

---

## Performance Issues

### Slow Loading
✅ Clear browser cache
✅ Use local server instead of file://
✅ Check for browser extensions blocking scripts
✅ Update browser to latest version

### Table Rendering Slow
✅ Data is stored in LocalStorage
✅ Performance should be instant
✅ Check browser console for errors

---

## Data Issues

### Seed Data Not Loading
✅ Check console for errors
✅ LocalStorage might be disabled
✅ Try clearing storage and reload

### Can't Delete Records
✅ Check console for errors
✅ Confirm deletion in modal
✅ Verify LocalStorage is writable

### Can't Update Records
✅ Make sure all required fields are filled
✅ Check validation errors in form
✅ See console for error messages

---

## Getting Help

### Still Having Issues?

1. **Check Console** - Press F12, look for red errors
2. **Test in Different Browser** - Try Chrome, Firefox, or Edge
3. **Use Local Server** - Don't open from file system
4. **Clear Everything** - Cache, cookies, LocalStorage
5. **Check File Structure** - Ensure all files are in correct folders

### Verify Installation

Run this in console:
```javascript
// Should return version info or object
console.log(localStorage);

// Should show all keys
console.log(Object.keys(localStorage));

// Should show seed status
console.log(localStorage.getItem('dataSeeded'));
```

---

## Browser Requirements

### Minimum Requirements
- Modern browser with ES6 support
- JavaScript enabled
- LocalStorage enabled
- Cookies enabled (for session)

### Recommended
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Not Supported
- Internet Explorer (any version)
- Very old browsers (pre-2018)
- Browsers with JavaScript disabled

---

## File System vs Server

### Opening from File System (file://)
❌ May have CORS issues
❌ Modules might not load
❌ Not recommended

### Using Local Server (http://localhost)
✅ Full feature support
✅ No CORS issues
✅ Recommended approach

**Quick Server Setup:**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js
npx http-server -p 8000

# PHP
php -S localhost:8000
```

---

## Contact & Support

This is a demo application built for educational purposes.

For code review:
- Check the source files
- All code is commented
- README.md has full documentation

---

## Quick Fixes Checklist

Before asking for help, try these:

- [ ] Used a local server (not file://)
- [ ] Cleared browser cache
- [ ] Checked browser console for errors
- [ ] Tried different browser
- [ ] Verified file structure is correct
- [ ] Used correct login credentials
- [ ] Disabled private/incognito mode
- [ ] Enabled JavaScript
- [ ] Enabled LocalStorage
- [ ] Updated browser to latest version

---

**Most issues can be solved by:**
1. Using a local server
2. Clearing browser cache
3. Using a modern browser
4. Checking console for errors

**Happy coding! 🚀**
