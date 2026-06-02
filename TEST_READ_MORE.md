# Testing Read More Button

## How to Test:

1. **Open your portfolio** in a web browser (Chrome, Firefox, Edge)
2. **Right-click** anywhere on the page
3. **Select "Inspect"** or press `F12`
4. **Click on "Console"** tab
5. You should see:
   ```
   Portfolio script loaded successfully!
   Read More buttons found: 3
   ```

6. **Scroll down** to the Projects section
7. **Click "Read More"** on any project
8. In the console, you should see:
   ```
   Read More button clicked!
   Project title: WATTSUP (or other project name)
   ```

9. A **modal popup** should appear with project details

## If Nothing Happens:

### Check 1: Is script.js loading?
- Look in Console for any RED error messages
- If you see errors, share them with me

### Check 2: Hard Refresh
- Press `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)
- This clears cache and reloads everything

### Check 3: Check the button class
- In Console, type: `document.querySelectorAll('.btn-read-more')`
- Press Enter
- Should show: `NodeList(3) [button.btn-read-more, button.btn-read-more, button.btn-read-more]`

## Still Not Working?

Share the error messages from the Console with me!
