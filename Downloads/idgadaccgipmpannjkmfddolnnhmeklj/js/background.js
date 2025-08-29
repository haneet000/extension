/*! For license information please see background.js.LICENSE.txt */
import * as e from "../resources/core_engine.main.js";
var t = {
    d: (e, n) => {
        for (var r in n) t.o(n, r) && !t.o(e, r) && Object.defineProperty(e, r, {
            enumerable: !0,
            get: n[r]
        })
    }
};
t.g = function() {
    if ("object" == typeof globalThis) return globalThis;
    try {
        return this || new Function("return this")()
    } catch (e) {
        if ("object" == typeof window) return window
    }
}(), t.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t);
const n = (s = {
    engine: () => e.engine
}, o = {}, t.d(o, s), o).engine, r = n.browser(), i = {
    chrome: {
        PROD: "idgadaccgipmpannjkmfddolnnhmeklj",
        EA: "amhmmkiplhcagoggialfgcnfkjklfpal"
    },
    edge: {
        PROD: "fephhmmlanlhoiaphlodlhbmbnkmkckn"
    }
};
var s, o;

function a() {
    return r.runtime.getManifest().version
}

function c() {
    return r.runtime.id
}

function u() {
    return Object.values(i.edge).includes(c()) ? "edge" : "chrome"
}
const l = function() {
    return !("update_url" in r.runtime.getManifest())
}, h = i[u()].PROD, d = i[u()].EA;

function f({
    name: e,
    shortcut: t,
    text: n
}, r) {
    let i = "/new#?source=" + encodeURIComponent(r);
    i += "&text=" + encodeURIComponent(n), e && (i += "&name=" + encodeURIComponent(e)), t && (i += "&shortcut=" + encodeURIComponent(t)), p(i)
}
const p = async function(e = "") {
    let t;
    t = "https://dashboard.blaze.today" + e;
    const n = await r.tabs.create({
        url: t,
        active: !0
    });
    await r.windows.update(n.windowId, {
        focused: !0
    })
}, g = function(e) {
    if (!e) return !1;
    const t = e.trim();
    return !["chrome://", "chrome-error://", "data:", "https://chrome.google.com/webstore", "https://chromewebstore.google.com/", "chrome-extension://", "edge://"].some((e => t.startsWith(e)))
}, m = function(e) {
    return e && !e.discarded && g(e.url)
}, y = {
    running: []
};

