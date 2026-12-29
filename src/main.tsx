import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import { KcPage } from "./kc.gen";
import { staffRedirectUrl } from "./login/staff";

// The following block can be uncommented to test a specific page with `yarn dev`
// Don't forget to comment back or your bundle size will increase
/*
import { getKcContextMock } from "./login/KcPageStory";

if (import.meta.env.DEV) {
    window.kcContext = getKcContextMock({
        pageId: "register.ftl",
        overrides: {}
    });
}
*/

// The gardsign sign-in screen is drawn by React: fetch its chunk now, alongside KcPage's, instead of
// after it. One round trip less before the card shows.
if (window.kcContext?.themeName === "gardsign") {
    void import("./login/gardsign/KcPageGardsign");
}

const staffUrl = window.kcContext && staffRedirectUrl(window.kcContext);
if (staffUrl) {
    // Not in the history: "back" from the staff login should not land here and go on again.
    window.location.replace(staffUrl);
} else {
    createRoot(document.getElementById("root")!).render(
        <StrictMode>
            {!window.kcContext ? (
                <h1>No Keycloak Context</h1>
            ) : (
                <KcPage kcContext={window.kcContext} />
            )}
        </StrictMode>
    );
}
