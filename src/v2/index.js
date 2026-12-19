import appSendInputImport from "./app/sendInput/import.estree.json" with { type: "json" };
import appSendInputMount from "./app/sendInput/mount.estree.json" with { type: "json" };
import appSimpleImport from "./app/simple/import.estree.json" with { type: "json" };
import appSimpleMount from "./app/simple/mount.estree.json" with { type: "json" };

import routesSendInputImport from "./routes/sendInput/import.estree.json" with { type: "json" };
import routesSendInputMount from "./routes/sendInput/mount.estree.json" with { type: "json" };
import routesSimpleImport from "./routes/simple/import.estree.json" with { type: "json" };
import routesSimpleMount from "./routes/simple/mount.estree.json" with { type: "json" };

import endPointsSendInputImport from "./end-points/sendInput/import.estree.json" with { type: "json" };
import endPointsSendInputMount from "./end-points/sendInput/mount.estree.json" with { type: "json" };

const v2 = Object.freeze({
    version: "v2",
    snippets: {
        app: {
            sendInput: {
                import: appSendInputImport,
                mount: appSendInputMount
            },
            simple: {
                import: appSimpleImport,
                mount: appSimpleMount
            }
        },
        routes: {
            sendInput: {
                import: routesSendInputImport,
                mount: routesSendInputMount
            },
            simple: {
                import: routesSimpleImport,
                mount: routesSimpleMount
            }
        },
        endPoints: {
            sendInput: {
                import: endPointsSendInputImport,
                mount: endPointsSendInputMount
            }
        }
    }
});

export default v2;
