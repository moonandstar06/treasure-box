# Treasure Box (Ladies DGroup, Christmas 2026)

The app is a single page, `index.html`. Each lady writes her four slips: a gift, a hard thing, a surprise and a word for 2027. Slips stay private on her phone. She can tick "Share with the group" on any slip, and it then shows on the Group wall with her name.

## 1. Set up the Group wall (Google Sheet + Apps Script)

Do this on a computer, or in Safari's "Request Desktop Website" mode. The Apps Script editor is hard to use on a phone.

1. Create a new Google Sheet and name it "Treasure Box Wall".
2. Open **Extensions > Apps Script**.
3. Delete the sample code, paste in everything from `Code.gs`, and save.
4. Click **Deploy > New deployment**. Click the gear icon and choose **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click **Deploy**, then **Authorize access**. Choose your Google account. On the "Google hasn't verified this app" screen, click **Advanced**, then **Go to (project name)**, then **Allow**.
6. Copy the **Web app URL**. It ends in `/exec`.

## 2. Connect the page

Open `index.html`, find this line near the bottom, and paste your URL between the quotes:

```js
const SCRIPT_URL = "";
```

If you leave it empty, the app still works in private-only mode.

## 3. Put it on GitHub Pages

1. Create a new public repository on GitHub, for example `treasure-box`.
2. Choose **Add file > Upload files** and upload `index.html`. Commit.
3. Go to **Settings > Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, Branch to **main**, and the folder to **/ (root)**. Save.
4. After a minute or two the link appears at the top of that page: `https://<your-username>.github.io/treasure-box/`. Send it to the ladies.

## Good to know

- **Privacy:** Unshared slips never leave the phone. To take a slip down, untick "Share with the group" and tap Save again.
- **Clearing the browser:** If a lady clears Safari data or switches phones, her private slips are lost. Anything she shared stays on the wall.
- **Who can see the wall:** Anyone who has the link. Share it only in the group chat. You can also delete any row in the Sheet to remove a post.
- **Changing Code.gs later:** Use **Deploy > Manage deployments > Edit > New version** so the URL stays the same.
