/* eslint-disable @typescript-eslint/no-unused-vars */
import { i18nBuilder } from "keycloakify/login";
import type { ThemeName } from "../kc.gen";

/**
 * The `gs*` messages are the gardsign theme's own (the login screen of app.gardsign.com, in
 * Tekentool's words: translations/messages.*.po there). Keycloak's own messages cover the rest.
 *
 * @see: https://docs.keycloakify.dev/features/i18n
 */
const { useI18n, ofTypeI18n } = i18nBuilder
    .withThemeName<ThemeName>()
    .withCustomTranslations({
        en: {
            gsWelcome: "Welcome back",
            gsLead: "Continue with your garden projects.",
            gsEmail: "Email address",
            gsPassword: "Password",
            gsKeepSignedIn: "Keep me signed in",
            gsForgot: "Forgot your password?",
            gsSignIn: "Sign in",
            gsCreateAccount: "Create an account",
            gsOr: "or",
            gsContinueWith: "Continue with {0}",
            gsEditorPassword: "Sign in with your drawing tool password",
            gsBackToLogin: "Back to sign in"
        },
        nl: {
            gsWelcome: "Welkom terug",
            gsLead: "Ga verder met je tuinprojecten.",
            gsEmail: "E-mailadres",
            gsPassword: "Wachtwoord",
            gsKeepSignedIn: "Ingelogd blijven",
            gsForgot: "Wachtwoord vergeten?",
            gsSignIn: "Inloggen",
            gsCreateAccount: "Account aanmaken",
            gsOr: "of",
            gsContinueWith: "Doorgaan met {0}",
            gsEditorPassword: "Inloggen met je tekentool-wachtwoord",
            gsBackToLogin: "Terug naar inloggen"
        },
        de: {
            gsWelcome: "Willkommen zurück",
            gsLead: "Weiter mit deinen Gartenprojekten.",
            gsEmail: "E-Mail-Adresse",
            gsPassword: "Passwort",
            gsKeepSignedIn: "Angemeldet bleiben",
            gsForgot: "Passwort vergessen?",
            gsSignIn: "Anmelden",
            gsCreateAccount: "Konto erstellen",
            gsOr: "oder",
            gsContinueWith: "Weiter mit {0}",
            gsEditorPassword: "Mit deinem Zeichentool-Passwort anmelden",
            gsBackToLogin: "Zurück zur Anmeldung"
        }
    })
    .build();

type I18n = typeof ofTypeI18n;

export { useI18n, type I18n };
