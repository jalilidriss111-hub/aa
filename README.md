# T5YAT TIME

## Screenshots
Images live in `assets/` (`login.jpg`, `shot1.jpg` to `shot8.jpg`). Replace a file under the same name to change it.



## Edit the download links
Open `config.js` and replace the three values:
- `ios`: your IPA link
- `android`: your APK link
- `browser`: your web game link

Use full `https://` links. Empty or `PUT_...` values show "Coming Soon" in Arabic.
An IPA does not install from a plain download on a normal iPhone; TestFlight is the usual route.

## Deploy with GitHub Pages
1. Create a public repository on GitHub.
2. Upload the contents of this folder, so `index.html` is at the repository root.
3. Go to Settings → Pages → Source: "Deploy from a branch".
4. Choose `main` and `/ (root)`, then Save.
5. Your site appears at `https://USERNAME.github.io/REPOSITORY/`.

Netlify: drag the folder onto app.netlify.com/drop. Vercel: import the repository, no build settings needed.

## Security note
The access code and links are visible to anyone who reads the source. This is not real protection.
