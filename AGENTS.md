<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Permanent Cross-Browser & Defensive Frontend Engineering Standards

All future milestones in ProwlerPOS must comply with the following permanent requirements:

1. **Browser Support Baseline**: Target modern evergreen Chromium (Chrome/Edge), Firefox, Safari/WebKit, iOS Safari, and Android Chrome. Do not claim support for browser versions that have not been evaluated.
2. **Defensive Responsive Layout**: Navigation and interactive controls must never progressively collapse into unintended multiline wrapping. Use `whitespace-nowrap`, `shrink-0`, and `min-w-0` selectively, and align responsive breakpoints (`xl:` at `1280px` for full desktop pill navigation) with actual content width.
3. **Progressive Enhancement & Graceful Degradation**: Decorative effects (`backdrop-blur`, custom cursors, motion) must never block core functionality. Hardware/PWA APIs (WebUSB, Web Serial, Web Bluetooth, Camera, Service Workers) must use explicit capability detection and accessible fallbacks.
4. **Motion & Accessibility**: Respect `prefers-reduced-motion`, provide keyboard-accessible navigation (Escape dismissal, focus management, ARIA attributes), and maintain semantic heading hierarchy.
5. **Production Build Parity & Verification**: Verify layout geometry, horizontal overflow (`scrollWidth <= innerWidth`), and routes against the compiled production build (`npm run build` + `npm run start`), reporting any unverified engines or physical-device gaps honestly.
