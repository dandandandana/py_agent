//
// Copyright (C) Microsoft. All rights reserved.
//
// isDebugBuild.ts
var isDebugBuild = false;
//@ sourceMappingURL=isDebugBuild.js.map

// assert.ts
var F12;
(function (F12) {
    (function (Tools) {
        (function (Utility) {
            var Assert = (function () {
                function Assert() { }
                Assert.IsTrue = function IsTrue(condition, message) {
                    if(!condition) {
                        message = message ? "Internal error. " + message : "Internal error. Unexpectedly false.";
                        Assert.Fail(message);
                    }
                };
                Assert.IsFalse = function IsFalse(condition, message) {
                    if(condition) {
                        message = message ? "Internal error. " + message : "Internal error. Unexpectedly true.";
                        Assert.Fail(message);
                    }
                };
                Assert.IsNull = function IsNull(value, message) {
                    if(value !== null) {
                        message = message ? "Internal error. " + message : "Internal error. Unexpectedly not null.";
                        message += " '" + value + "'";
                        Assert.Fail(message);
                    }
                };
                Assert.IsUndefined = function IsUndefined(value, message) {
                    if(value !== undefined) {
                        message = message ? "Internal error. " + message : "Internal error. Unexpectedly not undefined.";
                        message += " '" + value + "'";
                        Assert.Fail(message);
                    }
                };
                Assert.HasValue = function HasValue(value, message) {
                    if(value === null || value === undefined) {
                        message = message ? "Internal error. " + message : "Internal error. Unexpectedly null or undefined.";
                        Assert.Fail(message);
                    }
                };
                Assert.AreEqual = function AreEqual(value1, value2, message) {
                    if(value1 !== value2) {
                        message = message ? "Internal error. " + message : "Internal error. Unexpectedly not equal.";
                        message += " '" + value1 + "' !== '" + value2 + "'.";
                        Assert.Fail(message);
                    }
                };
                Assert.AreNotEqual = function AreNotEqual(value1, value2, message) {
                    if(value1 === value2) {
                        message = message ? "Internal error. " + message : "Internal error. Unexpectedly equal.";
                        message += " '" + value1 + "' === '" + value2 + "'.";
                        Assert.Fail(message);
                    }
                };
                Assert.Fail = function Fail(message) {
                    var error = new Error((message || "Assert failed.") + "\n");
                    try  {
                        throw error;
                    } catch (e) {
                        if(Common && Common.ErrorHandling) {
                            Common.ErrorHandling.ReportErrorGivenStack(e);
                        }
                        throw e;
                    }
                };
                return Assert;
            })();
            Utility.Assert = Assert;            
        })(Tools.Utility || (Tools.Utility = {}));
        var Utility = Tools.Utility;
    })(F12.Tools || (F12.Tools = {}));
    var Tools = F12.Tools;
})(F12 || (F12 = {}));
//@ sourceMappingURL=assert.js.map

// KeyCodes.ts
var Common;
(function (Common) {
    "use strict";
    var Keys = (function () {
        function Keys() { }
        Keys.c = "c";
        Keys.DEL = "Del";
        Keys.DOWN = "Down";
        Keys.END = "End";
        Keys.ENTER = "Enter";
        Keys.F10 = "F10";
        Keys.HOME = "Home";
        Keys.LEFT = "Left";
        Keys.RIGHT = "Right";
        Keys.SPACEBAR = "Spacebar";
        Keys.UP = "Up";
        return Keys;
    })();
    Common.Keys = Keys;    
    (function (KeyCodes) {
        KeyCodes._map = [];
        KeyCodes.BACKSPACE = 8;
        KeyCodes.TAB = 9;
        KeyCodes.ENTER = 13;
        KeyCodes.SHIFT = 16;
        KeyCodes.CONTROL = 17;
        KeyCodes.ALT = 18;
        KeyCodes.CAPS_LOCK = 20;
        KeyCodes.ESCAPE = 27;
        KeyCodes.SPACE = 32;
        KeyCodes.PAGE_UP = 33;
        KeyCodes.PAGE_DOWN = 34;
        KeyCodes.END = 35;
        KeyCodes.HOME = 36;
        KeyCodes.ARROW_LEFT = 37;
        KeyCodes.ARROW_FIRST = 37;
        KeyCodes.ARROW_UP = 38;
        KeyCodes.ARROW_RIGHT = 39;
        KeyCodes.ARROW_DOWN = 40;
        KeyCodes.ARROW_LAST = 40;
        KeyCodes.INSERT = 45;
        KeyCodes.DELETE = 46;
        KeyCodes.A = 65;
        KeyCodes.B = 66;
        KeyCodes.C = 67;
        KeyCodes.D = 68;
        KeyCodes.E = 69;
        KeyCodes.F = 70;
        KeyCodes.G = 71;
        KeyCodes.H = 72;
        KeyCodes.I = 73;
        KeyCodes.J = 74;
        KeyCodes.K = 75;
        KeyCodes.L = 76;
        KeyCodes.M = 77;
        KeyCodes.N = 78;
        KeyCodes.O = 79;
        KeyCodes.P = 80;
        KeyCodes.Q = 81;
        KeyCodes.R = 82;
        KeyCodes.S = 83;
        KeyCodes.T = 84;
        KeyCodes.U = 85;
        KeyCodes.V = 86;
        KeyCodes.W = 87;
        KeyCodes.X = 88;
        KeyCodes.Y = 89;
        KeyCodes.Z = 90;
        KeyCodes.CONTEXTMENU = 93;
        KeyCodes.MULTIPLY = 106;
        KeyCodes.PLUS = 107;
        KeyCodes.MINUS = 109;
        KeyCodes.F1 = 112;
        KeyCodes.F2 = 113;
        KeyCodes.F3 = 114;
        KeyCodes.F4 = 115;
        KeyCodes.F5 = 116;
        KeyCodes.F6 = 117;
        KeyCodes.F7 = 118;
        KeyCodes.F8 = 119;
        KeyCodes.F9 = 120;
        KeyCodes.F10 = 121;
        KeyCodes.F11 = 122;
        KeyCodes.F12 = 123;
        KeyCodes.COMMA = 188;
        KeyCodes.PERIOD = 190;
    })(Common.KeyCodes || (Common.KeyCodes = {}));
    var KeyCodes = Common.KeyCodes;
    (function (MouseButtons) {
        MouseButtons._map = [];
        MouseButtons.LEFT_BUTTON = 0;
        MouseButtons.MIDDLE_BUTTON = 1;
        MouseButtons.RIGHT_BUTTON = 2;
    })(Common.MouseButtons || (Common.MouseButtons = {}));
    var MouseButtons = Common.MouseButtons;
    (function (KeyFlags) {
        KeyFlags._map = [];
        KeyFlags.KeyFlags_None = 0x0;
        KeyFlags.KeyFlags_Shift = 0x1;
        KeyFlags.KeyFlags_Ctrl = 0x2;
        KeyFlags.KeyFlags_Alt = 0x4;
    })(Common.KeyFlags || (Common.KeyFlags = {}));
    var KeyFlags = Common.KeyFlags;
    function blockBrowserAccelerators() {
        document.addEventListener("keydown", function (e) {
            return preventIEKeys(e);
        });
        document.addEventListener("contextmenu", function (e) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        });
        window.addEventListener("mousewheel", function (e) {
            if(e.ctrlKey) {
                e.preventDefault();
                e.stopPropagation();
                return false;
            }
        });
    }
    Common.blockBrowserAccelerators = blockBrowserAccelerators;
    function HasAnyOfAltCtrlShiftKeyFlags(e) {
        return e.shiftKey || e.ctrlKey || e.altKey;
    }
    Common.HasAnyOfAltCtrlShiftKeyFlags = HasAnyOfAltCtrlShiftKeyFlags;
    function preventIEKeys(e) {
        if(e.keyCode === Common.KeyCodes.F5 || e.keyCode === Common.KeyCodes.F6 || (e.keyCode === Common.KeyCodes.F10 && e.shiftKey) || (e.keyCode === Common.KeyCodes.F && e.ctrlKey)) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
        return true;
    }
    Common.preventIEKeys = preventIEKeys;
})(Common || (Common = {}));
//@ sourceMappingURL=KeyCodes.js.map

