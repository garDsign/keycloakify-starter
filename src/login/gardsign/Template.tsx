import { useEffect } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import type { TemplateProps } from "keycloakify/login/TemplateProps";
import { getKcClsx } from "keycloakify/login/lib/kcClsx";
import { useSetClassName } from "keycloakify/tools/useSetClassName";
import { useInitialize } from "keycloakify/login/Template.useInitialize";
import type { I18n } from "../i18n";
import type { KcContext } from "../KcContext";
import bgLandUrl from "../assets/img/gs-bg-land.jpg";
import bgPortUrl from "../assets/img/gs-bg-port.jpg";
import logoUrl from "../assets/img/gs-logo.png";
import "./gardsign.css";

/**
 * The gardsign theme: the sign-in screen of app.gardsign.com (Tekentool's templates/user/Security/
 * login.html.twig and assets/styles/site/auth.css), so the editor, gardsign.com and the app sign in
 * on one screen that looks the same. The garden photograph behind a frosted dark card, the card on
 * the right on a wide screen, centred on a narrow one.
 */
export default function Template(props: TemplateProps<KcContext, I18n>) {
    const { displayInfo = false, displayMessage = true, headerNode, socialProvidersNode = null, infoNode = null, documentTitle, kcContext, i18n, doUseDefaultCss, classes, children } = props;

    const { kcClsx } = getKcClsx({ doUseDefaultCss, classes });
    const { msg, msgStr, currentLanguage, enabledLanguages } = i18n;
    const { auth, url, message, isAppInitiatedAction, realm } = kcContext;

    useEffect(() => {
        document.title = documentTitle ?? msgStr("loginTitle", realm.displayName || "gardsign");
    }, []);

    useSetClassName({ qualifiedName: "html", className: "gs-html" });
    useSetClassName({ qualifiedName: "body", className: "gs-body" });

    const { isReadyToRender } = useInitialize({ kcContext, doUseDefaultCss });
    if (!isReadyToRender) {
        return null;
    }

    const showAttemptedUser = auth !== undefined && auth.showUsername && !auth.showResetCredentials;

    return (
        <div className="gs">
            <div className="gs-bg" aria-hidden="true" style={{ ["--gs-bg-land" as string]: `url(${bgLandUrl})`, ["--gs-bg-port" as string]: `url(${bgPortUrl})` }}>
                <span className="gs-bg__scrim" />
            </div>

            <header className="gs-nav">
                <img className="gs-logo" src={logoUrl} alt="gardsign" width={134} height={30} />
                {enabledLanguages.length > 1 && (
                    <nav className="gs-langs" aria-label={msgStr("languages")}>
                        {enabledLanguages.map(({ languageTag, href }) => (
                            <a key={languageTag} href={href} className={languageTag === currentLanguage.languageTag ? "is-active" : undefined} aria-current={languageTag === currentLanguage.languageTag ? "true" : undefined} lang={languageTag}>
                                {languageTag.toUpperCase()}
                            </a>
                        ))}
                    </nav>
                )}
            </header>

            <main className="gs-main">
                <div className="gs-card">
                    {showAttemptedUser ? (
                        <div className="gs-attempted">
                            <span>{auth.attemptedUsername}</span>
                            <a href={url.loginRestartFlowUrl} className="gs-link">
                                {msg("restartLoginTooltip")}
                            </a>
                        </div>
                    ) : (
                        <h1 className="gs-welcome">{headerNode}</h1>
                    )}

                    {displayMessage && message !== undefined && (message.type !== "warning" || !isAppInitiatedAction) && (
                        <p className={`gs-alert gs-alert--${message.type}`} role={message.type === "error" ? "alert" : "status"} dangerouslySetInnerHTML={{ __html: kcSanitize(message.summary) }} />
                    )}

                    <div id="kc-content">
                        {children}
                        {auth !== undefined && auth.showTryAnotherWayLink && (
                            <form id="kc-select-try-another-way-form" action={url.loginAction} method="post">
                                <input type="hidden" name="tryAnotherWay" value="on" />
                                <button type="submit" className="gs-textbutton">
                                    {msg("doTryAnotherWay")}
                                </button>
                            </form>
                        )}
                    </div>

                    {socialProvidersNode}

                    {displayInfo && (
                        <div id="kc-info" className={kcClsx("kcSignUpClass")}>
                            {infoNode}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
