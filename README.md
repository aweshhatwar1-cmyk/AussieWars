# AUSSIEWAR — Phase 1

A mobile-browser 3D prototype built with Three.js. It is designed to be opened on Android Chrome and does not require a computer for basic testing.

## Included in Phase 1
- A stylized Maharashtra-inspired region, approximately 2 km across.
- Seven fictionalized city zones: Bhandara, Nagpur, Pune, Satara, Mumbai, Amravati and Chandrapur.
- Roads, rivers, lake, forests, hills, farms and clustered buildings.
- A 3D human player character built from articulated 3D body parts.
- Third-person follow camera.
- Basic movement using the on-screen joystick or keyboard.
- Drag-to-look camera control.
- Responsive landscape-friendly HUD.

## Run on your Android phone
1. Extract `AussieWar_Phase1.zip` using your phone's Files app.
2. Upload the extracted folder to a static hosting service such as GitHub Pages (instructions below).
3. Open the hosted `index.html` URL in Chrome.
4. Allow the page to load while connected to the internet. Three.js is loaded from jsDelivr CDN.
5. Rotate your phone to landscape for the intended layout.
6. Drag the game view to look around and use the left joystick to move.

Note: Opening `index.html` directly from a file manager may be blocked by some Android browsers because JavaScript modules require a web origin. Hosting it on GitHub Pages is the easiest free option.

## GitHub Pages setup from Android
1. Sign in at https://github.com/ and create a new public repository named `aussiewar`.
2. In the repository, choose **Add file → Upload files**.
3. Upload `index.html`, `style.css`, and the `src` folder (including `main.js`) while preserving the folder structure.
4. Commit the files.
5. Open **Settings → Pages**.
6. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
7. Wait for GitHub Pages to publish. Your game URL will look like `https://YOUR-USERNAME.github.io/aussiewar/`.

## Controls
- Touch: drag the game view to rotate the camera.
- Touch: hold and drag the left joystick to move.
- Keyboard (when available): WASD or arrow keys.
- VIEW button: reset camera angle.

## Performance notes
The prototype caps device pixel ratio at 1.5 and uses simple low-poly geometry. If the phone becomes hot or frame rate drops, close other browser tabs and let the phone cool. Phase 7 will add more explicit quality presets and further optimization.

## Important scope boundary
This is Phase 1, not the finished 31-participant battle royale. It does not yet include bots, weapons, loot, safe-zone logic, vehicles, multiplayer, APK packaging, or final animations/audio. Those are planned for later phases and must be implemented and tested before being described as working.
