// myMedKitt — Splash Screen
// Dark overlay with centered logo. It covers the app only while the app is getting ready:
// it stays up until `ready` settles and a short minimum (so it never flashes) has passed,
// then fades out over 0.5s (CSS transition on .splash-overlay).
/** Shortest time the splash stays up, so a fast start does not flash it. */
const SPLASH_MIN_MS = 300;
/** Matches the 0.5s opacity transition on .splash-overlay--fading. */
const SPLASH_FADE_MS = 500;
/**
 * Show the splash screen. Resolves when the fade-out BEGINS (the app can render under the fading overlay);
 * the overlay removes itself when the fade ends. A rejected `ready` still closes the splash.
 */
export function showSplashScreen(ready) {
    return new Promise((resolve) => {
        const overlay = document.createElement('div');
        overlay.className = 'splash-overlay';
        const content = document.createElement('div');
        content.className = 'splash-content';
        const logo = document.createElement('img');
        logo.className = 'splash-logo';
        logo.src = 'assets/mymedkitt-bag-transparent.png';
        logo.alt = 'myMedKitt';
        const title = document.createElement('div');
        title.className = 'splash-title';
        title.textContent = 'myMedKitt';
        content.appendChild(logo);
        content.appendChild(title);
        overlay.appendChild(content);
        document.body.appendChild(overlay);
        const minElapsed = new Promise((r) => setTimeout(r, SPLASH_MIN_MS));
        const settled = ready.then(() => undefined, () => undefined);
        void Promise.all([minElapsed, settled]).then(() => {
            overlay.classList.add('splash-overlay--fading');
            setTimeout(() => overlay.remove(), SPLASH_FADE_MS);
            resolve();
        });
    });
}
