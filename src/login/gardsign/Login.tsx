import { useReducer, useState } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";

/** The client whose own password form stays reachable from here (Tekentool's fallback login). */
const EDITOR_CLIENT_ID = "tekentool";

/**
 * The sign-in form of the gardsign theme, field for field the one on app.gardsign.com: floating
 * labels inside the boxes, "keep me signed in" and "forgot" on one line, one green button, then
 * the secondary ways in (Google, Apple, a new account).
 */
export default function Login(props: PageProps<Extract<KcContext, { pageId: "login.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;
    const { social, realm, url, usernameHidden, login, auth, registrationDisabled, messagesPerField, client } = kcContext;
    const { msg, msgStr, advancedMsgStr } = i18n;

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isRevealed, toggleRevealed] = useReducer((v: boolean) => !v, false);

    const fieldError = messagesPerField.existsError("username", "password") ? messagesPerField.getFirstError("username", "password") : undefined;
    const providers = social?.providers ?? [];
    // Only for the editor, and only when its client has a base URL in Keycloak (Clients > tekentool >
    // Home URL): the way back to Tekentool's own password form, for an account yourgrow does not know.
    // Keycloak's ClientBean has baseUrl; keycloakify's KcContext type leaves it out.
    const baseUrl = (client as { baseUrl?: string }).baseUrl;
    const editorPasswordUrl = client.clientId === EDITOR_CLIENT_ID && baseUrl ? `${baseUrl.replace(/\/+$/, "")}/inloggen?wachtwoord=1` : undefined;

    return (
        <Template kcContext={kcContext} i18n={i18n} doUseDefaultCss={doUseDefaultCss} classes={classes} displayMessage={fieldError === undefined} headerNode={msg("gsWelcome")}>
            <p className="gs-lead">{msg("gsLead")}</p>

            {realm.password && (
                <form id="kc-form-login" className="gs-form" action={url.loginAction} method="post" onSubmit={() => setIsSubmitting(true)}>
                    {fieldError !== undefined && <p className="gs-alert gs-alert--error" role="alert" aria-live="polite" dangerouslySetInnerHTML={{ __html: kcSanitize(fieldError) }} />}

                    {!usernameHidden && (
                        <div className="gs-field">
                            <input
                                id="username"
                                name="username"
                                type="text"
                                className="gs-input"
                                defaultValue={login.username ?? ""}
                                placeholder=" "
                                autoFocus
                                autoComplete="username"
                                autoCapitalize="none"
                                autoCorrect="off"
                                spellCheck={false}
                                required
                                aria-invalid={fieldError !== undefined}
                            />
                            <label className="gs-label" htmlFor="username">
                                {msg("gsEmail")}
                            </label>
                            <span className="gs-field__icon" aria-hidden="true">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="5" width="18" height="14" rx="2.5" />
                                    <path d="M3.5 7l8.5 6 8.5-6" />
                                </svg>
                            </span>
                        </div>
                    )}

                    <div className="gs-field">
                        <input id="password" name="password" type={isRevealed ? "text" : "password"} className="gs-input" placeholder=" " autoComplete="current-password" required aria-invalid={fieldError !== undefined} autoFocus={usernameHidden} />
                        <label className="gs-label" htmlFor="password">
                            {msg("gsPassword")}
                        </label>
                        <button type="button" className={isRevealed ? "gs-eye is-on" : "gs-eye"} aria-pressed={isRevealed} aria-controls="password" aria-label={msgStr(isRevealed ? "hidePassword" : "showPassword")} onClick={toggleRevealed}>
                            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z" />
                                <circle cx="12" cy="12" r="2.6" />
                                <path className="gs-eye__slash" d="M4 20L20 4" />
                            </svg>
                        </button>
                    </div>

                    <div className="gs-aside">
                        {realm.rememberMe && !usernameHidden ? (
                            <label className="gs-check" htmlFor="rememberMe">
                                <input id="rememberMe" name="rememberMe" type="checkbox" defaultChecked={!!login.rememberMe} />
                                <span className="gs-check__box" aria-hidden="true">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M20 6L9 17l-5-5" />
                                    </svg>
                                </span>
                                <span>{msg("gsKeepSignedIn")}</span>
                            </label>
                        ) : (
                            <span />
                        )}
                        {realm.resetPasswordAllowed && (
                            <a className="gs-link" href={url.loginResetCredentialsUrl}>
                                {msg("gsForgot")}
                            </a>
                        )}
                    </div>

                    <input type="hidden" id="id-hidden-input" name="credentialId" value={auth.selectedCredential} />
                    <button id="kc-login" name="login" type="submit" className="gs-submit" disabled={isSubmitting}>
                        {msg("gsSignIn")}
                    </button>
                </form>
            )}

            {(providers.length > 0 || (realm.password && realm.registrationAllowed && !registrationDisabled) || editorPasswordUrl) && (
                <div className="gs-more">
                    {providers.length > 0 && <p className="gs-or">{msg("gsOr")}</p>}
                    {providers.map(p => (
                        <a key={p.alias} id={`social-${p.alias}`} className="gs-secondary" href={p.loginUrl}>
                            {msgStr("gsContinueWith", advancedMsgStr(p.displayName) || p.alias)}
                        </a>
                    ))}
                    {realm.password && realm.registrationAllowed && !registrationDisabled && (
                        <a className="gs-secondary" href={url.registrationUrl}>
                            {msg("gsCreateAccount")}
                        </a>
                    )}
                    {editorPasswordUrl && (
                        <a className="gs-link gs-link--quiet" href={editorPasswordUrl}>
                            {msg("gsEditorPassword")}
                        </a>
                    )}
                </div>
            )}
        </Template>
    );
}