// HostBridge.ts
var Common;
(function (Common) {
    (function (ResourceLocation) {
        ResourceLocation._map = [];
        ResourceLocation.Local = 2;
        ResourceLocation.Host = 3;
    })(Common.ResourceLocation || (Common.ResourceLocation = {}));
    var ResourceLocation = Common.ResourceLocation;
    var IEHostBridge = (function () {
        function IEHostBridge(externalObj) {
            this._externalObj = externalObj;
        }
        IEHostBridge.prototype.start = function () {
        };
        IEHostBridge.prototype.loadCssFile = function (fileName, isCommonFile) {
            throw "Not supported.";
        };
        IEHostBridge.prototype.loadString = function (resourceId) {
            return Plugin.Resources.getString("/Common/" + resourceId);
        };
        IEHostBridge.prototype.loadFormattedString = function (resourceId, parameters) {
            return Plugin.Resources.getString("/Common/" + resourceId, parameters);
        };
        IEHostBridge.prototype.getIsToolWindowActive = function () {
            return new SynchronousPromise(function () {
                return false;
            });
        };
        IEHostBridge.prototype.getAreCodeMarkersEnabled = function () {
            return new SynchronousPromise(function () {
                return true;
            });
        };
        IEHostBridge.prototype.getIsAtBreakpoint = function () {
            return new SynchronousPromise(function () {
                return (Plugin).F12.Debugger.getIsAtBreakpoint();
            });
        };
        IEHostBridge.prototype.getIsAtBreakpointInWorker = function () {
            return new SynchronousPromise(function () {
                return (Plugin).F12.Debugger.getIsAtBreakpointInWorker();
            });
        };
        IEHostBridge.prototype.addEventListener = function (eventName, callback) {
            (Plugin).F12.addEventListener(eventName, callback);
        };
        IEHostBridge.prototype.removeEventListener = function (eventName, callback) {
            (Plugin).F12.removeEventListener(eventName, callback);
        };
        IEHostBridge.prototype.fireCodeMarker = function (codeMarker) {
            Plugin.VS.Internal.CodeMarkers.fire(codeMarker);
        };
        IEHostBridge.prototype.executeBreakModeCommand = function (id, command, isWorker, createInvoker) {
            if (typeof createInvoker === "undefined") { createInvoker = BridgeHelpers.createInvoker; }
            if(!(Plugin).F12.Debugger.getIsAtBreakpoint()) {
                return new SynchronousPromise(function () {
                    return false;
                });
            }
            var invoker = createInvoker(id, command, isWorker);
            return (Plugin).F12.Debugger.executeBreakModeCommand(invoker);
        };
        IEHostBridge.prototype.takeForeground = function () {
            (Plugin).F12.takeForeground();
        };
        IEHostBridge.prototype.setForeground = function (hwnd) {
            return new SynchronousPromise(function () {
                return (Plugin).F12.setForeground(hwnd);
            });
        };
        IEHostBridge.prototype.allowRemoteToTakeForeground = function () {
            return new SynchronousPromise(function () {
                var pid = (Plugin).F12.getRemoteProcessId();
                return (Plugin).F12.allowSetForeground(pid);
            });
        };
        IEHostBridge.prototype.notifyOnBrowserActivate = function () {
        };
        IEHostBridge.prototype.log = function (message) {
            Plugin.log(message);
        };
        IEHostBridge.prototype.notifyUnsupportedBrowser = function (documentMode) {
        };
        IEHostBridge.prototype.openF1HelpLink = function (keyword) {
            var f1OnlineBaseUrl = "http://msdn.microsoft.com/query/dev12.query?appId=Dev12IDEF1&l=";
            var webClientF1KeywordPrefix = "VS.WebClient.Help.";
            var url = f1OnlineBaseUrl + Plugin.Culture.lang.toUpperCase() + "&k=k(" + webClientF1KeywordPrefix + keyword + ")";
            (Plugin).F12.openBrowser(url);
        };
        IEHostBridge.prototype.openDocumentLink = function (deployedUrl, line, col) {
            Plugin.Host.showDocument(deployedUrl, line || 1, col || 1);
        };
        IEHostBridge.prototype.hookEyeDropper = function (hook) {
            this._externalObj.utilities.hookEyeDropper(hook);
        };
        IEHostBridge.prototype.getEyeDropperColor = function () {
            return this._externalObj.utilities.getEyeDropperColor();
        };
        IEHostBridge.prototype.unhookEyeDropper = function () {
            this._externalObj.utilities.unhookEyeDropper();
        };
        IEHostBridge.prototype.showContextMenu = function (name, x, y, callBack, menuParams) {
        };
        Object.defineProperty(IEHostBridge.prototype, "inspectElementId", {
            get: function () {
                return (Plugin).F12.getInspectElementId();
            },
            set: function (elementId) {
                (Plugin).F12.setInspectElementId(elementId);
            },
            enumerable: true,
            configurable: true
        });
        IEHostBridge.prototype.activateTab = function (pluginName) {
            if(pluginName == "Dom") {
                (Plugin).F12.activateTab(5);
            }
        };
        IEHostBridge.prototype.openBrowser = function (url) {
            (Plugin).F12.openBrowser(url);
        };
        IEHostBridge.prototype.readPluginFile = function (fileName) {
            return this._externalObj.storage.readResourceText(fileName, ResourceLocation.Local);
        };
        return IEHostBridge;
    })();
    Common.IEHostBridge = IEHostBridge;    
    var HostBridge = (function () {
        function HostBridge() {
            this._proxy = Plugin.Utilities.JSONMarshaler.attachToPublishedObject("F12.Common.Bridge.IHostBridge", this, true);
        }
        HostBridge.prototype.start = function () {
            this._proxy._post("start");
        };
        HostBridge.prototype.loadCssFile = function (fileName, isCommonFile) {
            throw "Not supported.";
        };
        HostBridge.prototype.loadString = function (resourceId) {
            return Plugin.Resources.getString(resourceId);
        };
        HostBridge.prototype.loadFormattedString = function (resourceId, parameters) {
            return Plugin.Resources.getString(resourceId, parameters);
        };
        HostBridge.prototype.getIsToolWindowActive = function () {
            return new SynchronousPromise(function () {
                return false;
            });
        };
        HostBridge.prototype.getAreCodeMarkersEnabled = function () {
            return new SynchronousPromise(function () {
                return true;
            });
        };
        HostBridge.prototype.getIsAtBreakpoint = function () {
            return this._proxy._call("getIsAtBreakpoint");
        };
        HostBridge.prototype.getIsAtBreakpointInWorker = function () {
            return this._proxy._call("getIsAtBreakpointInWorker");
        };
        HostBridge.prototype.takeForeground = function () {
            this._proxy._post("takeForeground");
        };
        HostBridge.prototype.setForeground = function (hwnd) {
            var _this = this;
            return this._proxy._call("getHostProcessId").then(function (pid) {
                Plugin.Host.allowSetForeground(pid);
                return _this._proxy._call("setForeground", hwnd);
            });
        };
        HostBridge.prototype.allowRemoteToTakeForeground = function () {
            return this._proxy._call("getRemoteProcessId").then(function (pid) {
                Plugin.Host.allowSetForeground(pid);
            });
        };
        HostBridge.prototype.addEventListener = function (eventName, callback) {
            this._proxy.addEventListener(eventName, callback);
        };
        HostBridge.prototype.removeEventListener = function (eventName, callback) {
            this._proxy.removeEventListener(eventName, callback);
        };
        HostBridge.prototype.fireCodeMarker = function (codeMarker) {
            Plugin.VS.Internal.CodeMarkers.fire(codeMarker);
        };
        HostBridge.prototype.executeBreakModeCommand = function (id, command, isWorker, createInvoker) {
            if (typeof createInvoker === "undefined") { createInvoker = BridgeHelpers.createInvoker; }
            var invoker = createInvoker(id, command, isWorker);
            return this._proxy._call("executeBreakModeCommand", invoker);
        };
        HostBridge.prototype.notifyOnBrowserActivate = function () {
        };
        HostBridge.prototype.log = function (message) {
            Plugin.log(message);
        };
        HostBridge.prototype.notifyUnsupportedBrowser = function (documentMode) {
        };
        HostBridge.prototype.openF1HelpLink = function (keyword) {
            this._proxy._post("openF1HelpLink", keyword);
        };
        HostBridge.prototype.openDocumentLink = function (deployedUrl, line, col) {
            Plugin.Host.showDocument(deployedUrl, line, col);
        };
        HostBridge.prototype.hookEyeDropper = function (hook) {
            throw "not implemented.";
        };
        HostBridge.prototype.getEyeDropperColor = function () {
            throw "not implemented.";
        };
        HostBridge.prototype.unhookEyeDropper = function () {
            throw "not implemented.";
        };
        Object.defineProperty(HostBridge.prototype, "inspectElementId", {
            get: function () {
                return "";
            },
            set: function (elementId) {
            },
            enumerable: true,
            configurable: true
        });
        HostBridge.prototype.activateTab = function (tabId) {
        };
        HostBridge.prototype.openBrowser = function (url) {
        };
        HostBridge.prototype.readPluginFile = function (fileName) {
            throw "not implemented.";
        };
        return HostBridge;
    })();
    Common.HostBridge = HostBridge;    
    var SynchronousPromise = (function () {
        function SynchronousPromise(result, error) {
            this._result = result;
            this._error = error;
        }
        SynchronousPromise.prototype.done = function (completed, error, progress) {
            try  {
                var result = this._result && this._result();
                if(completed) {
                    completed(result);
                }
            } catch (e) {
                if(error) {
                    error(e);
                } else {
                    throw e;
                }
            }
        };
        SynchronousPromise.prototype.then = function (completed, error, progress) {
            throw "not implemented";
        };
        SynchronousPromise.prototype.cancel = function () {
        };
        return SynchronousPromise;
    })();
    Common.SynchronousPromise = SynchronousPromise;    
    var BridgeHelpers = (function () {
        function BridgeHelpers() { }
        BridgeHelpers.createInvoker = function createInvoker(id, command, isWorker) {
            var invoker = "__BROWSERTOOLS_CONSOLE_BREAKMODE_FUNC('" + id + "', '" + command + "');";
            if(id && isWorker) {
                var escapedCommand = JSON.stringify(command).slice(1, -1);
                invoker = "    __BROWSERTOOLS_CONSOLE_BREAKMODE_INVOKER = { returnValue: { isError: false } };\n" + "    try {\n" + "        // Evaluate the input using the current breakpoint context \n" + "        __BROWSERTOOLS_CONSOLE_BREAKMODE_INVOKER.returnValue.result = eval(\"" + escapedCommand + "\");\n" + "    } catch(e) {\n" + "        __BROWSERTOOLS_CONSOLE_BREAKMODE_INVOKER.returnValue.result = e;\n" + "        __BROWSERTOOLS_CONSOLE_BREAKMODE_INVOKER.returnValue.isError = true;\n" + "    }\n" + "\n" + "    // Call the remote side console with the result from the eval that used the current breakpoint context \n" + "    __BROWSERTOOLS_CONSOLE_BREAKMODE_FUNC('" + id + "', __BROWSERTOOLS_CONSOLE_BREAKMODE_INVOKER.returnValue);\n" + "\n" + "    __BROWSERTOOLS_CONSOLE_BREAKMODE_INVOKER = null;\n";
            } else if(id && !isWorker) {
                var escapedCommand = JSON.stringify(command).slice(1, -1);
                invoker = "    window.__BROWSERTOOLS_CONSOLE_BREAKMODE_INVOKER = { inline:[], result: undefined, isError: false };\n" + "    try {\n" + "        if ((typeof window.cd) === 'undefined') {\n" + "           window.cd = window.console.cd;\n" + "           window.__BROWSERTOOLS_CONSOLE_BREAKMODE_INVOKER.inline.push({ name: 'cd', func: window.console.cd });\n" + "        }\n" + "        if ((typeof window.dir) === 'undefined') {\n" + "           window.dir = window.console.dir;\n" + "           window.__BROWSERTOOLS_CONSOLE_BREAKMODE_INVOKER.inline.push({ name: 'dir', func: window.console.dir });\n" + "        }\n" + "        if ((typeof window.select) === 'undefined') {\n" + "           window.select = window.console.select;\n" + "           window.__BROWSERTOOLS_CONSOLE_BREAKMODE_INVOKER.inline.push({ name: 'select', func: window.console.select });\n" + "        }\n" + "\n" + "        if ((typeof window.$) === 'undefined') {\n" + "           window.$ = window.__BROWSERTOOLS_CONSOLE.$;\n" + "           window.__BROWSERTOOLS_CONSOLE_BREAKMODE_INVOKER.inline.push({ name: '$', func: window.$ });\n" + "        }\n" + "        if ((typeof window.$$) === 'undefined') {\n" + "           window.$$ = window.__BROWSERTOOLS_CONSOLE.$$;\n" + "           window.__BROWSERTOOLS_CONSOLE_BREAKMODE_INVOKER.inline.push({ name: '$$', func: window.$$ });\n" + "        }\n" + "        if (window.__BROWSERTOOLS_DOMEXPLORER_STORED_ELEMENTS) {\n" + "           (function() { for (var i = 0; i <= 4; i++) {\n" + "              if ((typeof window['$' + i]) === 'undefined') {\n" + "                 window['$' + i] = window.__BROWSERTOOLS_DOMEXPLORER_STORED_ELEMENTS[i];\n" + "                 window.__BROWSERTOOLS_CONSOLE_BREAKMODE_INVOKER.inline.push({ name: '$' + i, func: window['$' + i] });\n" + "              }\n" + "           }})();\n" + "        }\n" + "\n" + "        // Evaluate the input using the current breakpoint context \n" + "        window.__BROWSERTOOLS_CONSOLE_BREAKMODE_INVOKER.result = eval(\"" + escapedCommand + "\");\n" + "    } catch(e) {\n" + "        window.__BROWSERTOOLS_CONSOLE_BREAKMODE_INVOKER.result = e;\n" + "        window.__BROWSERTOOLS_CONSOLE_BREAKMODE_INVOKER.isError = true;\n" + "    }\n" + "\n" + "    // Call the remote side console with the result from the eval that used the current breakpoint context \n" + "    __BROWSERTOOLS_CONSOLE_BREAKMODE_FUNC('" + id + "', window.__BROWSERTOOLS_CONSOLE_BREAKMODE_INVOKER);\n" + "\n" + "    // Clean up the short-cut functions\n" + "    (function() { for (var i = 0; i < window.__BROWSERTOOLS_CONSOLE_BREAKMODE_INVOKER.inline.length; i++) {\n" + "       if (window[window.__BROWSERTOOLS_CONSOLE_BREAKMODE_INVOKER.inline[i].name] === window.__BROWSERTOOLS_CONSOLE_BREAKMODE_INVOKER.inline[i].func) {\n" + "           delete window[window.__BROWSERTOOLS_CONSOLE_BREAKMODE_INVOKER.inline[i].name];\n" + "       }\n" + "    }})();\n" + "    window.__BROWSERTOOLS_CONSOLE_BREAKMODE_INVOKER = null;";
            }
            return invoker;
        };
        return BridgeHelpers;
    })();    
})(Common || (Common = {}));
//@ sourceMappingURL=HostBridge.js.map

