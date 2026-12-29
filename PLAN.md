# Time Desk

Build the Angular portfolio on feature/time-desk from master (a0c3b96). Preserve the separate digital-universe workspace. The approved interactive HTML is the visual baseline. Prioritize fidelity, accessibility and responsiveness. No publication or live test messages.

## Scene

- Fixed camera. Home is the desk with Abdulrahim Sakr, Full Stack Developer and View CV on the display. Keep the lamp, keyboard and library. No extra desktop navigation.
- 1990 retains the original warm wood, green CRT, floppy disks, teal telephone and red AI MODE switch. Replace the cassette with the leather Resume notebook. Education and Experience live inside it.
- 2050 keeps the same composition, holographic display and glass keyboard. Restore the bookshelf on the right in place of the floating garden. Use midnight petrol blue, cyan and restrained brass throughout, including the crystal project chips, orbital switch, black book with five glass tabs and white robot.
- Separate interactive layers for the desk equipment. Animate the handset, book, floating chips, eyes following the pointer and rings. Transition in about two seconds with a year counter and changing daylight. Reverse on RETRO MODE. Respect reduced motion.

## Interactions

- Launch each dialog from its object and return on dismissal. Blur the desk, trap focus, restore focus, support Escape, backdrop, browser history and direct links.
- Projects uses a Windows 95 folder browser or crystal archive. Expand in place with screenshot, description, stack, repository and live links when available. Derive all counts and navigation from PortfolioService.
- Resume uses facing pages, colored tabs and page turns or luminous glass with particles. Include Experience, Education, Certifications, Skills and About Me with certificate links.
- Contact uses an address book and stamped letter or a holographic terminal and responsive robot. Preserve existing contact channels and use the Nodemailer API. Validate, handle loading and errors, celebrate only after delivery succeeds.
- View CV uses a clipped paper preview with a red stamp or scanner and fingerprint. Keep the original online link and provide the bundled English PDF for download.

## Delivery

1. Isolate the branch and record the decisions.
2. Prepare compressed scene layers and previews. Keep the original service as the content source.
3. Implement Angular desk, motion, dialogs and history.
4. Recompose the same objects vertically for portrait and provide touch-sized controls and readable dialogs.
5. Verify production build, both directions, all dialogs, project growth, keyboard, mobile, downloads, reduced motion and mocked email states. Document local preview and remaining limitations.

## Implementation and verification

- Completed the Angular implementation using independent transparent WebP layers, CSS transitions and the browser animation API. The two-second sequence is reversible after it completes. Portrait layouts prioritize the monitor and four controls.
- The portfolio service is unchanged. Projects uses a scrollable grid and dynamic next/previous navigation. No fixed slot count. The current dataset contains 14 projects. Artwork labels on the desk are decorative.
- The CV preview and local download use the English PDF in src/assets/Abdulrahim CV. View online opens the original Drive URL. If the PDF changes, regenerate both cv1.webp and cv2.webp.
- Production build and prerender passed. Checked both eras, all four dialogs, the five resume tabs, history, Escape, PDF downloads, reduced motion, and simulated EmailJS failure and success in Chrome. Reviewed portrait phone, tablet and desktop layouts. External links and real email delivery were not exercised.
- For another local session, run npm start in this worktree and open the address printed by Angular. No remote deployment was made.

## Interaction revision

These decisions supersede the original orbital switch, glass book and crystal project browser.

- A press on the red cap or the illuminated slider starts a staggered light sweep. The camera and equipment bases stay fixed. Each control responds locally on hover.
- The CRT portrait follows the tube edge. The robot tracks the pointer relative to its own face on both the desktop and contact panel.
- The contact directory includes WhatsApp, email, copy controls, profiles and location. The form detects writing direction. Keep the send stamp.
- Both project browsers use folders. Navigation sits below the content with directional motion. The old detail view follows the Windows palette.
- The old resume uses a numbered directory. The future version uses a profile terminal and timeline. Both CV previews keep white paper and include zoom controls.
- Verified the production build, real local Chrome preview, both transition directions, desktop and portrait layouts. Clipboard and EmailJS tests used browser mocks. No messages or deployments were sent.

## Desk refinements

- Use the 1272 × 858 reference to scale the dialogs and their content on larger viewports. The CV has its own document zoom.
- The entire time switch is interactive. The old CRT uses a subtle curved display. The disk labels return before revealing the underlying image. The leather strap lifts independently over the fixed cover. The handset remains lifted until the pointer leaves.
- The 1990 directory uses bundled Caveat and Aref Ruqaa. Name, email and message are required. A single authorized live test returned HTTP 412 from EmailJS because Gmail needs to be reconnected. Until then the visitor can open a draft in their email client after a failed send. Follow-up tests simulated both responses.
- Project navigation keeps a fixed preview frame. Only the image wipes across it, with a small directional movement on the new text. Keep Previous and Next together on the left in both eras. Never clone or slide a whole project panel.
- The future desk uses a miniature floating city with waterfalls for Projects and a smart pen over an e-paper Resume. Retain the existing future folder explorer and career archive inside the dialogs.

## Transition invariant
Keep every correction inside its era layer. Animate the composite layer, never reveal an uncorrected base image. Check both directions mid-wipe, including the portrait, clasp, handset and switch.

## Mail
EmailJS has been replaced. Set GMAIL_APP_PASSWORD in ignored .env.local and in Vercel environment settings. Run npm run mail alongside npm start for local development. The mail server also serves the latest build on port 4300. Production uses api/contact.js directly. Set a shared rate limit on /api/contact in Vercel for protection across instances.
