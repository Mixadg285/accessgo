# AccessGO

AccessGO is a mobile app prototype for step-free travel on public transport in the Klang Valley. It helps wheelchair users and anyone who needs lifts or ramps to:

- plan routes that only use working lifts and ramps
- check live lift, ramp and toilet status at a station
- get a new route when a lift closes
- book a verified travel buddy
- send an SOS to station staff

> **Note:** This is a UI prototype. All the data (stations, buddies, lift status) is sample data, and nothing is sent anywhere. Pressing SOS does **not** contact anyone.

Built with [Expo](https://expo.dev) SDK 58 and React Native.

---

## What you need

You only need to install these once.

| What | Why | Where to get it |
|---|---|---|
| **Node.js** (version 22 or newer, the "LTS" one) | Runs the project | [nodejs.org](https://nodejs.org) |
| **Git** | Downloads ("clones") the project | [git-scm.com](https://git-scm.com/downloads) |
| **Expo Go** app on your phone | Lets you open the app on your phone | App Store or Google Play (search "Expo Go") |
| **VS Code** (optional) | For reading and editing the code | [code.visualstudio.com](https://code.visualstudio.com) |

When installing Node.js and Git, the default options are fine. Just keep clicking **Next**.

### Check that everything installed

Open a terminal:

- **Windows:** press the Windows key, type `PowerShell`, and open it.
- **Mac:** press `Cmd + Space`, type `Terminal`, and open it.

Then type each of these and press Enter:

```
node -v
git --version
```

You should see version numbers, for example `v22.14.0` and `git version 2.47.0`. If you see "not recognized" or "command not found", close the terminal, open a new one and try again. If it still fails, reinstall that tool.

---

## Step 1: Download the project (clone)

In the terminal, go to the folder where you want the project. For example, to put it on your Desktop:

```
cd Desktop
```

Then download it:

```
git clone https://github.com/Mixadg285/accessgo.git
```

This creates a new folder called `accessgo`. Go into it:

```
cd accessgo
```

> **Tip:** From now on, always run commands **inside the `accessgo` folder**.

Open the VSCode from the accessgo path:
```
code .
```
---

## Step 2: Install the project's packages

```
npm install
```

This downloads everything the app needs into a folder called `node_modules`. It takes **1 to 3 minutes** the first time. You'll see some yellow `warn` messages; those are normal and can be ignored.

---

## Step 3: Start the app

```
npx expo start
```

After a few seconds you'll see a **QR code** in the terminal and a menu like this:

```
› Press a │ open Android
› Press w │ open web
› Press r │ reload app
```

Leave this terminal open while you use the app. Closing it stops the app.

---

## Step 4: Open the app

### On your phone (recommended)

1. Make sure your **phone and computer are on the same Wi-Fi**.
2. Open the app on your phone:
   - **Android:** open **Expo Go** and tap **Scan QR code**, then scan the QR code in the terminal.
   - **iPhone:** open the normal **Camera** app, point it at the QR code and tap the link that appears.
3. Wait for it to load the first time (up to a minute). The app opens on the welcome screens.

### In your web browser (quick look)

In the terminal where the app is running, press **`w`**. The app opens in your browser. The real map only works on phones, so the web version shows a map picture instead.

---

## Making changes

1. Open the `accessgo` folder in VS Code (**File → Open Folder**).
2. Edit a file and save it. The app on your phone **updates automatically** within a second or two.
3. If it doesn't update, press **`r`** in the terminal to reload.

Where things are:

| Folder / file | What's inside |
|---|---|
| `app/` | The screens. Each file is a screen (for example `app/sos.tsx` is the SOS screen). |
| `app/(tabs)/` | The three bottom tabs: Home (`index.tsx`), Buddy and Profile. |
| `components/ui/` | Reusable pieces: buttons, chips, list rows, the route line, and more. |
| `constants/theme.ts` | Colours, fonts and sizes for the whole app. |
| `constants/mock-data.ts` | All the sample data: user, stations, buddies, lift status. |
| `assets/images/` | Images and icons. |

---

## Getting the latest version later

When the project has been updated on GitHub, run these inside the `accessgo` folder:

```
git pull
npm install
npx expo start
```

---

## Stopping the app

Click on the terminal and press **`Ctrl + C`**.

---

## Problems and fixes

**"running scripts is disabled on this system" (Windows)**
PowerShell is blocking `npm`/`npx`. Run this once, then open a new terminal:

```
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

(Or use **Command Prompt** instead of PowerShell.)

**The phone can't connect / keeps loading**
Make sure the phone and computer are on the same Wi-Fi. If it still fails (common on school, office or public Wi-Fi), stop the app with `Ctrl + C` and start it in tunnel mode:

```
npx expo start --tunnel
```

**Expo Go says the project is incompatible / needs a different SDK**
Update **Expo Go** from the App Store or Google Play. This project needs the version for **SDK 58**.

**"Port 8081 is being used by another process"**
The app is already running in another terminal. Close that terminal, or use the one that's already running.

**Something looks broken or old after pulling changes**
Run `npm install`, then start with a clean cache:

```
npx expo start --clear
```

**`npm install` shows errors (red `ERR!`)**
Check your Node version with `node -v`. It must be **22.13 or newer**. Install the latest LTS from [nodejs.org](https://nodejs.org), then delete the `node_modules` folder and run `npm install` again.

---

## Useful commands

| Command | What it does |
|---|---|
| `npm install` | Installs the packages (after cloning or pulling) |
| `npx expo start` | Starts the app |
| `npx expo start --tunnel` | Starts the app when the phone can't connect over Wi-Fi |
| `npx expo start --clear` | Starts the app with a clean cache |
| `npm run lint` | Checks the code for mistakes |

## Learn more

- [Expo documentation](https://docs.expo.dev/)
- [Expo Router (how screens and navigation work)](https://docs.expo.dev/router/introduction/)