// toolwindow.ts
var toolwindowHelpers = {
    codeMarkers: {
        perfBrowserTools_DiagnosticsToolWindowsConsoleReady: 23609,
        perfBrowserTools_DiagnosticsToolWindowsDomExplorerReady: 23610,
        perfBrowserTools_DiagnosticsToolWindowsExpandConsoleObjectBegin: 23611,
        perfBrowserTools_DiagnosticsToolWindowsExpandConsoleObjectEnd: 23612,
        perfBrowserTools_DiagnosticsToolWindowsExpandConsoleObjectInteractive: 23613,
        perfBrowserTools_DiagnosticsToolWindowsConsoleEvalBegin: 23614,
        perfBrowserTools_DiagnosticsToolWindowsConsoleEvalEnd: 23615,
        perfBrowserTools_DiagnosticsToolWindowsDataTreeToggleBegin: 23616,
        perfBrowserTools_DiagnosticsToolWindowsDataTreeToggleEnd: 23617,
        perfBrowserTools_DiagnosticsToolWindowsTreeViewToggleBegin: 23618,
        perfBrowserTools_DiagnosticsToolWindowsTreeViewToggleEnd: 23619,
        perfBrowserTools_DiagnosticsToolWindowsDomExplorerRefreshBegin: 23620,
        perfBrowserTools_DiagnosticsToolWindowsDomExplorerRefreshEnd: 23621,
        perfBrowserTools_DiagnosticsToolWindowsDomExplorerAttributeChanged: 23622,
        perfBrowserTools_DiagnosticsToolWindowsDomExplorerTabChanged: 23623,
        perfBrowserTools_DiagnosticsToolWindowsNetworkExplorerReady: 23624
    },
    _hostBridge: null,
    areCodeMarkersEnabled: false,
    initializeToolWindow: function (hostBridge, onShowCallback) {
        toolwindowHelpers._hostBridge = hostBridge;
        toolwindowHelpers.onShowCallback = onShowCallback;
        document.addEventListener("mousedown", function () {
            toolwindowHelpers._hostBridge.notifyOnBrowserActivate();
            $m(document.body).removeClass("showFocus");
        }, true);
        $m(document).bind("contextmenu", function () {
            return false;
        });
        $m(document).bind("keydown", function (event) {
            if(event.keyCode === Common.KeyCodes.F5 || (event.keyCode === Common.KeyCodes.F10 && event.shiftKey)) {
                event.preventDefault();
                event.stopPropagation();
                return false;
            } else if(event.keyCode === Common.KeyCodes.TAB) {
                $m(document.body).addClass("showFocus");
            }
        });
        $m(".BPT-ToolbarButton").bind("mousedown", function (event) {
            var element = $m(this);
            if(!element.hasClass("BPT-ToolbarButton-StateDisabled")) {
                element.addClass("BPT-ToolbarButton-MouseDown");
            } else {
                event.stopImmediatePropagation();
            }
        });
        $m(".BPT-ToolbarButton").bind("mouseup", function () {
            $m(this).removeClass("BPT-ToolbarButton-MouseDown");
        });
        $m(".BPT-ToolbarButton").bind("mouseleave", function () {
            $m(this).removeClass("BPT-ToolbarButton-MouseDown BPT-ToolbarButton-MouseHover");
        });
        $m(".BPT-ToolbarButton").bind("mouseenter", function (event) {
            var element = $m(this);
            if(!element.hasClass("BPT-ToolbarButton-StateDisabled")) {
                element.addClass("BPT-ToolbarButton-MouseHover");
            } else {
                event.preventDefault();
                event.stopImmediatePropagation();
            }
        });
        $m(".BPT-ToolbarButton").bind("click keydown", function (event) {
            if(event.type === "click" || event.keyCode === Common.KeyCodes.ENTER || event.keyCode === Common.KeyCodes.SPACE) {
                var element = $m(this);
                if(!element.hasClass("BPT-ToolbarButton-StateDisabled")) {
                    var thisElement = element.get(0);
                    if(document.activeElement !== thisElement) {
                        thisElement.focus();
                    }
                } else {
                    event.preventDefault();
                    event.stopImmediatePropagation();
                }
            }
        });
        $m(".BPT-ToolbarToggleButton").bind("click keydown", function (event) {
            if(event.type === "click" || event.keyCode === Common.KeyCodes.ENTER || event.keyCode === Common.KeyCodes.SPACE) {
                var element = $m(this);
                if(!element.hasClass("BPT-ToolbarButton-StateDisabled")) {
                    var thisElement = element.get(0);
                    if(document.activeElement !== thisElement) {
                        thisElement.focus();
                    }
                    if(element.hasClass("BPT-ToolbarToggleButton-StateOn")) {
                        element.removeClass("BPT-ToolbarToggleButton-StateOn");
                        element.attr("aria-pressed", false);
                    } else {
                        element.addClass("BPT-ToolbarToggleButton-StateOn");
                        element.attr("aria-pressed", true);
                    }
                } else {
                    event.preventDefault();
                    event.stopImmediatePropagation();
                }
            }
        });
        $m(".BPT-TabCycle-Horizontal, .BPT-TabCycle-Vertical").children(".BPT-TabCycle-Item").bind("keydown", function (event) {
            if(($m(this).parent().hasClass("BPT-TabCycle-Horizontal") && (event.keyCode === Common.KeyCodes.ARROW_LEFT || event.keyCode === Common.KeyCodes.ARROW_RIGHT)) || ($m(this).parent().hasClass("BPT-TabCycle-Vertical") && (event.keyCode === Common.KeyCodes.ARROW_UP || event.keyCode === Common.KeyCodes.ARROW_DOWN))) {
                var currentElement = $m(this);
                var newElement = ((event.keyCode === Common.KeyCodes.ARROW_LEFT || event.keyCode === Common.KeyCodes.ARROW_UP) ? currentElement.prev(".BPT-TabCycle-Item").first() : currentElement.next(".BPT-TabCycle-Item").first());
                if(newElement.length > 0) {
                    newElement.attr("tabindex", "1");
                    newElement.trigger("focus");
                    newElement.trigger("click");
                    currentElement.removeAttr("tabindex");
                }
            }
        });
        $m(".BPT-TabCycle-Horizontal, .BPT-TabCycle-Vertical").children(".BPT-TabCycle-Item").bind("mousedown", function (event) {
            var oldElement = $m(this).siblings(".BPT-TabCycle-Item").matchAttr("tabindex", "1");
            var newElement = $m(this);
            if(newElement.length > 0) {
                newElement.attr("tabindex", "1");
                newElement.trigger("focus");
                oldElement.removeAttr("tabindex");
            }
        });
        toolwindowHelpers._hostBridge.getAreCodeMarkersEnabled().done(function (data) {
            toolwindowHelpers.areCodeMarkersEnabled = data;
        });
    },
    onShow: function () {
        if(toolwindowHelpers.onShowCallback) {
            toolwindowHelpers.onShowCallback();
        }
    },
    registerErrorComponent: function (component, errorDisplayHandler) {
        window.errorComponent = component;
        window.errorDisplayHandler = errorDisplayHandler;
    },
    registerThemeChange: function (hostBridge, cssFiles, ignoreTreeCssFiles) {
        function onThemeChange() {
            var cssThemeFiles = [
                "toolwindow.css"
            ];
            if(!ignoreTreeCssFiles) {
                cssThemeFiles = cssThemeFiles.concat([
                    "dataTreeView.css", 
                    "htmlTreeView.css"
                ]);
            }
            cssThemeFiles = cssThemeFiles.concat(cssFiles);
            for(var i = 0; i < cssThemeFiles.length; i++) {
                var id = cssThemeFiles[i];
                var contents = hostBridge.loadCssFile(cssThemeFiles[i], i < (!ignoreTreeCssFiles ? 3 : 1));
                var oldStyle = document.getElementById(id);
                if(oldStyle) {
                    document.head.removeChild(oldStyle);
                }
                var styleNode = document.createElement("style");
                styleNode.id = id;
                (styleNode).type = "text/css";
                styleNode.innerHTML = contents;
                document.head.appendChild(styleNode);
            }
            var trees = $m(".BPT-HtmlTree, .BPT-DataTree, .BPT-DataTree-ScrollContainer, .BPT-Toolbar");
            for(var j = 0; j < trees.length; j++) {
                var element = $m(trees.get(j));
                var useDarkTheme = toolwindowHelpers.isDarkThemeBackground(element);
                if(useDarkTheme) {
                    element.addClass("BPT-Tree-DarkTheme");
                } else {
                    element.removeClass("BPT-Tree-DarkTheme");
                }
            }
        }
        hostBridge.addEventListener("themeChange", onThemeChange);
    },
    loadString: function (resourceId, params) {
        return Plugin.Resources.getString.apply(this, [
            "/Common/" + resourceId
        ].concat(params));
    },
    codeMarker: function (codeMarker) {
        if(toolwindowHelpers.areCodeMarkersEnabled) {
            toolwindowHelpers._hostBridge.fireCodeMarker(codeMarker);
        }
    },
    scrollIntoView: function (element, scrollContainer) {
        if(element && element.getBoundingClientRect) {
            var elementRect = element.getBoundingClientRect();
            var containerRect = scrollContainer.getBoundingClientRect();
            var elementTopIsAboveViewport = elementRect.top < containerRect.top;
            var elementBottomIsBelowViewport = elementRect.bottom > containerRect.bottom;
            if(elementTopIsAboveViewport || elementBottomIsBelowViewport) {
                element.scrollIntoView("top");
                return true;
            }
        }
        return false;
    },
    getSortedObjectProperties: function (objectToSort) {
        var sortedPropNames = [];
        for(var propName in objectToSort) {
            sortedPropNames.push(propName);
        }
        sortedPropNames.sort(toolwindowHelpers.naturalSort);
        return sortedPropNames;
    },
    getSortedArrayProperties: function (arrayToSort, key, highPriorityValue) {
        var i;
        var sortedProps = [];
        for(i = 0; i < arrayToSort.length; i++) {
            sortedProps.push({
                property: arrayToSort[i][key],
                realIndex: i
            });
        }
        sortedProps.sort(function (a, b) {
            if(highPriorityValue) {
                if(a.property === highPriorityValue && b.property === highPriorityValue) {
                    return 0;
                } else if(a.property === highPriorityValue) {
                    return -1;
                } else if(b.property === highPriorityValue) {
                    return 1;
                }
            }
            return toolwindowHelpers.naturalSort(a.property, b.property);
        });
        var sortedList = [];
        for(i = 0; i < sortedProps.length; i++) {
            sortedList.push(sortedProps[i].realIndex);
        }
        return sortedList;
    },
    naturalSort: function (a, b) {
        var regexSortGroup = /(\d+)|(\D+)/g;
        var aGroups = String(a).toLowerCase().match(regexSortGroup);
        var bGroups = String(b).toLowerCase().match(regexSortGroup);
        while(aGroups.length > 0 && bGroups.length > 0) {
            var aFront = aGroups.shift();
            var bFront = bGroups.shift();
            var aAsDigit = parseInt(aFront, 10);
            var bAsDigit = parseInt(bFront, 10);
            if(isNaN(aAsDigit) && isNaN(bAsDigit)) {
                if(aFront !== bFront) {
                    return (aFront > bFront ? 1 : -1);
                }
            } else if(isNaN(aAsDigit)) {
                return 1;
            } else if(isNaN(bAsDigit)) {
                return -1;
            } else {
                if(aAsDigit !== bAsDigit) {
                    return (aAsDigit - bAsDigit);
                }
            }
        }
        return aGroups.length - bGroups.length;
    },
    createShortenedUrlText: function (url) {
        var shortenedText = url;
        var javascriptPrefix = "javascript:";
        if(shortenedText.toLowerCase().substr(0, javascriptPrefix.length) === javascriptPrefix) {
            return "javascript:<URI>";
        }
        var indexOfHash = shortenedText.indexOf("#");
        var indexOfQuestionMark = shortenedText.indexOf("?");
        var index = -1;
        if(indexOfHash > -1 && indexOfQuestionMark > -1) {
            index = Math.min(indexOfHash, indexOfQuestionMark);
        } else if(indexOfHash > -1) {
            index = indexOfHash;
        } else if(indexOfQuestionMark > -1) {
            index = indexOfQuestionMark;
        }
        if(index > -1) {
            shortenedText = shortenedText.substring(0, index);
        }
        index = shortenedText.lastIndexOf("/");
        while(index !== -1 && index === (shortenedText.length - 1)) {
            shortenedText = shortenedText.substring(0, shortenedText.length - 1);
            index = shortenedText.lastIndexOf("/");
        }
        if(index > -1) {
            shortenedText = shortenedText.substring(index + 1);
        }
        return shortenedText;
    },
    getTruncatedFileName: function (filePath) {
        if(!filePath) {
            return filePath;
        }
        var maxLength = 20;
        var fileName = toolwindowHelpers.createShortenedUrlText(filePath);
        if(fileName.length > maxLength) {
            var index = maxLength / 2 - 2;
            fileName = fileName.substr(0, index) + this.loadString("Ellipsis") + fileName.substr(fileName.length - index);
        }
        return fileName;
    },
    createFileLinkText: function (fileUrl, line) {
        var linkText = this.getTruncatedFileName(fileUrl);
        if(line) {
            linkText += ":" + line;
        }
        return linkText;
    },
    createLinkDivText: function (link, styles, dontGenerateTooltip) {
        var linker = "";
        if(link && link.url) {
            var url = "\"" + link.url.replace(/\\"/g, "\"") + "\"";
            var linkText = toolwindowHelpers.createShortenedUrlText(link.url);
            var search = "";
            if(link.search) {
                search = "\"" + link.search.replace(/\\"/g, "\"") + "\"";
            }
            linkText = linkText.replace(/&/g, "&amp;").replace(/>/g, "&gt;").replace(/</g, "&lt;");
            linker = "<div class='" + styles + " BPT-FileLink' role='link' data-linkUrl=" + url;
            if(search) {
                linker += " data-linkSearch=" + search;
            }
            if(link.line) {
                linker += " data-linkLine='" + link.line + "'";
            }
            if(link.column) {
                linker += " data-linkCol='" + link.column + "'";
            }
            if(!dontGenerateTooltip) {
                linker += " title='" + linkText + "'";
            }
            linker += ">" + linkText + "</div>";
        }
        return linker;
    },
    htmlEscape: function (htmlString) {
        if((typeof htmlString) !== "string") {
            if(htmlString === null || htmlString === undefined) {
                return "";
            }
            htmlString = "" + htmlString;
        }
        return htmlString.replace(/&/g, "&amp;").replace(/>/g, "&gt;").replace(/</g, "&lt;").replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    },
    hasSelectedText: function toolwindowHelpers$hasSelectedText() {
        var selectedText = window.getSelection().toString();
        return !!selectedText;
    },
    getSelectedText: function toolwindowHelpers$getSelectedText() {
        var selectedText = window.getSelection().toString();
        return selectedText;
    },
    copySelectedTextToClipboard: function toolwindowHelpers$copySelectedTextToClipboard() {
        var selectedText = window.getSelection().toString();
        if(selectedText) {
            var compactText = selectedText.replace(/[\r\n]+/g, "\r\n");
            clipboardData.setData("Text", compactText);
            return true;
        }
        return false;
    },
    isDarkThemeBackground: function (element) {
        if(element) {
            var backgroundColor;
            while((!backgroundColor || backgroundColor === "transparent") && element && element.length > 0) {
                backgroundColor = element.css("background-color");
                element = element.parent();
            }
            if(backgroundColor) {
                var rgbParts = backgroundColor.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
                if(rgbParts && rgbParts.length === 4) {
                    var brightness = ((rgbParts[1] * 299) + (rgbParts[2] * 587) + (rgbParts[3] * 114)) / 1000;
                    return (brightness < 127);
                }
            }
        }
        return false;
    },
    oldShowContextMenu: function (menuId, x, y, callback, menuParams, toolContextMenus) {
        var menu = toolContextMenus[menuId];
        for(var i = 0; i < menu.length; i++) {
            if(menu[i] !== "separator") {
                menu[i].enabled = true;
            }
        }
        var j = 0;
        for(var i = 0; i < menuParams.length && j < menu.length; i++ , j++) {
            while(menu[j] === "separator") {
                j++;
            }
            if(j >= menu.length) {
                break;
            }
            menu[j].enabled = menuParams[i];
        }
        toolwindowHelpers.showContextMenu(menuId, menu, x, y, callback);
    },
    lastDaytonaContextMenu: null,
    contextMenuIsUp: false,
    showContextMenu: function (menuName, itemsArray, x, y, callback) {
        toolwindowHelpers.takeDownDaytonaContextMenu();
        var shimCallback = function (menuId, menuItem) {
            toolwindowHelpers.takeDownDaytonaContextMenu();
            if(menuId && menuItem) {
                callback(menuId, menuItem.id);
            }
        };
        toolwindowHelpers.lastDaytonaContextMenu = toolwindowHelpers.daytonaShowContextMenu(menuName, itemsArray, x, y, shimCallback);
    },
    daytonaShowContextMenu: function toolwindowHelpers$daytonaShowContextMenu(menuName, itemsArray, x, y, callback) {
        var TYPE_SEPARATOR = Plugin.ContextMenu.MenuItemType.separator;
        var TYPE_COMMAND = Plugin.ContextMenu.MenuItemType.command;
        var daytonaContextMenuItems = [];
        var disabled_fn = function () {
            return true;
        };
        var enabled_fn = function () {
            return false;
        };
        for(var i = 0, length = itemsArray.length; i < length; i++) {
            var item = itemsArray[i];
            if(item === "separator" || item.id === "separator") {
                daytonaContextMenuItems.push({
                    type: TYPE_SEPARATOR
                });
            } else {
                daytonaContextMenuItems.push({
                    id: item.id,
                    type: TYPE_COMMAND,
                    label: item.text,
                    iconEnabled: item.iconSrc,
                    iconDisabled: item.iconSrc,
                    disabled: item.enabled || typeof item.enabled === 'undefined' ? enabled_fn : disabled_fn,
                    accessKey: item.accessKey
                });
            }
        }
        var oldFocus = document.querySelector(":focus");
        var daytonaContextMenu = Plugin.ContextMenu.create(daytonaContextMenuItems, menuName, null, undefined, callback);
        daytonaContextMenu.addEventListener("dismiss", function (e) {
            if(oldFocus && !toolwindowHelpers.isFocusGood() && toolwindowHelpers.nodeInDocument(oldFocus)) {
                oldFocus.focus();
            }
            toolwindowHelpers.contextMenuIsUp = false;
        });
        daytonaContextMenu.show(x, y);
        toolwindowHelpers.contextMenuIsUp = true;
        return daytonaContextMenu;
    },
    isContextMenuUp: function () {
        return toolwindowHelpers.contextMenuIsUp;
    },
    takeDownDaytonaContextMenu: function () {
        if(toolwindowHelpers.lastDaytonaContextMenu) {
            var lastContextMenu = toolwindowHelpers.lastDaytonaContextMenu;
            toolwindowHelpers.lastDaytonaContextMenu = null;
            lastContextMenu.dismiss();
            lastContextMenu.dispose();
        }
    },
    nodeInDocument: function toolwindowHelpers$nodeInDocument(node) {
        if(node) {
            while(node = node.parentNode) {
                if(node === document) {
                    return true;
                }
            }
        }
        return false;
    },
    isFocusGood: function toolwindowHelpers$isFocusGood() {
        var nowFocus = document.querySelector(":focus");
        return nowFocus && nowFocus.tagName !== "BODY";
    }
};
//@ sourceMappingURL=toolwindow.js.map

