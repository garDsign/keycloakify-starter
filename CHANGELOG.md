# Changelog

## 12.0.9

- gardsign login theme: the second button on the light pages ("Add to existing account", "Review profile", Cancel) was white on white; it is readable now.

## 12.0.8

- Staff log in on the same page as everyone else: a `@gardsign.com` address goes on to the staff login (the realm's identity provider with alias `staff`), when it is typed without a password, when its password is refused here, or when an app sends it along. That provider never shows as a button. Without the provider nothing changes. See "Staff login" in the README.

## 12.0.7

- E-mail theme: the garDsign layout now follows the mails made in garDnxt-Admin's mail builder: a white card on light grey, a dark green header with the new logo and a dark green footer with the year. The yourgrow layout and all texts are unchanged.

## 12.0.6

- E-mail theme (`src/email`): the mails the login sends itself (confirm your e-mail address, choose a new password, finish your account) get our own layout and our own text in nl, en, de and fr. It is bundled as the `email` theme of both theme names; a realm uses it once **Realm settings > Themes > Email theme** is set to `keycloakify-starter`. Until then nothing changes. See "E-mail theme" in the README.

## 12.0.5

- gardsign login theme (garDsign/garDnxt#1307): the sign-in, wrong-password and forgot-password screens are now identical to app.gardsign.com, on the app's own CSS (scripts/app-auth-css.mjs), its message banner and its moving backdrop; the gardsign pages no longer load the yourgrow theme's Tailwind, and Typekit loads by `<link>` instead of a CSS `@import`.
