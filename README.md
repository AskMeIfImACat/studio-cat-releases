<p align="center">
  <img src="docs/assets/icon.png" alt="StudioCat's icon: a Studio Display with orange cat ears and eyes" width="128">
</p>

<h1 align="center">StudioCat</h1>

<p align="center">
  Dim your Apple Studio Display from Windows, or let it follow the light in the room.<br>
  <a href="https://askmeifimacat.github.io/studio-cat-releases/"><b>Try it in your browser</b></a> ·
  <a href="https://github.com/AskMeIfImACat/studio-cat-releases/releases"><b>Download</b></a>
</p>

> [!NOTE]
> The first version isn't out yet. To hear about it, choose **Watch** at the top of this page, then **Custom** and
> **Releases**.

StudioCat gives the Studio Display a brightness slider and hotkeys on Windows 11. Its auto-brightness reads the light
sensor built into the display, and learns the levels you like.

## What you need

- Windows 11
- An Apple Studio Display (1st generation)
- A USB-C or Thunderbolt connection that carries data. With a video-only cable or adapter, the picture works but
  StudioCat can't change the brightness.

It needs no administrator rights and no driver.

It doesn't control the 2nd-generation Studio Display, the Studio Display XDR or the Pro Display XDR. If you have several
Studio Displays, it controls one of them.

## Installing

1. Download the zip from the [releases](https://github.com/AskMeIfImACat/studio-cat-releases/releases).
2. Unzip it into a folder you'll keep.
3. Open `StudioCat.exe`. Windows may say it protected your PC, as StudioCat isn't signed: choose **More info**, then
   **Run anyway**.

No window opens: look for the cat in the notification area, maybe behind the **^** arrow on the taskbar.

## Using it

| To | Do this |
|---|---|
| See the current brightness | Point at the cat |
| Change the brightness | Click the cat and drag the slider, or press `Ctrl+Alt+Up` or `Ctrl+Alt+Down` in any app |
| Follow the light in the room | Click the cat and turn on **Auto-brightness** |
| Change a hotkey | Open **Settings** in the panel, click the hotkey, and press the new keys |
| Start StudioCat when you sign in | Turn on **Start with Windows** in **Settings** |
| Forget what auto-brightness has learned | Choose **Reset learned levels…** in **Settings** |
| Close StudioCat | Right-click the cat and choose **Exit**. The brightness stays as it is. |

StudioCat reconnects by itself after the computer sleeps or the display is unplugged.

Don't run another app that controls the display's brightness at the same time: the two may override each other.

### How auto-brightness learns

Auto-brightness is off until you turn it on. It then keeps the current brightness, as the level you like in the current
light.

After that, change the brightness whenever it doesn't suit you. Leave it there for 5 seconds, and StudioCat remembers it
for similar light. It learns nothing while auto-brightness is off.

When the light changes, StudioCat waits 5 to 10 seconds before it fades to the new level, so it ignores passing shadows.

## Privacy

Your settings and what auto-brightness has learned stay on your computer, in `%LOCALAPPDATA%\StudioCat\settings.json`.

StudioCat only goes online to ask GitHub, when it starts and about once a day, whether there's a newer version. If there
is, right-click the cat and choose **Update available** to open its download page. StudioCat downloads and installs
nothing itself. To stop it from asking, turn off **Check for updates** in **Settings**.

## Removing it

1. Turn off **Start with Windows** in the panel's **Settings**.
2. Right-click the cat and choose **Exit**.
3. Delete the folder that StudioCat is in, and the folder `%LOCALAPPDATA%\StudioCat`.

## Something wrong, or an idea?

[Open an issue](https://github.com/AskMeIfImACat/studio-cat-releases/issues). Say which version you downloaded, how the
display is connected, and what the panel says. Issues are public, so leave out anything private.

This repository holds StudioCat's downloads and website, not its source code.

StudioCat isn't made or endorsed by Apple. Studio Display is a trademark of Apple Inc.