// Proxy.ts
var Proxy = (function () {
    function Proxy(hostBridge, diagnosticsBridge) {
        this._uid = 0;
        this._callbacks = {
        };
        this._pendingTimeout = null;
        this.remotePort = null;
        this.atBreakpoint = false;
        this.atBreakpointInWorker = false;
        this._hostBridge = hostBridge;
        this._diagnosticsBridge = diagnosticsBridge;
    }
    Proxy.prototype.callRemote = function (command, args, callback, preMessageCallback) {
        var _this = this;
        var uidString = this.getUid();
        if(callback) {
            this._callbacks[uidString] = {
                synced: true,
                callback: callback || null
            };
        }
        var callbackUids = [];
        var newArgs = [];
        if(args) {
            for(var i = 0; i < args.length; i++) {
                if(typeof (args[i]) === "function") {
                    var callbackuid = this.getUid();
                    callbackUids.push(callbackuid);
                    this._callbacks[callbackuid] = {
                        synced: false,
                        callback: args[i]
                    };
                    newArgs[i] = {
                        uid: callbackuid,
                        type: "callback"
                    };
                } else {
                    newArgs[i] = args[i];
                }
            }
        }
        var jsonObj = {
            uid: uidString,
            command: command,
            args: newArgs
        };
        var sendMessageToRemote = function (message, preMessageCallback) {
            if(_this.remotePort) {
                if(preMessageCallback) {
                    preMessageCallback(message, args[0]);
                }
                try  {
                    _this.remotePort.postMessage(message);
                } catch (e) {
                    return;
                }
            }
        };
        this._pendingMessages.push(jsonObj);
        if(!this._pendingTimeout) {
            this._pendingTimeout = setTimeout(function () {
                var message = JSON.stringify(_this._pendingMessages);
                _this._pendingMessages = [];
                _this._pendingTimeout = null;
                sendMessageToRemote(message, preMessageCallback);
            }, 0);
        }
        return callbackUids;
    };
    Proxy.prototype.clearCallBacks = function (uids) {
        var _this = this;
        if(uids) {
            uids.forEach(function (uid) {
                delete _this._callbacks[uid];
            });
        } else {
            this._callbacks = {
            };
        }
    };
    Proxy.prototype.fireCallbacks = function (data) {
        var msgs = JSON.parse(data);
        for(var i = 0; i < msgs.length; i++) {
            var obj = msgs[i];
            if(this._callbacks[obj.uid]) {
                this._callbacks[obj.uid].callback.apply(this, obj.args);
                if(this._callbacks[obj.uid] && this._callbacks[obj.uid].synced) {
                    delete this._callbacks[obj.uid];
                }
            } else if(obj.uid === "scriptError") {
                window.reportError(obj.args[0].message, obj.args[0].file, obj.args[0].line, obj.args[0].additionalInfo);
            }
        }
    };
    Proxy.prototype.initializeProxy = function (onMessageCallback, onAttachCallback, onDetachCallback, onBreakCallback, onRunCallback) {
        var _this = this;
        this._pendingMessages = [];
        this._onMessageCallback = onMessageCallback;
        this._onAttachCallback = onAttachCallback;
        this._onDetachCallback = onDetachCallback || function () {
            return false;
        };
        this._onBreakCallback = onBreakCallback || function () {
            return false;
        };
        this._onRunCallback = onRunCallback || function () {
            return false;
        };
        this._diagnosticsBridge.addEventListener("attach", function () {
            return _this.onAttach();
        });
        this._diagnosticsBridge.addEventListener("break", function () {
            return _this.onBreak();
        });
        this._diagnosticsBridge.addEventListener("connect", function (p) {
            return _this.onConnect(p);
        });
        this._diagnosticsBridge.addEventListener("detach", function () {
            return _this.onDetach();
        });
        this._diagnosticsBridge.addEventListener("run", function () {
            return _this.onRun();
        });
        this._diagnosticsBridge.isAttached().done(function (result) {
            if(result) {
                _this.onAttach();
            } else {
                _this.postWarning("DiagnosticsDisabled");
            }
        }, function () {
            return _this.postWarning("DiagnosticsDisabled");
        });
    };
    Proxy.prototype.executeBreakModeCommand = function (remoteFunction, id, input, callback, createInvoker) {
        var _this = this;
        var uidString = this.getUid();
        this._callbacks[uidString] = {
            synced: true,
            callback: callback || function () {
            }
        };
        var sendBreakCommand = function () {
            if(_this.atBreakpoint) {
                _this._hostBridge.executeBreakModeCommand(remoteFunction + ":" + id + ":" + uidString, input, _this.atBreakpointInWorker, createInvoker).done(function (result) {
                    if(!result) {
                        if(_this.remotePort) {
                            var jsonObj = {
                                uid: uidString,
                                command: remoteFunction,
                                args: [
                                    id, 
                                    input
                                ]
                            };
                            var message = JSON.stringify([
                                jsonObj
                            ]);
                            try  {
                                _this.remotePort.postMessage(message);
                            } catch (e) {
                                return;
                            }
                        }
                    }
                });
            }
        };
        setTimeout(sendBreakCommand, 0);
    };
    Proxy.prototype.onAttach = function () {
        var _this = this;
        this.hideWarningSection();
        this._hostBridge.getIsAtBreakpoint().done(function (data) {
            _this.atBreakpoint = data;
            _this._onAttachCallback();
        });
        this._hostBridge.getIsAtBreakpointInWorker().done(function (data) {
            _this.atBreakpointInWorker = data;
        });
    };
    Proxy.prototype.onDetach = function () {
        if(this.remotePort) {
            this.remotePort.removeEventListener("message", this._onMessageCallback);
            this.remotePort = null;
        }
        this.atBreakpoint = false;
        this.atBreakpointInWorker = false;
        this._callbacks = {
        };
        this._pendingMessages = [];
        this._pendingTimeout = null;
        this._onDetachCallback();
        this.postWarning("DiagnosticsDisabled");
    };
    Proxy.prototype.onBreak = function () {
        var _this = this;
        if(this.remotePort) {
            this.atBreakpoint = true;
            this._hostBridge.getIsAtBreakpointInWorker().done(function (data) {
                _this.atBreakpointInWorker = data;
            });
        }
        if(this._onBreakCallback) {
            this._onBreakCallback();
        }
    };
    Proxy.prototype.onRun = function () {
        if(this.remotePort) {
            this.atBreakpoint = false;
            this.atBreakpointInWorker = false;
        }
        if(this._onRunCallback) {
            this._onRunCallback();
        }
    };
    Proxy.prototype.onConnect = function (port) {
        var _this = this;
        this.remotePort = new Common.Port(this._diagnosticsBridge.createPort(port));
        this.remotePort.addEventListener("message", this._onMessageCallback);
        this._hostBridge.getIsAtBreakpoint().done(function (data) {
            _this.atBreakpoint = data;
        });
        this._hostBridge.getIsAtBreakpointInWorker().done(function (data) {
            _this.atBreakpointInWorker = data;
        });
    };
    Proxy.prototype.getUid = function () {
        return "uid" + (this._uid++).toString(36);
    };
    Proxy.prototype.hideWarningSection = function () {
        $m("#warningSection").hide();
    };
    Proxy.prototype.postWarning = function (msg) {
        $m("#warningMessageText").text(toolwindowHelpers.loadString(msg));
        $m("#warningSection").show();
    };
    return Proxy;
})();
//@ sourceMappingURL=Proxy.js.map

