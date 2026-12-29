import type { KcContext } from "./KcContext";

type LoginContext = Extract<KcContext, { pageId: "login.ftl" }>;

/** The yourgrow realm's identity provider that is the staff realm, and whose addresses belong there. */
const STAFF_ALIAS = "staff";
const STAFF_DOMAINS = ["gardsign.com"];

/** The providers to show as buttons. Staff get no button: their address is enough. */
export const publicProviders = ({ social }: LoginContext) => (social?.providers ?? []).filter(p => p.alias !== STAFF_ALIAS);

/** The staff login for this address; undefined for anyone else, and while Keycloak has no staff provider. */
export function staffLoginUrl({ social }: LoginContext, email: string): string | undefined {
    const address = email.trim().toLowerCase();
    if (!STAFF_DOMAINS.some(domain => address.endsWith(`@${domain}`))) return undefined;
    const provider = social?.providers?.find(p => p.alias === STAFF_ALIAS);
    return provider && `${provider.loginUrl}&login_hint=${encodeURIComponent(address)}`;
}

/**
 * Where this page goes on to instead of being shown: the staff login, for a staff address that was
 * refused here or that the app sent along. Not for one the browser remembered, which may well have a
 * password here, and not with a message on the page: that is someone who came back from the staff login.
 */
export function staffRedirectUrl(kcContext: KcContext): string | undefined {
    if (kcContext.pageId !== "login.ftl") return undefined;
    const { login, message, messagesPerField } = kcContext;
    const refused = messagesPerField.existsError("username", "password");
    if (!refused && (message || login.rememberMe)) return undefined;
    return staffLoginUrl(kcContext, login.username ?? "");
}
