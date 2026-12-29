/* Add a title by uploading its .apk to the blazar-apps GitHub release
   and appending an object here.
   href must be the release-asset URL so GitHub records the download.
   match is the filename prefix. Counts for every asset with that prefix are added together.
   Browser-only titles may omit href/file/match/sha256/size and set play.
   shots (optional) is a list of screenshot paths shown in the details sheet.
   Link straight to a title's sheet with blazar-apps.html#<name in lower case, dashes for spaces>. */
window.SEALFORGE_APPS = [
  {
    name: "Blazar Force",
    kind: "tool",
    icon: "bzb-icon.png",
    file: "BlazarForce.apk",
    href: "https://github.com/cannergtfo-commits/polygon-v2-amm/releases/download/blazar-apps/BlazarForce-1.6.apk",
    match: "BlazarForce",
    version: "1.6",
    size: "189 KB",
    updated: "October 5, 2026",
    summary: "BlazarSwap on your phone. Swap, add liquidity, and stake from an encrypted on-device Polygon wallet.",
    notes: "Official Blazar Force build. The key stays encrypted in the phone keystore. Fund the copied address with POL for gas. Install over an older BlazarSwap app to keep the same wallet.",
    sha256: "a26b6467202fe2b59d76dca2221df730b832a994952e70b08d2fdd429393e794"
  },
  {
    name: "Seal Forge",
    kind: "game",
    icon: "sealforge-logo.png?v=icon2",
    file: "SealForge.apk",
    href: "https://github.com/cannergtfo-commits/polygon-v2-amm/releases/download/blazar-apps/SealForge-1.3.apk",
    match: "SealForge",
    play: "https://play.blazarforce.net",
    version: "1.3",
    size: "79 MB",
    updated: "October 5, 2026",
    summary: "Dark-fantasy card game. Build a deck, find a match, and keep your rank on this phone.",
    notes: "Leaving a match is a loss and closes it. The player who stays gets the win, and the next Find a match is a new queue. Host still lists an open table. The game wallet stays on the device.",
    sha256: "ecbd8f649c4b6c68ed5378a6bd46070130cf5dfb783f1f500ff36b1cd22efdc4"
  },
  {
    name: "Blazar Bastion",
    kind: "game",
    icon: "bastion-icon.png",
    file: "BlazarBastion-0.2.7.apk",
    href: "https://github.com/cannergtfo-commits/polygon-v2-amm/releases/download/blazar-apps/BlazarBastion-0.2.7.apk",
    match: "BlazarBastion",
    version: "0.2.7",
    size: "99 MB",
    updated: "October 23, 2026",
    summary: "Space-elf tower defense. One hundred frontiers, five towers, and a Polygon vault on the phone.",
    notes: "Smoother battle motion, menu press, and cutscene drift. Install over an older Blazar Bastion to keep the same save.",
    sha256: "57f2c7f1650b67d754749722f11fb7ab1bc6e1b06b1b549a2593e770626933b8"
  },
  {
    name: "Emberline",
    kind: "game",
    icon: "emberline-icon.png",
    file: "Emberline-1.0.4.apk",
    href: "https://github.com/cannergtfo-commits/polygon-v2-amm/releases/download/blazar-apps/Emberline-1.0.4.apk",
    match: "Emberline",
    version: "1.0.4",
    size: "52 MB",
    updated: "October 25, 2026",
    summary: "Fun hot-seat multiplayer. Pass one phone or tablet around the table.",
    notes: "Signe has a new look and an idle sword flourish. Hana Court joins with Mizuki Aoi and a full anime army. Install over 1.0.3. Android asks before the install.",
    sha256: "616ba5b2cad54697648170ff8fb961a386d357143275da5b3eedf9f011be58b0"
  },
  {
    name: "Lyra Starfall",
    kind: "game",
    icon: "lyra-icon.png",
    file: "LyraStarfall-1.0.apk",
    href: "https://github.com/cannergtfo-commits/polygon-v2-amm/releases/download/blazar-apps/LyraStarfall-1.0.apk",
    match: "LyraStarfall",
    play: "https://blazarforce.net/lyra/",
    version: "1.0",
    size: "75 MB",
    updated: "October 20, 2026",
    summary: "Space-elf side scroller. Punch, kick, and shoot from the forest through the city to a dragon.",
    notes: "Install from this shelf. Android asks before the install. The browser game is the same hunt, on this site.",
    sha256: "765959936caeb7b27d8ba2825c26235da6fe0639042a3fbb0a42847292b70c26"
  },
  {
    name: "VTuberCam (Preview)",
    kind: "tool",
    icon: "vtubercam-icon.png",
    file: "VTuberCam-0.8.2.apk",
    href: "https://github.com/cannergtfo-commits/polygon-v2-amm/releases/download/blazar-apps/VTuberCam-0.8.2.apk",
    match: "VTuberCam",
    version: "0.8.2",
    size: "53.1 MB",
    updated: "December 28, 2026",
    summary: "Offline 3D & layered 2D puppet VTuber camera app for Android with Jellyfish and Spiral — live head, arm, hand gesture & hair tracking, voice FX, and recording.",
    notes: "Temporary preview build for testing (debug-signed, package com.vtubercam). v0.8.2 gives Jellyfish huge tall galaxy-oval eyes that fill her eye area like her drawing, with blink, wink, happy and gaze retuned to fit. Spiral's warm golden-blonde hair and skin tone from v0.7.1 are restored, keeping all her other v0.8.0 improvements. v0.8.1 redraws Spiral's 2D fist, peace and point as realistic hands and fills the open-hand gap. Palm, back and side views were added for every gesture on both characters, and the view is picked from the palm normal with hysteresis. v0.8.0 brings more detailed 3D models for both Jellyfish (richer sky-blue bell hair with outlines, bigger galaxy eyes, bold dark-navy eye marks, sculpted silver spiky collar with amethyst pendant, smoother hoodie sleeves) and Spiral (sculpted Nordic face with natural lips and freckles, cool ash-platinum hair, unified charcoal-slate wool tunic, draped wolf-fur mantle, antique-bronze brooch and buckle, hip cross-strap, and stitched leather satchel). v0.7.1 enlarges Spiral's 2D puppet arms so they match her body and bust (shoulders under the fur mantle, adult arm length, face-sized hands). Jellyfish is unchanged. v0.7.0 upgrades 2D mode for both Jellyfish and Spiral into live layered 2D puppets with head roll, 2.5D face parallax, live expressions, spring-physics hair/braid sway, articulated arm tracking, and frame-swapped hand gestures (open, fist, peace, point) alongside full-body 3D VRM mode, voice pitch FX, and Gallery recording. Works offline. Allow camera and microphone when asked.",
    shots: ["vtubercam/v06-jellyfish.jpg", "vtubercam/v05-spiral.jpg"],
    sha256: "cf5dc4d7b3eadc540b62094e60abd759e1aebeca86029807d896b7fa9be4c052"
  },
  {
    name: "Blazar Reader",
    kind: "tool",
    icon: "folio-icon.png",
    file: "BlazarReader-1.5.apk",
    href: "https://github.com/cannergtfo-commits/polygon-v2-amm/releases/download/blazar-apps/BlazarReader-1.5.apk",
    match: "BlazarReader",
    version: "1.5",
    size: "1.5 MB",
    updated: "November 23, 2026",
    summary: "A calm, classy comic reader, formerly Folio. New chapters arrive in the app as soon as they're published.",
    notes: "New in 1.5: Android 16 support, and a new About & Privacy screen (the info button on the shelf) linking to the privacy policy at https://blazarforce.net/blazar-reader-privacy.html. Dead Letter Riders is now credited to Blazar Force. Updates 1.4 in place. Folio is now Blazar Reader (package net.blazarforce.blazarreader); it installs alongside Folio 1.1–1.3, so uninstall Folio once you have switched. Discover lists each comic as its own card, so the library is easy to scroll; tap one to see its chapters, blurb and Get all. 1.2 brought the ink-and-gold look, covers that zoom into the reader, and Page flip and Depth page turns. Pull down in Discover to check for new chapters, tap Get, and the chapter lands on your shelf to read offline. Lyra, Dead Letter Riders and Undirheim are waiting. You can also open your own CBZ and PDF files or a folder of page images. Pinch or double-tap to zoom, two-page spreads in landscape, right-to-left for manga, and a warm night filter. No account and no wallet.",
    shots: ["folio/v15-1-discover.jpg", "folio/v15-2-series.jpg", "folio/v15-3-shelf.jpg", "folio/v15-4-settings.jpg", "folio/v15-5-about-privacy.jpg"],
    sha256: "d2e0638e09b162fa64182b0e7aa40876a2b0e201909f6effdcfb9861b3c8ad18"
  },
  {
    name: "Dicebound Tales",
    kind: "game",
    icon: "dicebound-icon.png",
    file: "DiceboundTales-1.2.0.apk",
    href: "https://github.com/cannergtfo-commits/polygon-v2-amm/releases/download/blazar-apps/DiceboundTales-1.2.0.apk",
    match: "DiceboundTales",
    version: "1.2.0",
    size: "6.5 MB",
    updated: "December 5, 2026",
    summary: "Offline text RPG with an automated narrator, branching tales in Thalorin, dice rolls, and a hero who levels up through missions.",
    notes: "New in 1.2.0 — The Sleeping Star: the Emberhollow road, Hushwood goblins, Kragg's siege, and recruitable Kestra Thornvale. Board the Lantern and choose from 7 departure endings, then set out Starward to four planets at levels 3–10. Sideload this debug-signed APK (package tales.dicebound.game, versionCode 6). You can install over 1.1.3. Android will ask before the install. Everything runs offline; no account and no wallet. Source and release notes: https://github.com/cannergtfo-commits/dicebound-tales/releases/tag/v1.2.0. This work includes material from the SRD 5.1 by Wizards of the Coast LLC, licensed under CC BY 4.0.",
    shots: ["dicebound/title.jpg", "dicebound/hero-profile.jpg", "dicebound/portrait-upload.jpg", "dicebound/hub-custom-portrait.jpg", "dicebound/story.jpg", "dicebound/combat.jpg", "dicebound/missions.jpg"],
    sha256: "7b8aa0540b42bb771ef27280589adfe3b3d1fb5406872b36b58619fd1e117f97"
  }
];