// port.ts
var Common;
(function (Common) {
    "use strict";
    var Port = (function () {
        function Port(port) {
            if(!port) {
                throw new Error();
            }
            this._port = port;
            this._events = {
                message: []
            };
            this._port.addEventListener("message", this.onMessage.bind(this));
            this._packetCount = 0;
            this._data = "";
        }
        Port.MAX_MESSAGE_LENGTH = 1024 * 32;
        Object.defineProperty(Port.prototype, "name", {
            get: function () {
                return this._port.name;
            },
            enumerable: true,
            configurable: true
        });
        Port.prototype.postMessage = function (data) {
            var length = data.length;
            var count = Math.max(1, Math.ceil(length / Port.MAX_MESSAGE_LENGTH));
            for(var i = 0; i < count; i++) {
                var start = i * Port.MAX_MESSAGE_LENGTH;
                var end = start + Math.min(Port.MAX_MESSAGE_LENGTH, length - start);
                var part = data.slice(start, end);
                var msg = {
                    n: count,
                    data: part
                };
                this._port.postMessage(JSON.stringify(msg));
            }
        };
        Port.prototype.addEventListener = function (type, listener) {
            if(this._events[type]) {
                this._events[type].push(listener);
            } else {
                throw new Error();
            }
        };
        Port.prototype.removeEventListener = function (type, listener) {
            var listeners = this._events[type];
            if(listeners) {
                var i = listeners.indexOf(listener);
                listeners.splice(i, 1);
            } else {
                throw new Error();
            }
        };
        Port.prototype.onMessage = function (msg) {
            if(this._events.message) {
                var packet = JSON.parse(msg.data);
                if(packet.n >= 1) {
                    this._data += packet.data;
                    this._packetCount++;
                    if(this._packetCount === packet.n) {
                        var data = this._data;
                        this._packetCount = 0;
                        this._data = "";
                        for(var i = 0, len = this._events.message.length; i < len; i++) {
                            this._events.message[i]({
                                data: data
                            });
                        }
                    }
                }
            }
        };
        return Port;
    })();
    Common.Port = Port;    
})(Common || (Common = {}));
//@ sourceMappingURL=port.js.map

