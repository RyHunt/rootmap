# Rootmap for iPhone

This folder turns the Rootmap web game into an iPhone app with Capacitor. The game itself lives at the top of the repo (`index.html` and its images); `npm run ios` copies it in here, so there is only ever one copy to edit.

Copyright (c) 2026 Ryan Hunt. All rights reserved.

---

## 0. What you need

- **A Mac with the latest Xcode** (from the Mac App Store).
- **Node.js** (the LTS version from nodejs.org). Check with `node -v` in Terminal.
- **Apple Developer Program membership** ($99 a year) at developer.apple.com/programs. You can run the app on your own iPhone without it, but you need it for TestFlight and the App Store. Enrollment can take a day or two, so start it now.

## 1. Get the code and install

In Terminal:

```
git clone https://github.com/RyHunt/rootmap.git
cd rootmap/app
npm install
```

## 2. Create the iPhone project (first time only)

```
npx cap add ios
npm run assets
npm run ios
```

- `npx cap add ios` creates the Xcode project in `app/ios`.
- `npm run assets` makes every app icon and splash screen size from `resources/icon.png` and `resources/splash.png`.
- `npm run ios` copies the game in, syncs the plugins and opens Xcode.

## 3. Set it up in Xcode

1. In the left sidebar, click **App** (the blue icon), then the **App** target.
2. **Signing & Capabilities:** tick *Automatically manage signing* and pick your **Team** (your Apple account).
3. **Bundle Identifier:** `com.ryanhunt.rootmap`. If Apple says it's taken, change it here and in `capacitor.config.json` to match.
4. **General:** Display Name `Rootmap`, Version `1.0`, Build `1`. Under *Supported Destinations*, keep iPhone and remove iPad and Mac.
5. **Info** tab: add a row `App Uses Non-Exempt Encryption` = `NO`. This skips the export-compliance question on every upload.
6. Plug in your iPhone, pick it at the top of the window and press **Run** (the play button). The first time, your iPhone asks you to turn on **Developer Mode** in Settings › Privacy & Security.

## 4. Turn on submissions with Firebase

1. Go to **console.firebase.google.com** › **Add project** › name it `rootmap` (you can turn Google Analytics off).
2. **Build › Firestore Database › Create database.** Choose *production mode* and a US location.
3. Open the **Rules** tab, replace everything with the contents of `firestore.rules` (at the top of the repo) and press **Publish**.
4. **Project settings** (gear icon) › **General** › *Your apps* › click the **</>** (Web) icon › name it `Rootmap` › Register.
5. Copy `projectId` and `apiKey` from the code it shows into `config.js` at the top of the repo:
   ```
   window.ROOTMAP_CONFIG = { firebaseProjectId: "rootmap-xxxxx", firebaseApiKey: "AIza..." };
   ```
   The web API key is meant to be public. The rules file is what keeps the data safe: players can only send a submission and check their own.
6. Commit and push (this also turns submissions on for the website), then run `npm run ios` again for the app.

### Reviewing submissions

- **Firestore › submissions** lists every rootmap sent in. Click one to see the root, sentence, clue and name.
- Change its **status** field to tell the player. Whatever you type shows on their device, for example `Selected!` or `Not this time`.
- **To add someone to the Hall of Roots:** open the **featured** collection (create it the first time) › *Add document* › *Auto-ID*, with fields `name` (string), `note` (string, for example `Featured in Rootmap #34`) and `order` (number, 1 for the top).
- To put a picked rootmap into the daily puzzles, add it to the puzzle list in `index.html` (or ask Claude to).

## 5. Beta test with TestFlight

1. Go to **appstoreconnect.apple.com** › **Apps** › **+** › *New App*: platform iOS, name `Rootmap`, your bundle ID, SKU `rootmap`.
2. In Xcode, pick **Any iOS Device (arm64)** at the top, then **Product › Archive**.
3. When the Organizer window opens: **Distribute App › App Store Connect › Upload**.
4. After processing (10 to 30 minutes), open **TestFlight** in App Store Connect:
   - *Internal testing*: up to 100 people on your team, no review.
   - *External testing*: friends by email or a public link, after a short Beta App Review.
5. Friends install Apple's **TestFlight** app, then accept your invite.

## 6. Submit to the App Store

In App Store Connect, on the app's page:

- **Privacy Policy URL:** `https://ryhunt.github.io/rootmap/privacy.html`
- **Support URL:** `https://ryhunt.github.io/rootmap/support.html`
- **Category:** Games, with Word and Puzzle as subcategories.
- **App Privacy:** data collected is *Name* and *Other User Content* (the submitted sentence), used for *App Functionality*, **not** linked to the user's identity and **not** used for tracking.
- **Age Rating:** answer the questionnaire honestly. Player names appear only after you review them.
- **Screenshots:** Apple needs the 6.9-inch iPhone size. Run the app in the iPhone Pro Max simulator in Xcode and press ⌘S to save screenshots: welcome screen, a game in progress, a win with the score, the share card and the Create page.
- **Description** (suggestion): *A new sentence grows every day. Every word in the hidden sentence is spelled only with the letters of its first word, the root. Pick letters, dodge misses, and solve the root early to score big. Then write your own rootmap: the best ones join the daily puzzles and the Hall of Roots.*
- Pick your uploaded build, then **Add for Review**.

Things App Review checks for apps like this one, and how Rootmap handles them:
- **Minimum functionality (4.2):** Rootmap runs fully on the device, with 200 puzzles, haptics and the native share sheet. It is not a website in a frame.
- **User-generated content (1.2):** nothing players write is public until you approve it, and the support page explains how to report a name or ask for removal.

## 7. Shipping an update

1. Edit the game at the top of the repo and push (the website updates on its own).
2. `cd app && npm run ios`
3. In Xcode, raise **Build** by 1 (and **Version** for bigger releases), then **Product › Archive › Distribute** as above.

## A sharper app icon

`resources/icon.png` is enlarged from a smaller image, so it's slightly soft. For a crisp one, ask Gemini:

> Recreate this exact app icon as a full-bleed square image at 1024 by 1024 pixels: the tan root-drawn letter R and Taproot the smiling purple-crowned turnip, in dark soil under a black sky with a wavy soil edge. No rounded corners, no border, no frame, no text. Fill the whole square edge to edge.

Save it as `resources/icon.png` and run `npm run assets` again.