function w(e, t, n = {
    key: ""
}) {
    const i = { ...y
    };
    if (t)
        if ("running" === e) {
            const e = {
                key: n.key,
                time: Date.now()
            };
            y.running = y.running.concat(e)
        } else y[e] = !0;
    else "running" === e ? y.running = y.running.filter((e => e.key !== n.key)) : delete y[e];
    ! function(e) {
        let t, n, i, s = "regular";
        if (y.loggedOut) {
            if (e.loggedOut) return;
            t = "disabled", n = "", i = "Log-in to Text Blaze"
        } else if (y.running.length > 0) {
            s = null, t = "enabled", n = null;
            const e = y.running.length;
            i = "Text Blaze is currently running " + (1 === e ? "a snippet" : e + " snippets")
        } else y.error ? (t = "error", n = "!", i = y.errorMessage ? y.errorMessage.substring(0, 1e3) : "There was an error.") : y.disabled ? (t = "disabled", n = "", i = "Text Blaze is disabled on this page") : y.enabled ? (t = "enabled", n = "", i = "Text Blaze is enabled on this page") : (t = "disabled", n = "", i = "Text Blaze is inactive on this page");
        r.browserAction.setPopup({
            popup: "/html/popup.html"
        }), r.browserAction.setIcon({
            path: `/images/icon_32${"regular"===s?"":"_"+s}.png`
        }), r.browserAction.setBadgeText({
            text: n
        }), r.browserAction.setTitle({
            title: i
        })
    }(i)
}
const b = new class {
    constructor() {
        this.ports = {}
    }
    postMessage(e) {
        Object.values(this.ports).forEach((t => t.postMessage(e)))
    }
    addPort(e, t) {
        this.ports[t] = e
    }
    removePort(e) {
        delete this.ports[e]
    }
};
r.runtime.onConnect.addListener((e => {
    if ("content-script" === e.name) {
        const t = e.sender.tab.id,
            n = `content-script-${t}`;
        b.addPort(e, n), e.onDisconnect.addListener((() => {
            b.removePort(n), w("enabled", !1), w("disabled", !1), w("error", !1)
        }))
    }
})), r.runtime.onInstalled.addListener((async ({
    reason: e
}) => {
    if ("install" !== e) return;
    const t = await r.tabs.create({
        url: "https://blaze.today/welcome",
        active: !0
    });
    await r.windows.update(t.windowId, {
        focused: !0
    })
})), r.commands.onCommand.addListener(((e, t) => {
    "new-snippet-from-selection" === e && n.commands.newSnippetFromSelection(t)
})), r.tabs.onUpdated.addListener(((e, t, i) => {
    m(i) && r.tabs.sendMessage(e, {
        command: "tab-updated"
    })
})), r.tabs.onActivated.addListener((async ({
    tabId: e
}) => {
    const t = await r.tabs.get(e);
    m(t) && r.tabs.sendMessage(e, {
        command: "tab-updated"
    })
})), r.runtime.onMessage.addListener(((e, t, i) => {
    if ("new-snippet" === e.command) f(e.props, "extension-menu");
    else if ("dashboard" === e.command) p();
    else if ("badge" === e.command) {
        const t = e.options;
        w(t.name, t.value, {
            key: t.key
        })
    } else if ("user-logged-out" === e.command) {
        const e = { ...y
        };
        y.loggedOut = !0,
            function(e) {
                let t, n, i, s = "regular";
                if (y.loggedOut) {
                    if (e.loggedOut) return;
                    t = "disabled", n = "", i = "Log-in to Text Blaze"
                } else if (y.running.length > 0) {
                    s = null, t = "enabled", n = null;
                    const e = y.running.length;
                    i = "Text Blaze is currently running " + (1 === e ? "a snippet" : e + " snippets")
                } else y.error ? (t = "error", n = "!", i = y.errorMessage ? y.errorMessage.substring(0, 1e3) : "There was an error.") : y.disabled ? (t = "disabled", n = "", i = "Text Blaze is disabled on this page") : y.enabled ? (t = "enabled", n = "", i = "Text Blaze is enabled on this page") : (t = "disabled", n = "", i = "Text Blaze is inactive on this page");
                r.browserAction.setPopup({
                    popup: "/html/popup.html"
                }), r.browserAction.setIcon({
                    path: `/images/icon_32${"regular"===s?"":"_"+s}.png`
                }), r.browserAction.setBadgeText({
                    text: n
                }), r.browserAction.setTitle({
                    title: i
                })
            }(e)
    } else if ("user-logged-in" === e.command) {
        const e = { ...y
        };
        y.loggedOut = !1,
            function(e) {
                let t, n, i, s = "regular";
                if (y.loggedOut) {
                    if (e.loggedOut) return;
                    t = "disabled", n = "", i = "Log-in to Text Blaze"
                } else if (y.running.length > 0) {
                    s = null, t = "enabled", n = null;
                    const e = y.running.length;
                    i = "Text Blaze is currently running " + (1 === e ? "a snippet" : e + " snippets")
                } else y.error ? (t = "error", n = "!", i = y.errorMessage ? y.errorMessage.substring(0, 1e3) : "There was an error.") : y.disabled ? (t = "disabled", n = "", i = "Text Blaze is disabled on this page") : y.enabled ? (t = "enabled", n = "", i = "Text Blaze is enabled on this page") : (t = "disabled", n = "", i = "Text Blaze is inactive on this page");
                r.browserAction.setPopup({
                    popup: "/html/popup.html"
                }), r.browserAction.setIcon({
                    path: `/images/icon_32${"regular"===s?"":"_"+s}.png`
                }), r.browserAction.setBadgeText({
                    text: n
                }), r.browserAction.setTitle({
                    title: i
                })
            }(e)
    }
    return !0
}));
const v = "service_worker" === self.constructor.name;
v && r.runtime.onStartup.addListener((() => {
    n.settings.getSettings().then((e => {
        e.version !== a() && n.settings.setSettings({
            version: a()
        })
    }))
}));
const k = "offscreen.html",
    _ = "OFFSCREEN_DOCUMENT_ACTION_TYPE",
    x = "BACKGROUND_ACTION_TYPE";
let j;
async function O(e, t) {
    return await r.runtime.sendMessage({
        type: _,
        target: "offscreen",
        data: e,
        command: t
    })
}
async function S(e) {
    await (async function() {
        if (await r.offscreen.hasDocument()) return;
        await r.offscreen.createDocument({
            url: k,
            reasons: ["LOCAL_STORAGE"],
            justification: "Maintain session data in service worker"
        })
    })(), O(e, "SAVE_DATA_IN_SESSION_STORAGE")
}
async function C() {
    return await O(null, "GET_DATA_FROM_SESSION_STORAGE")
}
async function E() {
    j = await C(), n.settings.setStorage(j)
}
v && (r.runtime.onStartup.addListener(E), r.storage.onChanged.addListener(E)), (async () => {
    var e;
    if (v) {
        await E();
        let e = await n.settings.getSettings();
        e.version !== a() && (e = { ...e,
            version: a()
        }, await n.settings.setSettings(e)), await n.settings.load(), n.settings.on("change", (async e => {
            var t;
            j = { ...j,
                ...e
            }, await S(j)
        })), null === (e = self.navigator) || void 0 === e || null === (t = e.serviceWorker) || void 0 === t || t.addEventListener("message", (e => {
            e.data && e.data.type === x && "INITIALIZE_SETTINGS" === e.data.command && n.settings.load()
        }))
    } else n.settings.load()
})();