// rpc.ts
var F12;
(function (F12) {
    (function (Tools) {
        (function (RPC) {
            var JsonRPCEndpoint = (function () {
                function JsonRPCEndpoint(identifier, jsonRpcMethodReceive, jsonRpcNotificationReceive, postMessage, onMessageCapture) {
                    var _this = this;
                    this._ourIdentifier = identifier;
                    this._nextId = 0;
                    this._promiseTable = {
                    };
                    this._jsonRpcMethodReceive = jsonRpcMethodReceive;
                    this._jsonRpcNotificationReceive = jsonRpcNotificationReceive;
                    this._postMessage = postMessage;
                    if(!Date.now) {
                        Date.now = function now() {
                            return +(new Date());
                        };
                    }
                    this._startTime = Date.now();
                    onMessageCapture(function (data) {
                        _this.onMessage(data);
                    });
                }
                JsonRPCEndpoint.prototype.jsonRpcMethodCall = function (method, params, completed, error, identification) {
                    var id = this._ourIdentifier + "|" + this._nextId;
                    this._nextId++;
                    this._promiseTable[id] = {
                        completed: completed,
                        error: error
                    };
                    var message = JSON.stringify({
                        id: id,
                        method: method,
                        params: params
                    });
                    this.logTraffic(message);
                    return this._postMessage(message, identification);
                };
                JsonRPCEndpoint.prototype.jsonRpcNotification = function (method, params, identification) {
                    var id = this._ourIdentifier + "|" + "NULL";
                    var message = JSON.stringify({
                        id: id,
                        method: method,
                        params: params
                    });
                    this.logTraffic(message);
                    this._postMessage(message, identification);
                };
                JsonRPCEndpoint.prototype.logTraffic = function (data) {
                    if(isDebugBuild) {
                        var paddedTimestamp = ("  " + (Date.now() - this._startTime) / 1000).slice(-9);
                        __rpcLog.push(paddedTimestamp + " | " + data);
                        if(__rpcLog.length > 100) {
                            __rpcLog.shift();
                        }
                    }
                };
                JsonRPCEndpoint.prototype.onMessage = function (data) {
                    var _this = this;
                    this.logTraffic(data.data);
                    var result = JSON.parse(data.data);
                    var idSplit = (result.id).split("|");
                    Tools.Utility.Assert.AreEqual(idSplit.length, 2);
                    if(idSplit[1] === "NULL") {
                        Tools.Utility.Assert.AreNotEqual(idSplit[0], this._ourIdentifier, "Can't notify ourselves");
                        this._jsonRpcNotificationReceive(result.method, result.params);
                    } else if(idSplit[0] === this._ourIdentifier) {
                        Tools.Utility.Assert.HasValue(this._promiseTable[result.id]);
                        if(result.error) {
                            Tools.Utility.Assert.IsUndefined(result.data, "Can't have both data and error");
                            this._promiseTable[result.id].error(result.error);
                        } else {
                            this._promiseTable[result.id].completed(result.data);
                        }
                        delete this._promiseTable[result.id];
                    } else {
                        this._jsonRpcMethodReceive(result.method, result.params, function (data, error) {
                            var message;
                            if(data !== null && data !== undefined) {
                                Tools.Utility.Assert.IsUndefined(error, "Can't have both data and error");
                                message = JSON.stringify({
                                    id: result.id,
                                    data: data
                                });
                            } else {
                                Tools.Utility.Assert.HasValue(error, "RPC call returned no value, but no error object either");
                                message = JSON.stringify({
                                    id: result.id,
                                    error: error
                                });
                            }
                            _this._postMessage(message);
                        });
                    }
                };
                return JsonRPCEndpoint;
            })();
            RPC.JsonRPCEndpoint = JsonRPCEndpoint;            
        })(Tools.RPC || (Tools.RPC = {}));
        var RPC = Tools.RPC;
    })(F12.Tools || (F12.Tools = {}));
    var Tools = F12.Tools;
})(F12 || (F12 = {}));
if(isDebugBuild) {
    var __rpcLog = [];
}
//@ sourceMappingURL=rpc.js.map


// SIG // Begin signature block
// SIG // MIIaqQYJKoZIhvcNAQcCoIIamjCCGpYCAQExCzAJBgUr
// SIG // DgMCGgUAMGcGCisGAQQBgjcCAQSgWTBXMDIGCisGAQQB
// SIG // gjcCAR4wJAIBAQQQEODJBs441BGiowAQS9NQkAIBAAIB
// SIG // AAIBAAIBAAIBADAhMAkGBSsOAwIaBQAEFDwKbQg7mI8L
// SIG // ZWvu7lL2r7R2HcfzoIIVgjCCBMMwggOroAMCAQICEzMA
// SIG // AAArOTJIwbLJSPMAAAAAACswDQYJKoZIhvcNAQEFBQAw
// SIG // dzELMAkGA1UEBhMCVVMxEzARBgNVBAgTCldhc2hpbmd0
// SIG // b24xEDAOBgNVBAcTB1JlZG1vbmQxHjAcBgNVBAoTFU1p
// SIG // Y3Jvc29mdCBDb3Jwb3JhdGlvbjEhMB8GA1UEAxMYTWlj
// SIG // cm9zb2Z0IFRpbWUtU3RhbXAgUENBMB4XDTEyMDkwNDIx
// SIG // MTIzNFoXDTEzMTIwNDIxMTIzNFowgbMxCzAJBgNVBAYT
// SIG // AlVTMRMwEQYDVQQIEwpXYXNoaW5ndG9uMRAwDgYDVQQH
// SIG // EwdSZWRtb25kMR4wHAYDVQQKExVNaWNyb3NvZnQgQ29y
// SIG // cG9yYXRpb24xDTALBgNVBAsTBE1PUFIxJzAlBgNVBAsT
// SIG // Hm5DaXBoZXIgRFNFIEVTTjpDMEY0LTMwODYtREVGODEl
// SIG // MCMGA1UEAxMcTWljcm9zb2Z0IFRpbWUtU3RhbXAgU2Vy
// SIG // dmljZTCCASIwDQYJKoZIhvcNAQEBBQADggEPADCCAQoC
// SIG // ggEBAKa2MA4DZa5QWoZrhZ9IoR7JwO5eSQeF4HCWfL65
// SIG // X2JfBibTizm7GCKlLpKt2EuIOhqvm4OuyF45jMIyexZ4
// SIG // 7Tc4OvFi+2iCAmjs67tAirH+oSw2YmBwOWBiDvvGGDhv
// SIG // sJLWQA2Apg14izZrhoomFxj/sOtNurspE+ZcSI5wRjYm
// SIG // /jQ1qzTh99rYXOqZfTG3TR9X63zWlQ1mDB4OMhc+LNWA
// SIG // oc7r95iRAtzBX/04gPg5f11kyjdcO1FbXYVfzh4c+zS+
// SIG // X+UoVXBUnLjsfABVRlsomChWTOHxugkZloFIKjDI9zMg
// SIG // bOdpw7PUw07PMB431JhS1KkjRbKuXEFJT7RiaJMCAwEA
// SIG // AaOCAQkwggEFMB0GA1UdDgQWBBSlGDNTP5VgoUMW747G
// SIG // r9Irup5Y0DAfBgNVHSMEGDAWgBQjNPjZUkZwCu1A+3b7
// SIG // syuwwzWzDzBUBgNVHR8ETTBLMEmgR6BFhkNodHRwOi8v
// SIG // Y3JsLm1pY3Jvc29mdC5jb20vcGtpL2NybC9wcm9kdWN0
// SIG // cy9NaWNyb3NvZnRUaW1lU3RhbXBQQ0EuY3JsMFgGCCsG
// SIG // AQUFBwEBBEwwSjBIBggrBgEFBQcwAoY8aHR0cDovL3d3
// SIG // dy5taWNyb3NvZnQuY29tL3BraS9jZXJ0cy9NaWNyb3Nv
// SIG // ZnRUaW1lU3RhbXBQQ0EuY3J0MBMGA1UdJQQMMAoGCCsG
// SIG // AQUFBwMIMA0GCSqGSIb3DQEBBQUAA4IBAQB+zLB75S++
// SIG // 51a1z3PbqlLRFjnGtM361/4eZbXnSPObRogFZmomhl7+
// SIG // h1jcxmOOOID0CEZ8K3OxDr9BqsvHqpSkN/BkOeHF1fnO
// SIG // B86r5CXwaa7URuL+ZjI815fFMiH67holoF4MQiwRMzqC
// SIG // g/3tHbO+zpGkkSVxuatysJ6v5M8AYolwqbhKUIzuLyJk
// SIG // pajmTWuVLBx57KejMdqQYJCkbv6TAg0/LCQNxmomgVGD
// SIG // ShC7dWNEqmkIxgPr4s8L7VY67O9ypwoM9ADTIrivInKz
// SIG // 58ScCyiggMrj4dc5ZjDnRhcY5/qC+lkLeryoDf4c/wOL
// SIG // Y7JNEgIjTy2zhYQ74qFH6M8VMIIE7DCCA9SgAwIBAgIT
// SIG // MwAAALARrwqL0Duf3QABAAAAsDANBgkqhkiG9w0BAQUF
// SIG // ADB5MQswCQYDVQQGEwJVUzETMBEGA1UECBMKV2FzaGlu
// SIG // Z3RvbjEQMA4GA1UEBxMHUmVkbW9uZDEeMBwGA1UEChMV
// SIG // TWljcm9zb2Z0IENvcnBvcmF0aW9uMSMwIQYDVQQDExpN
// SIG // aWNyb3NvZnQgQ29kZSBTaWduaW5nIFBDQTAeFw0xMzAx
// SIG // MjQyMjMzMzlaFw0xNDA0MjQyMjMzMzlaMIGDMQswCQYD
// SIG // VQQGEwJVUzETMBEGA1UECBMKV2FzaGluZ3RvbjEQMA4G
// SIG // A1UEBxMHUmVkbW9uZDEeMBwGA1UEChMVTWljcm9zb2Z0
// SIG // IENvcnBvcmF0aW9uMQ0wCwYDVQQLEwRNT1BSMR4wHAYD
// SIG // VQQDExVNaWNyb3NvZnQgQ29ycG9yYXRpb24wggEiMA0G
// SIG // CSqGSIb3DQEBAQUAA4IBDwAwggEKAoIBAQDor1yiIA34
// SIG // KHy8BXt/re7rdqwoUz8620B9s44z5lc/pVEVNFSlz7SL
// SIG // qT+oN+EtUO01Fk7vTXrbE3aIsCzwWVyp6+HXKXXkG4Un
// SIG // m/P4LZ5BNisLQPu+O7q5XHWTFlJLyjPFN7Dz636o9UEV
// SIG // XAhlHSE38Cy6IgsQsRCddyKFhHxPuRuQsPWj/ov0DJpO
// SIG // oPXJCiHiquMBNkf9L4JqgQP1qTXclFed+0vUDoLbOI8S
// SIG // /uPWenSIZOFixCUuKq6dGB8OHrbCryS0DlC83hyTXEmm
// SIG // ebW22875cHsoAYS4KinPv6kFBeHgD3FN/a1cI4Mp68fF
// SIG // SsjoJ4TTfsZDC5UABbFPZXHFAgMBAAGjggFgMIIBXDAT
// SIG // BgNVHSUEDDAKBggrBgEFBQcDAzAdBgNVHQ4EFgQUWXGm
// SIG // WjNN2pgHgP+EHr6H+XIyQfIwUQYDVR0RBEowSKRGMEQx
// SIG // DTALBgNVBAsTBE1PUFIxMzAxBgNVBAUTKjMxNTk1KzRm
// SIG // YWYwYjcxLWFkMzctNGFhMy1hNjcxLTc2YmMwNTIzNDRh
// SIG // ZDAfBgNVHSMEGDAWgBTLEejK0rQWWAHJNy4zFha5TJoK
// SIG // HzBWBgNVHR8ETzBNMEugSaBHhkVodHRwOi8vY3JsLm1p
// SIG // Y3Jvc29mdC5jb20vcGtpL2NybC9wcm9kdWN0cy9NaWND
// SIG // b2RTaWdQQ0FfMDgtMzEtMjAxMC5jcmwwWgYIKwYBBQUH
// SIG // AQEETjBMMEoGCCsGAQUFBzAChj5odHRwOi8vd3d3Lm1p
// SIG // Y3Jvc29mdC5jb20vcGtpL2NlcnRzL01pY0NvZFNpZ1BD
// SIG // QV8wOC0zMS0yMDEwLmNydDANBgkqhkiG9w0BAQUFAAOC
// SIG // AQEAMdduKhJXM4HVncbr+TrURE0Inu5e32pbt3nPApy8
// SIG // dmiekKGcC8N/oozxTbqVOfsN4OGb9F0kDxuNiBU6fNut
// SIG // zrPJbLo5LEV9JBFUJjANDf9H6gMH5eRmXSx7nR2pEPoc
// SIG // sHTyT2lrnqkkhNrtlqDfc6TvahqsS2Ke8XzAFH9IzU2y
// SIG // RPnwPJNtQtjofOYXoJtoaAko+QKX7xEDumdSrcHps3Om
// SIG // 0mPNSuI+5PNO/f+h4LsCEztdIN5VP6OukEAxOHUoXgSp
// SIG // Rm3m9Xp5QL0fzehF1a7iXT71dcfmZmNgzNWahIeNJDD3
// SIG // 7zTQYx2xQmdKDku/Og7vtpU6pzjkJZIIpohmgjCCBbww
// SIG // ggOkoAMCAQICCmEzJhoAAAAAADEwDQYJKoZIhvcNAQEF
// SIG // BQAwXzETMBEGCgmSJomT8ixkARkWA2NvbTEZMBcGCgmS
// SIG // JomT8ixkARkWCW1pY3Jvc29mdDEtMCsGA1UEAxMkTWlj
// SIG // cm9zb2Z0IFJvb3QgQ2VydGlmaWNhdGUgQXV0aG9yaXR5
// SIG // MB4XDTEwMDgzMTIyMTkzMloXDTIwMDgzMTIyMjkzMlow
// SIG // eTELMAkGA1UEBhMCVVMxEzARBgNVBAgTCldhc2hpbmd0
// SIG // b24xEDAOBgNVBAcTB1JlZG1vbmQxHjAcBgNVBAoTFU1p
// SIG // Y3Jvc29mdCBDb3Jwb3JhdGlvbjEjMCEGA1UEAxMaTWlj
// SIG // cm9zb2Z0IENvZGUgU2lnbmluZyBQQ0EwggEiMA0GCSqG
// SIG // SIb3DQEBAQUAA4IBDwAwggEKAoIBAQCycllcGTBkvx2a
// SIG // YCAgQpl2U2w+G9ZvzMvx6mv+lxYQ4N86dIMaty+gMuz/
// SIG // 3sJCTiPVcgDbNVcKicquIEn08GisTUuNpb15S3GbRwfa
// SIG // /SXfnXWIz6pzRH/XgdvzvfI2pMlcRdyvrT3gKGiXGqel
// SIG // cnNW8ReU5P01lHKg1nZfHndFg4U4FtBzWwW6Z1KNpbJp
// SIG // L9oZC/6SdCnidi9U3RQwWfjSjWL9y8lfRjFQuScT5EAw
// SIG // z3IpECgixzdOPaAyPZDNoTgGhVxOVoIoKgUyt0vXT2Pn
// SIG // 0i1i8UU956wIAPZGoZ7RW4wmU+h6qkryRs83PDietHdc
// SIG // pReejcsRj1Y8wawJXwPTAgMBAAGjggFeMIIBWjAPBgNV
// SIG // HRMBAf8EBTADAQH/MB0GA1UdDgQWBBTLEejK0rQWWAHJ
// SIG // Ny4zFha5TJoKHzALBgNVHQ8EBAMCAYYwEgYJKwYBBAGC
// SIG // NxUBBAUCAwEAATAjBgkrBgEEAYI3FQIEFgQU/dExTtMm
// SIG // ipXhmGA7qDFvpjy82C0wGQYJKwYBBAGCNxQCBAweCgBT
// SIG // AHUAYgBDAEEwHwYDVR0jBBgwFoAUDqyCYEBWJ5flJRP8
// SIG // KuEKU5VZ5KQwUAYDVR0fBEkwRzBFoEOgQYY/aHR0cDov
// SIG // L2NybC5taWNyb3NvZnQuY29tL3BraS9jcmwvcHJvZHVj
// SIG // dHMvbWljcm9zb2Z0cm9vdGNlcnQuY3JsMFQGCCsGAQUF
// SIG // BwEBBEgwRjBEBggrBgEFBQcwAoY4aHR0cDovL3d3dy5t
// SIG // aWNyb3NvZnQuY29tL3BraS9jZXJ0cy9NaWNyb3NvZnRS
// SIG // b290Q2VydC5jcnQwDQYJKoZIhvcNAQEFBQADggIBAFk5
// SIG // Pn8mRq/rb0CxMrVq6w4vbqhJ9+tfde1MOy3XQ60L/svp
// SIG // LTGjI8x8UJiAIV2sPS9MuqKoVpzjcLu4tPh5tUly9z7q
// SIG // QX/K4QwXaculnCAt+gtQxFbNLeNK0rxw56gNogOlVuC4
// SIG // iktX8pVCnPHz7+7jhh80PLhWmvBTI4UqpIIck+KUBx3y
// SIG // 4k74jKHK6BOlkU7IG9KPcpUqcW2bGvgc8FPWZ8wi/1wd
// SIG // zaKMvSeyeWNWRKJRzfnpo1hW3ZsCRUQvX/TartSCMm78
// SIG // pJUT5Otp56miLL7IKxAOZY6Z2/Wi+hImCWU4lPF6H0q7
// SIG // 0eFW6NB4lhhcyTUWX92THUmOLb6tNEQc7hAVGgBd3TVb
// SIG // Ic6YxwnuhQ6MT20OE049fClInHLR82zKwexwo1eSV32U
// SIG // jaAbSANa98+jZwp0pTbtLS8XyOZyNxL0b7E8Z4L5UrKN
// SIG // MxZlHg6K3RDeZPRvzkbU0xfpecQEtNP7LN8fip6sCvsT
// SIG // J0Ct5PnhqX9GuwdgR2VgQE6wQuxO7bN2edgKNAltHIAx
// SIG // H+IOVN3lofvlRxCtZJj/UBYufL8FIXrilUEnacOTj5XJ
// SIG // jdibIa4NXJzwoq6GaIMMai27dmsAHZat8hZ79haDJLmI
// SIG // z2qoRzEvmtzjcT3XAH5iR9HOiMm4GPoOco3Boz2vAkBq
// SIG // /2mbluIQqBC0N1AI1sM9MIIGBzCCA++gAwIBAgIKYRZo
// SIG // NAAAAAAAHDANBgkqhkiG9w0BAQUFADBfMRMwEQYKCZIm
// SIG // iZPyLGQBGRYDY29tMRkwFwYKCZImiZPyLGQBGRYJbWlj
// SIG // cm9zb2Z0MS0wKwYDVQQDEyRNaWNyb3NvZnQgUm9vdCBD
// SIG // ZXJ0aWZpY2F0ZSBBdXRob3JpdHkwHhcNMDcwNDAzMTI1
// SIG // MzA5WhcNMjEwNDAzMTMwMzA5WjB3MQswCQYDVQQGEwJV
// SIG // UzETMBEGA1UECBMKV2FzaGluZ3RvbjEQMA4GA1UEBxMH
// SIG // UmVkbW9uZDEeMBwGA1UEChMVTWljcm9zb2Z0IENvcnBv
// SIG // cmF0aW9uMSEwHwYDVQQDExhNaWNyb3NvZnQgVGltZS1T
// SIG // dGFtcCBQQ0EwggEiMA0GCSqGSIb3DQEBAQUAA4IBDwAw
// SIG // ggEKAoIBAQCfoWyx39tIkip8ay4Z4b3i48WZUSNQrc7d
// SIG // GE4kD+7Rp9FMrXQwIBHrB9VUlRVJlBtCkq6YXDAm2gBr
// SIG // 6Hu97IkHD/cOBJjwicwfyzMkh53y9GccLPx754gd6udO
// SIG // o6HBI1PKjfpFzwnQXq/QsEIEovmmbJNn1yjcRlOwhtDl
// SIG // KEYuJ6yGT1VSDOQDLPtqkJAwbofzWTCd+n7Wl7PoIZd+
// SIG // +NIT8wi3U21StEWQn0gASkdmEScpZqiX5NMGgUqi+YSn
// SIG // EUcUCYKfhO1VeP4Bmh1QCIUAEDBG7bfeI0a7xC1Un68e
// SIG // eEExd8yb3zuDk6FhArUdDbH895uyAc4iS1T/+QXDwiAL
// SIG // AgMBAAGjggGrMIIBpzAPBgNVHRMBAf8EBTADAQH/MB0G
// SIG // A1UdDgQWBBQjNPjZUkZwCu1A+3b7syuwwzWzDzALBgNV
// SIG // HQ8EBAMCAYYwEAYJKwYBBAGCNxUBBAMCAQAwgZgGA1Ud
// SIG // IwSBkDCBjYAUDqyCYEBWJ5flJRP8KuEKU5VZ5KShY6Rh
// SIG // MF8xEzARBgoJkiaJk/IsZAEZFgNjb20xGTAXBgoJkiaJ
// SIG // k/IsZAEZFgltaWNyb3NvZnQxLTArBgNVBAMTJE1pY3Jv
// SIG // c29mdCBSb290IENlcnRpZmljYXRlIEF1dGhvcml0eYIQ
// SIG // ea0WoUqgpa1Mc1j0BxMuZTBQBgNVHR8ESTBHMEWgQ6BB
// SIG // hj9odHRwOi8vY3JsLm1pY3Jvc29mdC5jb20vcGtpL2Ny
// SIG // bC9wcm9kdWN0cy9taWNyb3NvZnRyb290Y2VydC5jcmww
// SIG // VAYIKwYBBQUHAQEESDBGMEQGCCsGAQUFBzAChjhodHRw
// SIG // Oi8vd3d3Lm1pY3Jvc29mdC5jb20vcGtpL2NlcnRzL01p
// SIG // Y3Jvc29mdFJvb3RDZXJ0LmNydDATBgNVHSUEDDAKBggr
// SIG // BgEFBQcDCDANBgkqhkiG9w0BAQUFAAOCAgEAEJeKw1wD
// SIG // RDbd6bStd9vOeVFNAbEudHFbbQwTq86+e4+4LtQSooxt
// SIG // YrhXAstOIBNQmd16QOJXu69YmhzhHQGGrLt48ovQ7DsB
// SIG // 7uK+jwoFyI1I4vBTFd1Pq5Lk541q1YDB5pTyBi+FA+mR
// SIG // KiQicPv2/OR4mS4N9wficLwYTp2OawpylbihOZxnLcVR
// SIG // DupiXD8WmIsgP+IHGjL5zDFKdjE9K3ILyOpwPf+FChPf
// SIG // wgphjvDXuBfrTot/xTUrXqO/67x9C0J71FNyIe4wyrt4
// SIG // ZVxbARcKFA7S2hSY9Ty5ZlizLS/n+YWGzFFW6J1wlGys
// SIG // OUzU9nm/qhh6YinvopspNAZ3GmLJPR5tH4LwC8csu89D
// SIG // s+X57H2146SodDW4TsVxIxImdgs8UoxxWkZDFLyzs7BN
// SIG // Z8ifQv+AeSGAnhUwZuhCEl4ayJ4iIdBD6Svpu/RIzCzU
// SIG // 2DKATCYqSCRfWupW76bemZ3KOm+9gSd0BhHudiG/m4LB
// SIG // J1S2sWo9iaF2YbRuoROmv6pH8BJv/YoybLL+31HIjCPJ
// SIG // Zr2dHYcSZAI9La9Zj7jkIeW1sMpjtHhUBdRBLlCslLCl
// SIG // eKuzoJZ1GtmShxN1Ii8yqAhuoFuMJb+g74TKIdbrHk/J
// SIG // mu5J4PcBZW+JC33Iacjmbuqnl84xKf8OxVtc2E0bodj6
// SIG // L54/LlUWa8kTo/0xggSTMIIEjwIBATCBkDB5MQswCQYD
// SIG // VQQGEwJVUzETMBEGA1UECBMKV2FzaGluZ3RvbjEQMA4G
// SIG // A1UEBxMHUmVkbW9uZDEeMBwGA1UEChMVTWljcm9zb2Z0
// SIG // IENvcnBvcmF0aW9uMSMwIQYDVQQDExpNaWNyb3NvZnQg
// SIG // Q29kZSBTaWduaW5nIFBDQQITMwAAALARrwqL0Duf3QAB
// SIG // AAAAsDAJBgUrDgMCGgUAoIGsMBkGCSqGSIb3DQEJAzEM
// SIG // BgorBgEEAYI3AgEEMBwGCisGAQQBgjcCAQsxDjAMBgor
// SIG // BgEEAYI3AgEVMCMGCSqGSIb3DQEJBDEWBBRaLu+TTd68
// SIG // +9H4DmTyEwsvsrFa/TBMBgorBgEEAYI3AgEMMT4wPKAi
// SIG // gCAAQwBvAG0AbQBvAG4ATQBpAG4AaQBtAGEAbAAuAGoA
// SIG // c6EWgBRodHRwOi8vbWljcm9zb2Z0LmNvbTANBgkqhkiG
// SIG // 9w0BAQEFAASCAQARsHTaM9z5cxFQZ4oYLYcdEOIOCEjS
// SIG // vQqtvxLYZJ+v+tJBzwK8iVEYjxpmHg7hyl96LrlswdNw
// SIG // LMqKCCbAhb69KE0IFSvVpN2z6fKBBxlUcSLUPZi3zep6
// SIG // oRgrHg6MO+zaKFv4NWScygkPjz8CWdq3zkQseIptiWNy
// SIG // PzvuRPsRGEgVffyd3A4qv99PjiSYMzvPnvewQEZ47h5K
// SIG // a6teHsvI4Lij3m99G2nieHt5A2VOWt4AgQF6+Di4MVv2
// SIG // weJ2qEq20Akffmn5VSAmqWXAgPRZA8OL6kvm8JHUqBlz
// SIG // hyfSCQgzZpmW8t+6+xECco13R661UYyefITeVcdND8ZT
// SIG // kPbaoYICKDCCAiQGCSqGSIb3DQEJBjGCAhUwggIRAgEB
// SIG // MIGOMHcxCzAJBgNVBAYTAlVTMRMwEQYDVQQIEwpXYXNo
// SIG // aW5ndG9uMRAwDgYDVQQHEwdSZWRtb25kMR4wHAYDVQQK
// SIG // ExVNaWNyb3NvZnQgQ29ycG9yYXRpb24xITAfBgNVBAMT
// SIG // GE1pY3Jvc29mdCBUaW1lLVN0YW1wIFBDQQITMwAAACs5
// SIG // MkjBsslI8wAAAAAAKzAJBgUrDgMCGgUAoF0wGAYJKoZI
// SIG // hvcNAQkDMQsGCSqGSIb3DQEHATAcBgkqhkiG9w0BCQUx
// SIG // DxcNMTMxMDA1MDg1MTMwWjAjBgkqhkiG9w0BCQQxFgQU
// SIG // Jh7d4YILt6Y7cWxxxQ8XyBzIM/QwDQYJKoZIhvcNAQEF
// SIG // BQAEggEAHd5Ihqhy7CmaDTUPMTZsIeotPVPKs2/5oHn9
// SIG // 7+qe47Xo25BiobAb9fOfLlQqFyDXQakZ0loCB3YlHr6Q
// SIG // t6TmDXJ65hCoa2dOOwqoLqJInMcBoksAmFSntEQqLz/c
// SIG // cIdzCEmFM0hugxZLY9RzkmXx950u/oLpEEor9iOhEJB2
// SIG // 0dTZzkM490cGhgo+pviuBbyyqaFJC44GQJBg654HDpGs
// SIG // OYASOGOJaeITzQXDHfEF0t2MNslSFFNHM3fM0hcbOCT/
// SIG // z3vDK3Sz/2dVmivcC+RWy1xtC6Gn21zWbsSNezGakoq1
// SIG // SXgR8IJQaPSSUaVqxCvi+2uP2644NBrbydDFi5/MMg==
// SIG // End signature block
