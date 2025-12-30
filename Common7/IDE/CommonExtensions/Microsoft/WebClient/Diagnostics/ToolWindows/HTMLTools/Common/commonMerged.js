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

// errorHandling.ts
var Common;
(function (Common) {
    "use strict";
    var ErrorHandling = (function () {
        function ErrorHandling() { }
        ErrorHandling.stackRegex = new RegExp(".* at ([^(]+) \(.*/23/([^:]+):([0-9]+):([0-9]+)\)", "gim");
        ErrorHandling.ReportErrorGivenStack = function ReportErrorGivenStack(error) {
            var message = error.message;
            var stack = (error).stack;
            var firstCloseParen = stack.indexOf(")");
            if(firstCloseParen > 0) {
                stack = stack.substr(0, firstCloseParen + 1);
            }
            var result = ErrorHandling.stackRegex.exec(stack);
            if(result) {
                var file = result[3];
                var line = parseInt(result[4], 10);
                var column = parseInt(result[5], 10);
                window.reportError(message, file, line, (error).stack, column);
            }
        };
        return ErrorHandling;
    })();
    Common.ErrorHandling = ErrorHandling;    
})(Common || (Common = {}));
window.reportError = function (message, file, line, additionalInfo, column) {
    message = message || "";
    file = file || "";
    line = line || 0;
    additionalInfo = additionalInfo || "";
    column = column || 0;
    if(isDebugBuild) {
        var externalObj;
        if(window.parent.getExternalObj) {
            externalObj = window.parent.getExternalObj();
        } else if(window.external) {
            externalObj = window.external;
        }
        if(externalObj) {
            var component = (window.errorComponent ? window.errorComponent : "Common");
            console.error(([
                component, 
                message, 
                file, 
                line, 
                column
            ]).join("\r\n"));
            if(window.errorDisplayHandler) {
                window.errorDisplayHandler(message, file, line, additionalInfo, column);
            }
        }
    }
    if(Plugin && Plugin.Diagnostics && Plugin.Diagnostics.reportError) {
        Plugin.Diagnostics.reportError(message, file, line, additionalInfo, column);
    }
};
window.onerror = function (message, file, line) {
    var column = 0;
    if(arguments && arguments[3] && typeof arguments[3] === 'number') {
        column = arguments[3];
    }
    window.reportError(message, file, line, "", column);
    return true;
};
//@ sourceMappingURL=errorHandling.js.map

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

// ButtonHelpers.ts
var Common;
(function (Common) {
    "use strict";
    var ButtonHelpers = (function () {
        function ButtonHelpers() { }
        ButtonHelpers.changeButtonStatus = function changeButtonStatus(buttonDiv, enabled, pressed) {
            var wasEnabled = ButtonHelpers.isEnabled(buttonDiv);
            if(enabled && !wasEnabled) {
                buttonDiv.classList.remove("toolbarButtonStateDisabled");
                buttonDiv.setAttribute("aria-disabled", "false");
            } else if(!enabled && wasEnabled) {
                buttonDiv.classList.add("toolbarButtonStateDisabled");
                buttonDiv.setAttribute("aria-disabled", "true");
            }
            if(typeof pressed === "boolean") {
                ButtonHelpers._isChangingAriaPressed = true;
                buttonDiv.setAttribute("aria-pressed", pressed ? "true" : "false");
                ButtonHelpers._isChangingAriaPressed = false;
            }
        };
        ButtonHelpers.isEnabled = function isEnabled(buttonDiv) {
            return !buttonDiv.classList.contains("toolbarButtonStateDisabled");
        };
        ButtonHelpers.isValidEvent = function isValidEvent(event) {
            return (event.type === "click" || event.keyCode === Common.KeyCodes.ENTER || event.keyCode === Common.KeyCodes.SPACE) && ButtonHelpers.isEnabled(event.currentTarget);
        };
        ButtonHelpers.setupButton = function setupButton(buttonDiv, tooltipResourceName, clickHandler, isEnabled) {
            if (typeof isEnabled === "undefined") { isEnabled = true; }
            if(typeof tooltipResourceName === "string") {
                var tooltip = Plugin.Resources.getString(tooltipResourceName);
                buttonDiv.setAttribute("data-plugin-vs-tooltip", tooltip);
                buttonDiv.setAttribute("aria-label", tooltip);
                buttonDiv.setAttribute("role", "button");
            }
            if(clickHandler) {
                buttonDiv.addEventListener("click", function (event) {
                    return ButtonHelpers.onButtonPress(event, clickHandler);
                });
                buttonDiv.addEventListener("keydown", function (event) {
                    return ButtonHelpers.onButtonPress(event, clickHandler);
                });
                buttonDiv.addEventListener("DOMAttrModified", function (event) {
                    if(!ButtonHelpers._isChangingAriaPressed && ButtonHelpers.isEnabled(buttonDiv) && event.attrName === "aria-pressed" && event.attrChange === event.MODIFICATION) {
                        clickHandler(event);
                    }
                });
            }
            buttonDiv.addEventListener("mousedown", ButtonHelpers.onButtonMouseDown);
            buttonDiv.addEventListener("mouseenter", ButtonHelpers.onButtonMouseEnter);
            buttonDiv.addEventListener("mouseleave", ButtonHelpers.onButtonMouseLeave);
            buttonDiv.addEventListener("mouseup", ButtonHelpers.onButtonMouseUp);
            if(!isEnabled) {
                ButtonHelpers.changeButtonStatus(buttonDiv, false);
            }
        };
        ButtonHelpers.onButtonMouseDown = function onButtonMouseDown(event) {
            var buttonDiv = event.currentTarget;
            if(ButtonHelpers.isEnabled(buttonDiv)) {
                buttonDiv.classList.add("toolbarButtonMouseDown");
            } else {
                event.stopImmediatePropagation();
            }
        };
        ButtonHelpers.onButtonMouseEnter = function onButtonMouseEnter(event) {
            var buttonDiv = event.currentTarget;
            if(ButtonHelpers.isEnabled(buttonDiv)) {
                buttonDiv.classList.add("toolbarButtonMouseHover");
            } else {
                event.preventDefault();
                event.stopImmediatePropagation();
            }
        };
        ButtonHelpers.onButtonMouseLeave = function onButtonMouseLeave(event) {
            var buttonDiv = event.currentTarget;
            buttonDiv.classList.remove("toolbarButtonMouseHover");
            buttonDiv.classList.remove("toolbarButtonMouseDown");
        };
        ButtonHelpers.onButtonMouseUp = function onButtonMouseUp(event) {
            var buttonDiv = event.currentTarget;
            buttonDiv.classList.remove("toolbarButtonMouseDown");
        };
        ButtonHelpers.onButtonPress = function onButtonPress(event, clickHandler) {
            if(ButtonHelpers.isValidEvent(event)) {
                clickHandler(event);
                event.preventDefault();
                event.stopImmediatePropagation();
            }
        };
        return ButtonHelpers;
    })();
    Common.ButtonHelpers = ButtonHelpers;    
})(Common || (Common = {}));
//@ sourceMappingURL=ButtonHelpers.js.map

// DiagnosticsBridge.ts
var Common;
(function (Common) {
    var DiagnosticsPort = (function () {
        function DiagnosticsPort(_proxy, _portName) {
            this._proxy = _proxy;
            this._portName = _portName;
        }
        Object.defineProperty(DiagnosticsPort.prototype, "name", {
            get: function () {
                return this._portName;
            },
            enumerable: true,
            configurable: true
        });
        DiagnosticsPort.prototype.postMessage = function (data) {
            this._proxy._post("sendMessage", this._portName, data);
        };
        DiagnosticsPort.prototype.addEventListener = function (type, listener) {
            if(type === "message") {
                this._proxy.addEventListener(type, listener);
            }
        };
        DiagnosticsPort.prototype.removeEventListener = function (type, listener) {
            if(type === "message") {
                this._proxy.removeEventListener(type, listener);
            }
        };
        return DiagnosticsPort;
    })();    
    var IEDiagnosticsBridge = (function () {
        function IEDiagnosticsBridge(externalObj) {
            this._externalObj = externalObj;
        }
        IEDiagnosticsBridge.prototype.isAttached = function () {
            var _this = this;
            return new Common.SynchronousPromise(function () {
                return _this._externalObj.isAttached;
            });
        };
        IEDiagnosticsBridge.prototype.loadScriptInProc = function (fileName) {
            this._externalObj.loadScriptInProc(fileName);
        };
        IEDiagnosticsBridge.prototype.createPort = function (port) {
            return port;
        };
        IEDiagnosticsBridge.prototype.addEventListener = function (type, listener) {
            this._externalObj.addEventListener(type, listener);
        };
        IEDiagnosticsBridge.prototype.removeEventListener = function (type, listener) {
            this._externalObj.removeEventListener(type, listener);
        };
        IEDiagnosticsBridge.prototype.fireAttachedEvent = function () {
            this._externalObj.fireAttachedEvent();
        };
        IEDiagnosticsBridge.prototype.fireDetachedEvent = function () {
            this._externalObj.fireDetachedEvent();
        };
        return IEDiagnosticsBridge;
    })();
    Common.IEDiagnosticsBridge = IEDiagnosticsBridge;    
    var DiagnosticsBridge = (function () {
        function DiagnosticsBridge() {
            this._proxy = Plugin.Utilities.JSONMarshaler.attachToPublishedObject("F12.Common.Bridge.IDiagnosticsBridge", this, true);
        }
        DiagnosticsBridge.prototype.isAttached = function () {
            return this._proxy._call("isAttached");
        };
        DiagnosticsBridge.prototype.loadScriptInProc = function (fileName) {
            this._proxy._post("loadScriptInProc", fileName);
        };
        DiagnosticsBridge.prototype.createPort = function (port) {
            return new DiagnosticsPort(this._proxy, port.portName);
        };
        DiagnosticsBridge.prototype.addEventListener = function (type, listener) {
            this._proxy.addEventListener(type, listener);
        };
        DiagnosticsBridge.prototype.removeEventListener = function (type, listener) {
            this._proxy.removeEventListener(type, listener);
        };
        DiagnosticsBridge.prototype.fireAttachedEvent = function () {
        };
        DiagnosticsBridge.prototype.fireDetachedEvent = function () {
        };
        return DiagnosticsBridge;
    })();
    Common.DiagnosticsBridge = DiagnosticsBridge;    
})(Common || (Common = {}));
//@ sourceMappingURL=DiagnosticsBridge.js.map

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

// trace.ts
var Common;
(function (Common) {
    (function (TraceEvents) {
        TraceEvents._map = [];
        TraceEvents.Debugger_StepOver_Start = 0x12d;
        TraceEvents.Debugger_StepInto_Start = 0x12e;
        TraceEvents.Debugger_StepOut_Start = 0x12f;
        TraceEvents.Debugger_OnBreak_Start = 0x130;
        TraceEvents.Debugger_OnBreak_Stop = 0x131;
        TraceEvents.Debugger_PrettyPrint_Start = 0x132;
        TraceEvents.Debugger_PrettyPrint_Stop = 0x133;
        TraceEvents.Debugger_OpenDocument_Start = 0x134;
        TraceEvents.Debugger_OpenDocument_Stop = 0x135;
        TraceEvents.Debugger_CloseDocument_Start = 0x136;
        TraceEvents.Debugger_CloseDocument_Stop = 0x137;
        TraceEvents.Debugger_SwitchDocument_Start = 0x138;
        TraceEvents.Debugger_SwitchDocument_Stop = 0x139;
        TraceEvents.Debugger_RevealRange_Start = 0x13a;
        TraceEvents.Debugger_RevealRange_Stop = 0x13b;
        TraceEvents.Debugger_CallstackController_GoTo_Start = 0x13c;
        TraceEvents.Debugger_CallstackController_GoTo_Stop = 0x13d;
        TraceEvents.Debugger_BreakpointController_SetAllEnabledStates_Start = 0x13e;
        TraceEvents.Debugger_BreakpointController_SetAllEnabledStates_Stop = 0x13f;
        TraceEvents.Debugger_EditorWindow_NavigateTo_Start = 0x140;
        TraceEvents.Debugger_EditorWindow_NavigateTo_Stop = 0x141;
        TraceEvents.Debugger_Editor_SetModel_Start = 0x142;
        TraceEvents.Debugger_Editor_SetModel_Stop = 0x143;
        TraceEvents.Debugger_Editor_CreateModel_Start = 0x144;
        TraceEvents.Debugger_Editor_CreateModel_Stop = 0x145;
        TraceEvents.Debugger_Editor_Create_Start = 0x146;
        TraceEvents.Debugger_Editor_Create_Stop = 0x147;
        TraceEvents.Debugger_Editor_Layout_Start = 0x148;
        TraceEvents.Debugger_Editor_Layout_Stop = 0x149;
        TraceEvents.Debugger_Editor_ChangeViewZones_Start = 0x14a;
        TraceEvents.Debugger_Editor_ChangeViewZones_Stop = 0x14b;
        TraceEvents.Debugger_Editor_RevealPosition_Start = 0x14c;
        TraceEvents.Debugger_Editor_RevealPosition_Stop = 0x14d;
        TraceEvents.Debugger_Editor_SaveViewState_Start = 0x14e;
        TraceEvents.Debugger_Editor_SaveViewState_Stop = 0x14f;
        TraceEvents.Debugger_Editor_RestoreViewState_Start = 0x150;
        TraceEvents.Debugger_Editor_RestoreViewState_Stop = 0x151;
        TraceEvents.Debugger_EditorWindow_CreateDataTipFromPosition_Start = 0x152;
        TraceEvents.Debugger_EditorWindow_CreateDataTipFromPosition_Stop = 0x153;
        TraceEvents.Debugger_BreakpointController_SetEnabledState_Start = 0x154;
        TraceEvents.Debugger_BreakpointController_SetEnabledState_Stop = 0x155;
        TraceEvents.Debugger_BreakpointController_BreakpointChanged_Start = 0x156;
        TraceEvents.Debugger_BreakpointController_BreakpointChanged_Stop = 0x157;
        TraceEvents.Debugger_BreakpointWindow_BreakpointChanged_Start = 0x158;
        TraceEvents.Debugger_BreakpointWindow_BreakpointChanged_Stop = 0x159;
        TraceEvents.Debugger_WatchWindowView_RefreshView_Start = 0x15a;
        TraceEvents.Debugger_WatchWindowView_RefreshView_Stop = 0x15b;
        TraceEvents.Console_Window_Create_Start = 0x191;
        TraceEvents.Console_Window_Create_Stop = 0x192;
        TraceEvents.Console_Attach_Start = 0x193;
        TraceEvents.Console_Attach_Stop = 0x194;
        TraceEvents.Console_Message_Start = 0x195;
        TraceEvents.Console_Message_Stop = 0x196;
        TraceEvents.Console_Input_Start = 0x197;
        TraceEvents.Console_Input_Stop = 0x198;
        TraceEvents.Console_Output_Start = 0x199;
        TraceEvents.Console_Output_Stop = 0x19a;
        TraceEvents.Console_Output_Render_Start = 0x19b;
        TraceEvents.Console_Output_Render_Stop = 0x19c;
        TraceEvents.Console_Item_Toggle_Start = 0x19d;
        TraceEvents.Console_Item_Toggle_Stop = 0x19e;
        TraceEvents.Console_HtmlLines_Expand_Start = 0x19f;
        TraceEvents.Console_HtmlLines_Expand_Stop = 0x1a0;
        TraceEvents.Console_Context_Menu_Loading_Start = 0x1a1;
        TraceEvents.Console_Context_Menu_Loading_Stop = 0x1a2;
        TraceEvents.Console_Scroll_Start = 0x1a3;
        TraceEvents.Console_Scroll_Stop = 0x1a4;
        TraceEvents.Console_Intellisense_ListBox_Build_Start = 0x1a5;
        TraceEvents.Console_Intellisense_ListBox_Build_Stop = 0x1a6;
        TraceEvents.Console_Intellisense_ListBox_Reset_Start = 0x1a7;
        TraceEvents.Console_Intellisense_ListBox_Reset_Stop = 0x1a8;
        TraceEvents.Console_Intellisense_Menu_Filter_Start = 0x1a9;
        TraceEvents.Console_Intellisense_Menu_Filter_Stop = 0x1aa;
        TraceEvents.Console_Intellisense_Menu_Layout_Start = 0x1ab;
        TraceEvents.Console_Intellisense_Menu_Layout_Stop = 0x1ac;
        TraceEvents.Console_Intellisense_Provider_Get_Expression_Start = 0x1ad;
        TraceEvents.Console_Intellisense_Provider_Get_Expression_Stop = 0x1ae;
        TraceEvents.Console_Intellisense_Provider_Update_Start = 0x1af;
        TraceEvents.Console_Intellisense_Provider_Update_Stop = 0x1b0;
        TraceEvents.Console_Intellisense_Provider_Get_Items_Start = 0x1b1;
        TraceEvents.Console_Intellisense_Provider_Get_Items_Stop = 0x1b2;
        TraceEvents.Dom_Window_Create_Start = 0x1f5;
        TraceEvents.Dom_Window_Create_Stop = 0x1f6;
        TraceEvents.Dom_ExpandNode_Start = 0x1f7;
        TraceEvents.Dom_ExpandNode_Stop = 0x1f8;
        TraceEvents.Dom_UndoRedo_Start = 0x1f9;
        TraceEvents.Dom_UndoRedo_Stop = 0x1fa;
        TraceEvents.Dom_DragDrop_Start = 0x1fb;
        TraceEvents.Dom_DragDrop_Stop = 0x1fc;
        TraceEvents.Dom_AddAttribute_Start = 0x1fd;
        TraceEvents.Dom_AddAttribute_Stop = 0x1fe;
        TraceEvents.Dom_Intellisense_Start = 0x1ff;
        TraceEvents.Dom_Intellisense_Stop = 0x200;
        TraceEvents.Dom_SelectElement_Start = 0x201;
        TraceEvents.Dom_SelectElement_Stop = 0x202;
        TraceEvents.Dom_CutElement_Start = 0x203;
        TraceEvents.Dom_CutElement_Stop = 0x204;
        TraceEvents.Dom_PasteElement_Start = 0x205;
        TraceEvents.Dom_PasteElement_Stop = 0x206;
        TraceEvents.Dom_CollapseElement_Start = 0x207;
        TraceEvents.Dom_CollapseElement_Stop = 0x208;
        TraceEvents.Dom_StylesTabLoad_Start = 0x209;
        TraceEvents.Dom_StylesTabLoad_Stop = 0x20a;
        TraceEvents.Dom_StylesTab_Intellisense_Start = 0x20b;
        TraceEvents.Dom_StylesTab_Intellisense_Stop = 0x20c;
        TraceEvents.Dom_TreeItemExpand_Start = 0x20d;
        TraceEvents.Dom_TreeItemExpand_Stop = 0x20e;
        TraceEvents.Emulation_Window_Create_Start = 0x259;
        TraceEvents.Emulation_Window_Create_Stop = 0x25a;
        TraceEvents.Generic_Debug_1_Start = 0x2bd;
        TraceEvents.Generic_Debug_1_Stop = 0x2be;
        TraceEvents.Generic_Debug_2_Start = 0x2bf;
        TraceEvents.Generic_Debug_2_Stop = 0x2c0;
        TraceEvents.Generic_Debug_3_Start = 0x2c1;
        TraceEvents.Generic_Debug_3_Stop = 0x2c2;
        TraceEvents.Generic_Debug_4_Start = 0x2c3;
        TraceEvents.Generic_Debug_4_Stop = 0x2c4;
        TraceEvents.Generic_Debug_5_Start = 0x2c5;
        TraceEvents.Generic_Debug_5_Stop = 0x2c6;
        TraceEvents.Generic_Debug_6_Start = 0x2c7;
        TraceEvents.Generic_Debug_6_Stop = 0x2c8;
        TraceEvents.Generic_Debug_7_Start = 0x2c9;
        TraceEvents.Generic_Debug_7_Stop = 0x2ca;
        TraceEvents.Generic_Debug_8_Start = 0x2cb;
        TraceEvents.Generic_Debug_8_Stop = 0x2cc;
        TraceEvents.Generic_Debug_9_Start = 0x2cd;
        TraceEvents.Generic_Debug_9_Stop = 0x2ce;
    })(Common.TraceEvents || (Common.TraceEvents = {}));
    var TraceEvents = Common.TraceEvents;
    var DefaultTraceWriter = (function () {
        function DefaultTraceWriter() { }
        DefaultTraceWriter.prototype.raiseEvent = function (eventId) {
        };
        DefaultTraceWriter.prototype.raiseEventWithMessage = function (eventId, traceMessage) {
        };
        return DefaultTraceWriter;
    })();
    Common.DefaultTraceWriter = DefaultTraceWriter;    
    var TraceWriter = (function () {
        function TraceWriter(performanceTracer) {
            if(!performanceTracer && Plugin) {
                if((Plugin).F12) {
                    performanceTracer = (Plugin).F12.Utilities.createExternalObject("PerformanceTraceExtension", "{D76A409F-7234-4B71-9BFD-DEF3DC4CCCA6}");
                } else if((Plugin).VS) {
                    performanceTracer = (Plugin).VS.Utilities.createExternalObject("PerformanceTraceExtension", "{D76A409F-7234-4B71-9BFD-DEF3DC4CCCA6}");
                }
            }
            this._performanceTracer = performanceTracer;
        }
        TraceWriter.prototype.raiseEventWithMessage = function (eventId, traceMessage) {
            if(this._performanceTracer) {
                this._performanceTracer.raiseEvent(eventId, traceMessage);
            }
        };
        TraceWriter.prototype.raiseEvent = function (eventId) {
            this.raiseEventWithMessage(eventId, "");
        };
        return TraceWriter;
    })();
    Common.TraceWriter = TraceWriter;    
})(Common || (Common = {}));
//@ sourceMappingURL=trace.js.map

// htmlTreeView.ts
var HtmlTreeView = (function () {
    function HtmlTreeView() { }
    HtmlTreeView.initialElementLimit = 200;
    HtmlTreeView._traceWriter = null;
    HtmlTreeView.init = function init(item, htmlTreeViewDragDrop, treeChangeCallBack, traceWriter) {
        HtmlTreeView._htmlTreeViewDragDrop = htmlTreeViewDragDrop;
        HtmlTreeView._treeChangeCallBack = treeChangeCallBack;
        HtmlTreeView._traceWriter = traceWriter;
        var rootElement = $m("<div>").addClass("BPT-HtmlTree");
        item.append(rootElement);
        var useDarkTheme = toolwindowHelpers.isDarkThemeBackground(rootElement);
        if(useDarkTheme) {
            rootElement.addClass("BPT-Tree-DarkTheme");
        } else {
            rootElement.removeClass("BPT-Tree-DarkTheme");
        }
        if(!rootElement.data("attachedHandlers")) {
            var container = rootElement.parent(".BPT-HtmlTree-Container");
            container.bind("mousedown", function HtmlTreeView$mousedown(event) {
                $m(this).data("mouseActivate", true);
                var element = $m(event.target);
                if(element.hasClass("BPT-HtmlTree-ChildCollection-ShowAll")) {
                    return;
                }
                var row = element.closest(".BPT-HtmlTreeItem");
                if(row.length > 0) {
                    row = HtmlTreeView.findChildByClickProximity(row, event);
                    HtmlTreeView.select(row);
                }
            });
            container.bind("click", function HtmlTreeView$click(event) {
                var element = $m(event.target);
                if(element.hasClass("BPT-HtmlTree-ChildCollection-ShowAll")) {
                    return;
                }
                if(element.hasClass("BPT-HtmlTreeItem-ExpandIcon")) {
                    var row = element.closest(".BPT-HtmlTreeItem");
                    if(row.length > 0) {
                        HtmlTreeView.toggle(row);
                    }
                }
            });
            container.bind("dblclick", function HtmlTreeView$dblclick(event) {
                var element = $m(event.target);
                var item = element.closest(".BPT-HtmlTreeItem, .BPT-HTML-Attribute-Section, .BPT-HTML-Attribute, .BPT-HTML-Text, .BPT-HtmlTree-ChildCollection-Pager");
                if(item.length > 0) {
                    if(item.hasClass("BPT-HtmlTreeItem")) {
                        if(item.hasClass("BPT-HtmlTreeItem-Collapsed") || item.hasClass("BPT-HtmlTreeItem-Expanded")) {
                            if(!element.hasClass("BPT-HtmlTreeItem-ExpandIcon")) {
                                HtmlTreeView.toggle(item);
                            }
                        }
                    } else if(item.hasClass("BPT-HTML-Attribute-Section") || item.hasClass("BPT-HTML-Attribute") || item.hasClass("BPT-HTML-Text")) {
                        var row = item.parents(".BPT-HtmlTreeItem").first();
                        if(row.length > 0) {
                            var editCallback = row.data("editCallback");
                            editCallback = (editCallback ? editCallback : row.parent().data("editCallback"));
                            if(editCallback) {
                                editCallback(row, item);
                                event.stopPropagation();
                            }
                        }
                    }
                }
            });
            container.bind("focus", function HtmlTreeView$focus(event) {
                var element = $m(this);
                if(!element.data("mouseActivate")) {
                    var selected = HtmlTreeView.getSelected(element.children(".BPT-HtmlTree"));
                    if(selected.length === 0) {
                        selected = HtmlTreeView.select(element.find(".BPT-HtmlTreeItem").not(".BPT-HtmlTreeItem-HiddenRoot").first());
                    }
                    HtmlTreeView.focusSelected();
                    var wasScrolled = HtmlTreeView.scrollItemIntoView(selected);
                    if(wasScrolled) {
                        event.preventDefault();
                        return false;
                    }
                }
                event.preventDefault();
                element.data("mouseActivate", false);
            });
            container.bind("keydown", function HtmlTreeView$keydown(event) {
                if($m("#tree").find(".BPT-EditBox").length > 0) {
                    return true;
                }
                var noKeys = !event.shiftKey && !event.ctrlKey && !event.altKey;
                var shiftKey = event.shiftKey && !event.ctrlKey && !event.altKey;
                var ctrlKey = event.ctrlKey && !event.shiftKey && !event.altKey;
                if(event.keyCode >= Common.KeyCodes.ARROW_FIRST && event.keyCode <= Common.KeyCodes.ARROW_LAST && noKeys) {
                    var activeElement = document.activeElement;
                    if(activeElement && activeElement.type === "text") {
                        return;
                    }
                    var selected = HtmlTreeView.getSelected($m(this).children().first());
                    var moveUp = function HtmlTreeView$keydown$moveUp(toParent) {
                        var newElement = HtmlTreeView.findNextElementUp(selected, toParent);
                        if(newElement && newElement.length > 0) {
                            HtmlTreeView.select(newElement);
                            event.preventDefault();
                            return false;
                        }
                    };
                    var moveDown = function HtmlTreeView$keydown$moveDown() {
                        var newElement = HtmlTreeView.findNextElementDown(selected);
                        if(newElement && newElement.length > 0) {
                            HtmlTreeView.select(newElement);
                            event.preventDefault();
                            return false;
                        }
                    };
                    if(selected.length > 0) {
                        switch(event.keyCode) {
                            case Common.KeyCodes.ARROW_LEFT:
                                if(selected.hasClass("BPT-HtmlTreeItem-Expanded")) {
                                    HtmlTreeView.toggle(selected);
                                } else {
                                    moveUp(true);
                                }
                                break;
                            case Common.KeyCodes.ARROW_UP:
                                moveUp();
                                break;
                            case Common.KeyCodes.ARROW_RIGHT:
                                if(selected.hasClass("BPT-HtmlTreeItem-Collapsed")) {
                                    HtmlTreeView.toggle(selected);
                                } else if(selected.hasClass("BPT-HtmlTreeItem-Expanded")) {
                                    moveDown();
                                }
                                break;
                            case Common.KeyCodes.ARROW_DOWN:
                                moveDown();
                                break;
                        }
                    } else {
                        selected = $m("#tree");
                        moveDown();
                    }
                    event.preventDefault();
                    return false;
                } else if(event.keyCode === Common.KeyCodes.SPACE && noKeys) {
                    var selectedNode = HtmlTreeView.getSelected($m(this).children().first());
                    var isShowAllLink = selectedNode.hasClass("BPT-HtmlTree-ChildCollection-ShowAll");
                    if(isShowAllLink) {
                        selectedNode.click();
                        event.stopPropagation();
                        return false;
                    }
                    if(document.activeElement && (document.activeElement).type !== "text") {
                        event.preventDefault();
                        return false;
                    }
                } else if(event.keyCode === Common.KeyCodes.ENTER && (noKeys || ctrlKey)) {
                    var editAsHtml = ctrlKey;
                    if(document.activeElement && (document.activeElement).type !== "text") {
                        var selectedNode = HtmlTreeView.getSelected($m(this).children().first());
                        var isShowAllLink = selectedNode.hasClass("BPT-HtmlTree-ChildCollection-ShowAll");
                        if(isShowAllLink) {
                            selectedNode.click();
                            event.stopPropagation();
                            return false;
                        }
                        var editCallback = selectedNode.data("editCallback");
                        editCallback = (editCallback ? editCallback : selectedNode.parent().data("editCallback"));
                        if(editCallback) {
                            editCallback(selectedNode, null, editAsHtml);
                            event.stopPropagation();
                            return false;
                        }
                    }
                } else if((event.keyCode === Common.KeyCodes.HOME || event.keyCode === Common.KeyCodes.END) && (noKeys || ctrlKey)) {
                    var newElement = event.keyCode === Common.KeyCodes.HOME ? HtmlTreeView.first : HtmlTreeView.last;
                    if(newElement && newElement.length > 0) {
                        HtmlTreeView.select(newElement);
                        event.preventDefault();
                        return false;
                    }
                }
            });
            container = null;
            rootElement.data("attachedHandlers", true);
        }
        return this;
    };
    HtmlTreeView.scrollItemIntoView = function scrollItemIntoView(item) {
        if(!item || !item.length) {
            return false;
        }
        var isShowAllLink = item.hasClass("BPT-HtmlTree-ChildCollection-ShowAll");
        if(isShowAllLink) {
            return toolwindowHelpers.scrollIntoView(item.get(0), item.closest(".BPT-HtmlTree-ScrollContainer").get(0));
        } else {
            return toolwindowHelpers.scrollIntoView(item.children(".BPT-HtmlTreeItem-Header").get(0), item.closest(".BPT-HtmlTree-ScrollContainer").get(0));
        }
    };
    Object.defineProperty(HtmlTreeView, "first", {
        get: function () {
            return $m("#tree").find(".BPT-HtmlTreeItem").not(".BPT-HtmlTreeItem-HiddenRoot").first();
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(HtmlTreeView, "last", {
        get: function () {
            return $m("#tree").find(".BPT-HtmlTreeItem").not(".BPT-HtmlTreeItem-HiddenRoot").last();
        },
        enumerable: true,
        configurable: true
    });
    HtmlTreeView.findNextElementUp = function findNextElementUp(item, toParent) {
        var newElement = null;
        var sibling = item.prev(".BPT-HtmlTreeItem").not(".BPT-HtmlTreeItem-HiddenRoot").last();
        if(sibling.length > 0 && !toParent) {
            newElement = sibling.find(".BPT-HtmlTreeItem").not(".BPT-HtmlTreeItem-HiddenRoot").last();
            if(newElement.length === 0) {
                newElement = sibling;
            }
        } else {
            newElement = item.parents(".BPT-HtmlTreeItem").not(".BPT-HtmlTreeItem-HiddenRoot").first();
        }
        return newElement;
    };
    HtmlTreeView.findNextElementDown = function findNextElementDown(item) {
        var newElement = item.find(".BPT-HtmlTreeItem").not(".BPT-HtmlTreeItem-HiddenRoot").first();
        newElement = (newElement.length > 0 ? newElement : item.next(".BPT-HtmlTreeItem").first());
        var searchedParent = item;
        while(newElement.length === 0) {
            searchedParent = searchedParent.parents(".BPT-HtmlTreeItem").not(".BPT-HtmlTreeItem-HiddenRoot").first();
            if(searchedParent.length === 0) {
                break;
            }
            newElement = searchedParent.next(".BPT-HtmlTreeItem").not(".BPT-HtmlTreeItem-HiddenRoot").first();
        }
        return newElement;
    };
    HtmlTreeView.destroy = function destroy(item) {
        if(item.data("attachedHandlers")) {
            item.children(".BPT-HtmlTree-Container").unbind(".htmlTreeView");
            item.data("attachedHandlers", false);
        }
    };
    HtmlTreeView.addRootElement = function addRootElement(item, uid, tag, rootTagToShow, toggleCallback, editCallback, selectCallback) {
        if(toggleCallback) {
            item.data("toggleCallback", toggleCallback);
        }
        var newElements = [
            {
                uid: uid,
                tag: tag,
                text: "",
                hasChildren: (toggleCallback ? true : false),
                attributes: null,
                rootTagToShow: rootTagToShow
            }
        ];
        return HtmlTreeView.addElements(item, newElements, toggleCallback, editCallback, selectCallback).children().first();
    };
    HtmlTreeView.onDOMAttrModified = function onDOMAttrModified(evt) {
        if(evt.attrName === "aria-expanded") {
            var element = evt.target;
            var parent = element.parentNode;
            var toExpand = evt.newValue === "true";
            var currentExpanded = parent.classList.contains("BPT-HtmlTreeItem-Expanded");
            var currentCollapsed = parent.classList.contains("BPT-HtmlTreeItem-Collapsed");
            if((toExpand && currentCollapsed) || (!toExpand && currentExpanded)) {
                HtmlTreeView.toggle($m(element.parentNode));
            }
        }
    };
    HtmlTreeView.addDOMAttrModifiedHandler = function addDOMAttrModifiedHandler(e) {
        e.addEventListener("DOMAttrModified", HtmlTreeView.onDOMAttrModified);
    };
    HtmlTreeView.removeDOMAttrModifiedHandler = function removeDOMAttrModifiedHandler(e) {
        e.removeEventListener("DOMAttrModified", HtmlTreeView.onDOMAttrModified);
    };
    HtmlTreeView.addElements = function addElements(item, elements, toggleCallback, editCallback, selectCallback, keepExistingElements, stopAutoScroll, virtualElementCount) {
        if (typeof keepExistingElements === "undefined") { keepExistingElements = false; }
        if (typeof stopAutoScroll === "undefined") { stopAutoScroll = false; }
        var childrenCollection = document.createElement("div");
        childrenCollection.classList.add("BPT-HtmlTree-ChildCollection");
        var isShowingAll = true;
        var elementCount = virtualElementCount || elements.length;
        if(!item.data("forceShowAll")) {
            if(elementCount > HtmlTreeView.initialElementLimit) {
                elementCount = HtmlTreeView.initialElementLimit;
                isShowingAll = false;
            }
        }
        var existingIdMap = {
        };
        if(keepExistingElements) {
            var existingElements = item.children(".BPT-HtmlTree-ChildCollection").children();
            for(var elementIndex = 0; elementIndex < existingElements.length; elementIndex++) {
                var uid = $m(existingElements.get(elementIndex)).attr("data-id");
                existingIdMap[uid] = true;
            }
        }
        var whitespaceRegex = /^\s+|\s+$/;
        for(var i = 0, len = elements.length; i < len; i++) {
            var id = elements[i].uid;
            var tag = elements[i].tag;
            var text = elements[i].text;
            var isExpandable = elements[i].hasChildren;
            var attributes = elements[i].attributes;
            var rootTagToShow = elements[i].rootTagToShow;
            if(!tag && (!text || !text.replace(whitespaceRegex, ''))) {
                continue;
            }
            if(keepExistingElements && existingIdMap[id]) {
                var replaceMe = document.createElement("div");
                replaceMe.classList.add("replaceMe");
                replaceMe.setAttribute("data-id", id);
                childrenCollection.appendChild(replaceMe);
                continue;
            }
            var header = document.createElement("span");
            var footer = document.createElement("span");
            var collapsedFooter = document.createElement("span");
            if(tag === "#document") {
                header.classList.add("BPT-HTML-Document");
                footer.classList.add("BPT-HTML-Document");
                collapsedFooter.classList.add("BPT-HTML-Document");
                if(rootTagToShow) {
                    var tagName = document.createElement("span");
                    tagName.classList.add("BPT-HTML-Tag");
                    tagName.appendChild(document.createTextNode(rootTagToShow));
                    header.appendChild(tagName);
                    var endTagName = document.createElement("span");
                    endTagName.classList.add("BPT-HTML-Tag");
                    endTagName.appendChild(document.createTextNode(rootTagToShow));
                    footer.appendChild(endTagName);
                    var collapsedEndTagName = document.createElement("span");
                    collapsedEndTagName.classList.add("BPT-HTML-Tag");
                    collapsedEndTagName.appendChild(document.createTextNode(rootTagToShow));
                    collapsedFooter.appendChild(collapsedEndTagName);
                }
            } else if(tag === "#doctype") {
                header.classList.add("BPT-HTML-DocType");
                footer.classList.add("BPT-HTML-DocType");
                collapsedFooter.classList.add("BPT-HTML-DocType");
            } else if(tag === "#comment") {
                header.classList.add("BPT-HTML-Comment");
                header.appendChild(document.createTextNode("<!--"));
                footer.classList.add("BPT-HTML-Comment");
                footer.appendChild(document.createTextNode("-->"));
                collapsedFooter.classList.add("BPT-HTML-Comment");
                collapsedFooter.appendChild(document.createTextNode("-->"));
            } else if(tag === null || tag === undefined) {
                footer.classList.add("BPT-HTML-Text");
                collapsedFooter.classList.add("BPT-HTML-Text");
            } else {
                var openTagName = document.createElement("span");
                openTagName.classList.add("BPT-HTML-Tag");
                openTagName.appendChild(document.createTextNode(tag));
                header.appendChild(openTagName);
                var attributesElement;
                if(attributes && attributes.length > 0) {
                    for(var j = 0; j < attributes.length; j++) {
                        var attrName = attributes[j].name;
                        var attributeSection = document.createElement("span");
                        attributeSection.classList.add("BPT-HTML-Attribute-Section");
                        attributeSection.setAttribute("data-attrName", attrName);
                        var attributeNode = document.createElement("span");
                        attributeNode.classList.add("BPT-HTML-Attribute");
                        attributeNode.appendChild(document.createTextNode(attrName));
                        attributeSection.appendChild(attributeNode);
                        var attrValue = HtmlTreeView.prepareAttributeValueForDisplay(attributes[j].value);
                        var attributeValue = document.createElement("span");
                        attributeValue.classList.add("BPT-HTML-Value");
                        attributeValue.appendChild(document.createTextNode(attrValue));
                        attributeSection.appendChild(attributeValue);
                        header.appendChild(attributeSection);
                    }
                }
                var endTagName = document.createElement("span");
                endTagName.classList.add("BPT-HTML-Tag");
                endTagName.appendChild(document.createTextNode(tag));
                footer.appendChild(endTagName);
                var collapsedEndTagName = document.createElement("span");
                collapsedEndTagName.classList.add("BPT-HTML-Tag");
                collapsedEndTagName.appendChild(document.createTextNode(tag));
                collapsedFooter.appendChild(collapsedEndTagName);
            }
            var textContent = undefined;
            if(text) {
                textContent = document.createElement("span");
                textContent.classList.add("BPT-HTML-Text");
                textContent.appendChild(document.createTextNode(text));
            }
            var collapsedFooterElement = document.createElement("span");
            collapsedFooterElement.classList.add("BPT-HtmlTreeItem-CollapsedFooter");
            if(isExpandable) {
                var ellipsesElement = document.createElement("span");
                ellipsesElement.classList.add("BPT-HtmlTreeItem-Ellipsis");
                ellipsesElement.appendChild(document.createTextNode("..."));
                collapsedFooterElement.appendChild(ellipsesElement);
            }
            var collapsedFooterContainer = document.createElement("span");
            collapsedFooterContainer.classList.add("BPT-HTML");
            collapsedFooterContainer.appendChild(collapsedFooter);
            collapsedFooterElement.appendChild(collapsedFooterContainer);
            var newElement = document.createElement("div");
            newElement.classList.add("BPT-HtmlTreeItem");
            newElement.setAttribute("data-id", id);
            newElement.setAttribute("data-tag", tag ? tag : "#text");
            var headerElement = document.createElement("div");
            headerElement.classList.add("BPT-HtmlTreeItem-Header");
            if(tag === "#document" && !rootTagToShow) {
                textContent = undefined;
                collapsedFooterElement = undefined;
                newElement.classList.add("BPT-HtmlTreeItem-HiddenRoot");
                newElement.classList.add("BPT-HtmlTreeItem-Collapsed");
            } else if(isExpandable) {
                newElement.classList.add("BPT-HtmlTreeItem-Collapsed");
                var expandIcon = document.createElement("div");
                expandIcon.classList.add("BPT-HtmlTreeItem-ExpandIcon");
                newElement.appendChild(expandIcon);
                headerElement.setAttribute("role", "group");
                headerElement.setAttribute("aria-expanded", "false");
                HtmlTreeView.addDOMAttrModifiedHandler(headerElement);
            } else {
                headerElement.setAttribute("role", "treeitem");
            }
            if(item.attr("data-tag") === "NodeList" || item.attr("data-tag") === "HtmlCollection") {
                var textElement = document.createElement("span");
                textElement.classList.add("BPT-HTML");
                textElement.classList.add("BPT-HTML-Text");
                textElement.classList.add("BPT-HTML-Numbering");
                textElement.appendChild(document.createTextNode(i + ""));
                headerElement.appendChild(textElement);
            }
            var headerSub = document.createElement("span");
            headerSub.classList.add("BPT-HTML");
            headerSub.appendChild(header);
            if(textContent) {
                headerSub.appendChild(textContent);
            }
            headerElement.appendChild(headerSub);
            if(collapsedFooterElement) {
                headerElement.appendChild(collapsedFooterElement);
            }
            newElement.appendChild(headerElement);
            var footerElement = document.createElement("div");
            footerElement.classList.add("BPT-HtmlTreeItem-Footer");
            var footerWrapper = document.createElement("span");
            footerWrapper.classList.add("BPT-HTML");
            footerWrapper.appendChild(footer);
            footerElement.appendChild(footerWrapper);
            newElement.appendChild(footerElement);
            childrenCollection.appendChild(newElement);
        }
        var children = $m(childrenCollection);
        if(!isShowingAll) {
            var fullNumber = virtualElementCount;
            if(!fullNumber) {
                fullNumber = elements.length;
            }
            children.append($m("<div>").attr("role", "button").addClass("BPT-HtmlTree-ChildCollection-ShowAll").addClass("BPT-HtmlTreeItem").appendText(elementCount + " ... " + fullNumber));
        }
        if(toggleCallback || editCallback || selectCallback) {
            children.data("toggleCallback", toggleCallback);
            children.data("editCallback", editCallback);
            children.data("selectCallback", selectCallback);
        }
        var isFirstRow = !(item.hasClass("BPT-HtmlTreeItem"));
        if(isFirstRow) {
            item.children(".BPT-HtmlTree").append(children);
        } else {
            if(keepExistingElements) {
                var existingChildrenCollection = item.children(".BPT-HtmlTree-ChildCollection");
                if(existingChildrenCollection.length > 0) {
                    var replaceableChildren = children.children(".replaceMe");
                    for(var index = 0; index < replaceableChildren.length; index++) {
                        var replaceableChild = $m(replaceableChildren.get(index));
                        var idToReplace = replaceableChild.attr("data-id");
                        var existingElement = existingChildrenCollection.children(".BPT-HtmlTreeItem").matchAttr("data-id", idToReplace);
                        replaceableChild.replaceWith(existingElement);
                    }
                    var selectedId = HtmlTreeView.getSelected(item).attr("data-id");
                    if(selectedId && existingIdMap[selectedId]) {
                        var found = children.children().matchAttr("data-id", selectedId);
                        if(found.length === 0) {
                            HtmlTreeView.select(item.closest(".BPT-HtmlTreeItem"));
                        }
                    }
                    existingChildrenCollection.remove();
                }
            }
            item.children(".BPT-HtmlTreeItem-Header").after(children);
        }
        if(!isShowingAll) {
            var row = item;
            var showAll = children.children(".BPT-HtmlTree-ChildCollection-ShowAll");
            if(showAll.length > 0) {
                showAll.bind("click", function HtmlTreeView$addElements$showAll$click(event) {
                    if(event.type === "click") {
                        row.data("forceShowAll", true);
                        HtmlTreeView.toggle(row);
                        HtmlTreeView.toggle(row);
                        row = null;
                        HtmlTreeView.focusSelected();
                    }
                });
            }
        }
        if(!stopAutoScroll) {
            window.setTimeout(function HtmlTreeView$addElement$conditionalScroll() {
                var child = children.children().last();
                var scrollContainer = child.closest(".BPT-HtmlTree-ScrollContainer").get(0);
                if(scrollContainer) {
                    var x = scrollContainer.scrollLeft;
                    if(toolwindowHelpers.scrollIntoView(child.children(".BPT-HtmlTreeItem-Header").get(0), scrollContainer)) {
                        (children.parent().get(0)).scrollIntoView(true);
                        scrollContainer.scrollLeft = x;
                    }
                }
            }, 0);
        }
        return children;
    };
    HtmlTreeView.prepareAttributeValueForDisplay = function prepareAttributeValueForDisplay(value) {
        if(value && value.length > 50) {
            var prefix = value.substring(0, 5).toLowerCase();
            if(prefix === "data:") {
                var prefixEndIndex = 25;
                var commaIndex = value.indexOf(",");
                if(commaIndex > 0) {
                    prefixEndIndex = commaIndex;
                }
                value = value.substring(0, prefixEndIndex + 2) + "..." + value.substring(value.length - 10);
            }
        }
        return value;
    };
    HtmlTreeView.addAttribute = function addAttribute(item, name, value) {
        var attributes = $m("<span>").addClass("BPT-HTML-Attribute-Section").attr("data-attrName", name).appendText(" ");
        attributes.append($m("<span>").addClass("BPT-HTML-Attribute").appendText(name));
        attributes.append($m("<span>").addClass("BPT-HTML-Value").appendText(value));
        var existingAttributes = item.find(".BPT-HtmlTreeItem-Header .BPT-HTML").children().first().children(".BPT-HTML-Attribute-Section");
        if(existingAttributes.length === 0) {
            item.find(".BPT-HtmlTreeItem-Header .BPT-HTML-Tag").first().after(attributes);
        } else {
            $m(existingAttributes.get(existingAttributes.length - 1)).after(attributes);
        }
        return attributes;
    };
    HtmlTreeView.showLoading = function showLoading(item, text) {
        if(!item.hasClass("BPT-HtmlTreeItem-ShowingLoader")) {
            var newRow = $m("<div>").addClass("BPT-HtmlTreeItem").addClass("BPT-HtmlTreeItem-Loading").appendText(text);
            item.children(".BPT-HtmlTreeItem-Header").append(newRow);
            item.addClass("BPT-HtmlTreeItem-ShowingLoader");
        }
        return item;
    };
    HtmlTreeView.hideLoading = function hideLoading(item) {
        if(item.hasClass("BPT-HtmlTreeItem-ShowingLoader")) {
            item.removeClass("BPT-HtmlTreeItem-ShowingLoader");
            item.children(".BPT-HtmlTreeItem-Header").children(".BPT-HtmlTreeItem-Loading").remove();
        }
        return item;
    };
    HtmlTreeView.getChildren = function getChildren(item) {
        return item.children(".BPT-HtmlTree-ChildCollection").children(".BPT-HtmlTreeItem");
    };
    HtmlTreeView.isCollapsed = function isCollapsed(item) {
        return item.hasClass("BPT-HtmlTreeItem-Collapsed");
    };
    HtmlTreeView.isExpanded = function isExpanded(item) {
        return item.hasClass("BPT-HtmlTreeItem-Expanded");
    };
    HtmlTreeView.isExpandable = function isExpandable(item) {
        return item.hasClass("BPT-HtmlTreeItem-Collapsed") || item.hasClass("BPT-HtmlTreeItem-Expanded");
    };
    HtmlTreeView.changeExpandableState = function changeExpandableState(item, nowExpandable) {
        var header = item.children(".BPT-HtmlTreeItem-Header");
        if(nowExpandable) {
            var expandIcon = $m("<div>").addClass("BPT-HtmlTreeItem-ExpandIcon");
            item.prepend(expandIcon);
            item.find(".BPT-HtmlTreeItem-CollapsedFooter").prepend($m("<span>").addClass("BPT-HtmlTreeItem-Ellipsis").appendText("..."));
            item.find(".BPT-HTML-Text").remove();
            item.addClass("BPT-HtmlTreeItem-Collapsed");
            header.attr("aria-expanded", "false");
            header.attr("role", "group");
            HtmlTreeView.addDOMAttrModifiedHandler(header.get(0));
        } else {
            item.find(".BPT-HtmlTreeItem-ExpandIcon").remove();
            HtmlTreeView.removeDOMAttrModifiedHandler(header.get(0));
            header.removeAttr("aria-expanded");
            item.find(".BPT-HtmlTreeItem-CollapsedFooter").find(".BPT-HtmlTreeItem-Ellipsis").remove();
            item.removeClass("BPT-HtmlTreeItem-Collapsed");
            header.attr("role", "treeitem");
        }
        return item;
    };
    HtmlTreeView.toggle = function toggle(item, onExpandComplete) {
        var toggleCallback = item.data("toggleCallback");
        toggleCallback = (toggleCallback ? toggleCallback : item.parent().data("toggleCallback"));
        if(toggleCallback) {
            toolwindowHelpers.codeMarker(toolwindowHelpers.codeMarkers.perfBrowserTools_DiagnosticsToolWindowsTreeViewToggleBegin);
            var header = item.children(".BPT-HtmlTreeItem-Header").get(0);
            HtmlTreeView.removeDOMAttrModifiedHandler(header);
            if(item.hasClass("BPT-HtmlTreeItem-Collapsed")) {
                var expandCompleteCallback = onExpandComplete;
                if(HtmlTreeView._traceWriter) {
                    HtmlTreeView._traceWriter.raiseEvent(Common.TraceEvents.Dom_TreeItemExpand_Start);
                    expandCompleteCallback = function (a, b, c, d) {
                        if(onExpandComplete) {
                            onExpandComplete(a, b, c, d);
                        }
                        HtmlTreeView._traceWriter.raiseEvent(Common.TraceEvents.Dom_TreeItemExpand_Stop);
                    };
                }
                item.removeClass("BPT-HtmlTreeItem-Collapsed");
                toggleCallback(true, item, item.attr("data-id"), expandCompleteCallback);
                item.addClass("BPT-HtmlTreeItem-Expanded");
                header.setAttribute("aria-expanded", "true");
            } else {
                if(item.hasClass("BPT-HtmlTreeItem-HiddenRoot")) {
                    return item;
                }
                item.removeClass("BPT-HtmlTreeItem-Expanded");
                toggleCallback(false, item, item.attr("data-id"));
                item.children(".BPT-HtmlTree-ChildCollection").remove();
                item.addClass("BPT-HtmlTreeItem-Collapsed");
                header.setAttribute("aria-expanded", "false");
                toolwindowHelpers.codeMarker(toolwindowHelpers.codeMarkers.perfBrowserTools_DiagnosticsToolWindowsTreeViewToggleEnd);
            }
            HtmlTreeView.addDOMAttrModifiedHandler(header);
            if(HtmlTreeView._treeChangeCallBack) {
                HtmlTreeView._treeChangeCallBack();
            }
        }
        return item;
    };
    HtmlTreeView.expandElementChains = function expandElementChains(chains, complete) {
        HtmlTreeView.expandElementChain(chains[0], function () {
            if(chains.length > 1) {
                HtmlTreeView.expandElementChains(chains.slice(1, chains.length), complete);
            } else if(complete) {
                complete();
            }
        });
    };
    HtmlTreeView.expandElementChain = function expandElementChain(chain, complete) {
        var root = $m('[data-id="' + chain[0] + '"]');
        var expandNext = function () {
            if(chain.length > 1) {
                HtmlTreeView.expandElementChain(chain.slice(1, chain.length), complete);
            } else if(complete) {
                complete();
            }
        };
        if(HtmlTreeView.isCollapsed(root)) {
            HtmlTreeView.toggle(root, expandNext);
        } else {
            expandNext();
        }
    };
    HtmlTreeView.getSelected = function getSelected(item) {
        if(item.hasClass("BPT-HtmlTreeItem-Selected")) {
            return item;
        }
        var rootElement = item.closest(".BPT-HtmlTree");
        rootElement = (rootElement.length > 0 ? rootElement : item);
        return rootElement.find(".BPT-HtmlTreeItem-Selected").first();
    };
    HtmlTreeView.isTextArea = function isTextArea(e) {
        if(!e) {
            return false;
        }
        var s = e.tagName;
        if(typeof s !== "string") {
            return false;
        }
        return s.toUpperCase() === 'TEXTAREA';
    };
    HtmlTreeView.isInputText = function isInputText(e) {
        if(!e) {
            return false;
        }
        var s = e.tagName;
        if(typeof s !== "string") {
            return false;
        }
        return s.toUpperCase() === 'INPUT' && e.hasAttribute("type") && e.getAttribute("type") === 'text';
    };
    HtmlTreeView.currentFocusOnInput = function currentFocusOnInput() {
        var e = document.activeElement;
        return HtmlTreeView.isTextArea(e) || HtmlTreeView.isInputText(e);
    };
    HtmlTreeView.focusSelected = function focusSelected(adjustFocus) {
        if (typeof adjustFocus === "undefined") { adjustFocus = true; }
        var element;
        var selected = document.querySelectorAll(".BPT-HtmlTreeItem-Selected");
        if(selected.length > 1) {
            for(var i = 1; i < selected.length; i++) {
                element = selected[i];
                element.classList.remove("BPT-HtmlTreeItem-Selected");
            }
        }
        element = HtmlTreeView.adjustTabindex();
        adjustFocus = adjustFocus && !HtmlTreeView.currentFocusOnInput();
        if(!adjustFocus) {
            return;
        }
        if(selected.length > 0 && (selected[0]).classList.contains("BPT-HtmlTree-ChildCollection-ShowAll")) {
            (selected[0]).focus();
            toolwindowHelpers.scrollIntoView(selected[0], $m(selected[0]).closest(".BPT-HtmlTree-ScrollContainer").get(0));
        } else if(element) {
            element.focus();
            var scrollContainer = $m(element).closest(".BPT-HtmlTree-ScrollContainer").get(0);
            var left = scrollContainer.scrollLeft;
            if(left) {
                var negativeXOffset = ($m(element).closest(".BPT-HtmlTreeItem").get(0)).getBoundingClientRect().left;
                if(negativeXOffset < 0) {
                    left = Math.max(left + negativeXOffset, 0);
                    scrollContainer.scrollLeft = left;
                }
            }
        }
    };
    HtmlTreeView.adjustTabindex = function adjustTabindex() {
        var tree = document.querySelector("#tree");
        var element;
        if(!tree) {
            return element;
        }
        tree.removeAttribute("tabindex");
        var nodeList = tree.querySelectorAll("[tabindex='1']");
        for(var i = 0; i < nodeList.length; i++) {
            (nodeList[i]).removeAttribute("tabindex");
        }
        element = tree.querySelector(".BPT-HtmlTreeItem-Selected > .BPT-HtmlTreeItem-Header, .BPT-HtmlTreeItem-Selected.BPT-HtmlTree-ChildCollection-ShowAll") || tree;
        element.setAttribute("tabindex", "1");
        return element;
    };
    HtmlTreeView.findChildByClickProximity = function findChildByClickProximity(item, event) {
        var children = item.find(".BPT-HtmlTreeItem");
        var x = event.clientX;
        var y = event.clientY;
        for(var i = 0; i < children.length; i++) {
            var child = children.get(i);
            var offset = child.getBoundingClientRect();
            if(offset.top <= y && y <= offset.bottom) {
                item = $m(child);
            }
        }
        return item;
    };
    HtmlTreeView.select = function select(item, adjustFocus) {
        if (typeof adjustFocus === "undefined") { adjustFocus = true; }
        var rootItem = item.closest(".BPT-HtmlTree");
        var containerItem = item.closest(".BPT-HtmlTree-Container");
        var selectedElement = rootItem.find(".BPT-HtmlTreeItem-Selected");
        HtmlTreeView._htmlTreeViewDragDrop.removeDraggable(rootItem, selectedElement);
        HtmlTreeView._htmlTreeViewDragDrop.removeDroppable(rootItem);
        selectedElement.removeClass("BPT-HtmlTreeItem-Selected");
        var isShowAllLink = selectedElement.hasClass("BPT-HtmlTree-ChildCollection-ShowAll");
        if(isShowAllLink) {
            selectedElement.removeAttr("tabindex");
        } else {
            selectedElement.children(".BPT-HtmlTreeItem-Header").removeAttr("tabindex");
        }
        item.addClass("BPT-HtmlTreeItem-Selected");
        HtmlTreeView.focusSelected(adjustFocus);
        isShowAllLink = item.hasClass("BPT-HtmlTree-ChildCollection-ShowAll");
        var selectCallback = item.data("selectCallback") || item.parent().data("selectCallback");
        if(selectCallback) {
            selectCallback(item, item.attr("data-id"), item.attr("data-tag"));
        }
        if(!isShowAllLink && HtmlTreeView._htmlTreeViewDragDrop.canDrag(item.attr("data-tag"))) {
            HtmlTreeView._htmlTreeViewDragDrop.addDraggable(rootItem, item);
        }
        return item;
    };
    HtmlTreeView.clear = function clear(item) {
        var selectedChild = item.children().find(".BPT-HtmlTreeItem-Selected");
        if(selectedChild.length > 0) {
            HtmlTreeView.select(item);
        }
        item.children(".BPT-HtmlTree-ChildCollection").remove();
        if(item.hasClass("BPT-HtmlTree-Container")) {
            item.removeAttr("tabindex");
        }
        return item;
    };
    HtmlTreeView.getTextContent = function getTextContent(element) {
        if(element && element.firstChild) {
            return element.firstChild.nodeValue;
        }
        return "";
    };
    return HtmlTreeView;
})();
//@ sourceMappingURL=htmlTreeView.js.map

// htmlTreeViewDragDrop.ts
var HtmlTreeViewDragDrop = (function () {
    function HtmlTreeViewDragDrop() { }
    HtmlTreeViewDragDrop.DropAction = {
        Unknown: '',
        BeforeSibling: 'before sibling',
        AfterSibling: 'after sibling',
        FirstChild: 'first child',
        LastChild: 'last child'
    };
    HtmlTreeViewDragDrop._autoCollapseOnDragStart = false;
    HtmlTreeViewDragDrop._collapsedClass = 'BPT-HtmlTreeItem-Collapsed';
    HtmlTreeViewDragDrop._dragClass = 'BPT-HtmlTreeItem-Drag';
    HtmlTreeViewDragDrop._draggableClass = 'BPT-HtmlTreeItem-Draggable';
    HtmlTreeViewDragDrop._dropAfterClass = 'BPT-HtmlTreeItem-DropAfter';
    HtmlTreeViewDragDrop._dropBeforeClass = 'BPT-HtmlTreeItem-DropBefore';
    HtmlTreeViewDragDrop._dropHereAfterClass = 'BPT-HtmlTreeItem-DoDropHereAfter';
    HtmlTreeViewDragDrop._dropHereBeforeClass = 'BPT-HtmlTreeItem-DoDropHereBefore';
    HtmlTreeViewDragDrop._expandedClass = 'BPT-HtmlTreeItem-Expanded';
    HtmlTreeViewDragDrop._expandIconClass = 'BPT-HtmlTreeItem-ExpandIcon';
    HtmlTreeViewDragDrop._footerClass = 'BPT-HtmlTreeItem-Footer';
    HtmlTreeViewDragDrop._headerClass = 'BPT-HtmlTreeItem-Header';
    HtmlTreeViewDragDrop._hiddenRootClass = 'BPT-HtmlTreeItem-HiddenRoot';
    HtmlTreeViewDragDrop._hoverClass = 'BPT-HtmlTreeItem-Hover';
    HtmlTreeViewDragDrop._dragSelector = '.BPT-HtmlTreeItem-Drag';
    HtmlTreeViewDragDrop._dropAfterSelector = '.BPT-HtmlTreeItem-DropAfter';
    HtmlTreeViewDragDrop._dropBeforeSelector = '.BPT-HtmlTreeItem-DropBefore';
    HtmlTreeViewDragDrop._dropHereAfterSelector = '.BPT-HtmlTreeItem-DoDropHereAfter';
    HtmlTreeViewDragDrop._dropHereBeforeSelector = '.BPT-HtmlTreeItem-DoDropHereBefore';
    HtmlTreeViewDragDrop._footerSelector = '.BPT-HtmlTreeItem-Footer';
    HtmlTreeViewDragDrop._headerFooterSelector = '.BPT-HtmlTreeItem-Footer,.BPT-HtmlTreeItem-Header';
    HtmlTreeViewDragDrop._headerSelector = '.BPT-HtmlTreeItem-Header';
    HtmlTreeViewDragDrop._hiddenRootSelector = '.BPT-HtmlTreeItem-HiddenRoot';
    HtmlTreeViewDragDrop._hoverSelector = '.BPT-HtmlTreeItem-Hover';
    HtmlTreeViewDragDrop._itemSelector = '.BPT-HtmlTreeItem';
    HtmlTreeViewDragDrop._scrollContainerSelector = '.BPT-HtmlTree-ScrollContainer';
    HtmlTreeViewDragDrop._treeSelector = '.BPT-HtmlTree';
    HtmlTreeViewDragDrop._autoscrollPixelsPerSecond = 30;
    HtmlTreeViewDragDrop._autoscrollAcceleration = 5;
    HtmlTreeViewDragDrop._lastTimeStamp = 0;
    HtmlTreeViewDragDrop._autoexpandDisclosureTriangleMillisecondDelay = 500;
    HtmlTreeViewDragDrop._autoexpandNonExpandableMillisecondDelay = 1000;
    HtmlTreeViewDragDrop._autoexpandPixelDrift = 2;
    HtmlTreeViewDragDrop._lastExpandIcon = undefined;
    HtmlTreeViewDragDrop.init = function init(proxy, doc, htmlTreeView, supportsMutation, traceWriter) {
        HtmlTreeViewDragDrop._proxy = proxy;
        HtmlTreeViewDragDrop._document = doc;
        HtmlTreeViewDragDrop._htmlTreeView = htmlTreeView;
        HtmlTreeViewDragDrop._supportsMutation = supportsMutation;
        HtmlTreeViewDragDrop._traceWriter = traceWriter;
    };
    HtmlTreeViewDragDrop.doDragStart = function doDragStart(event) {
        event.stopPropagation();
        if(event.srcElement.tagName === 'TEXTAREA' || event.srcElement.tagName === 'INPUT') {
            event.preventDefault();
            return;
        }
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData('Text', '');
        var item = $m(this);
        if(HtmlTreeViewDragDrop._autoCollapseOnDragStart) {
            if(HtmlTreeViewDragDrop._htmlTreeView.isExpanded(item)) {
                HtmlTreeViewDragDrop._htmlTreeView.toggle(item);
            }
        }
        var rootItem = item.closest(HtmlTreeViewDragDrop._treeSelector);
        HtmlTreeViewDragDrop.addDroppable(rootItem, item);
        var dragItem = rootItem.find(HtmlTreeViewDragDrop._dragSelector);
        if(dragItem.get(0) !== item.get(0)) {
            throw 'Bad invariance in doDragStart: dragItem.get(0) !== item.get(0)';
        }
        HtmlTreeViewDragDrop._lastTimeStamp = event.timeStamp;
    };
    HtmlTreeViewDragDrop.doDrag = function doDrag(event) {
        var scrollContainerItem = $m(this).closest(HtmlTreeViewDragDrop._scrollContainerSelector);
        if(scrollContainerItem.length !== 1) {
            return;
        }
        var millisecondDelta = event.timeStamp - HtmlTreeViewDragDrop._lastTimeStamp;
        var scrollContainer = scrollContainerItem.get(0);
        var above = HtmlTreeViewDragDrop.calcAbove(event, scrollContainer);
        var below = HtmlTreeViewDragDrop.calcBelow(event, scrollContainer);
        var step = HtmlTreeViewDragDrop._autoscrollPixelsPerSecond;
        var landing = 10;
        if(above) {
            if(above > landing) {
                step += (above - landing) * HtmlTreeViewDragDrop._autoscrollAcceleration;
            }
            step = Math.ceil(step * millisecondDelta / 1000);
            if(step > scrollContainer.scrollTop) {
                step = scrollContainer.scrollTop;
            }
            if(step) {
                scrollContainer.scrollTop -= step;
            }
        } else if(below) {
            if(below > landing) {
                step += (below - landing) * HtmlTreeViewDragDrop._autoscrollAcceleration;
            }
            step = Math.ceil(step * millisecondDelta / 1000);
            if((step + scrollContainer.scrollTop + scrollContainer.offsetHeight) > scrollContainer.scrollHeight) {
                step = scrollContainer.scrollHeight - scrollContainer.scrollTop - scrollContainer.offsetHeight;
            }
            if(step) {
                scrollContainer.scrollTop += step;
            }
        }
        HtmlTreeViewDragDrop._lastTimeStamp = event.timeStamp;
    };
    HtmlTreeViewDragDrop.calcAbove = function calcAbove(event, element) {
        if(!event || !element) {
            return NaN;
        }
        var delta = element.offsetTop - event.clientY;
        if(delta < 0) {
            delta = 0;
        }
        return delta;
    };
    HtmlTreeViewDragDrop.calcBelow = function calcBelow(event, element) {
        if(!event || !element) {
            return NaN;
        }
        var delta = event.clientY - element.offsetHeight;
        if(delta < 0) {
            delta = 0;
        }
        return delta;
    };
    HtmlTreeViewDragDrop.proxyReparent = function proxyReparent(dragFromDataId, dropTargetDataId, dropAction, postOpCallback) {
        HtmlTreeViewDragDrop._proxy.callRemote("reparent", [
            dragFromDataId, 
            dropTargetDataId, 
            dropAction
        ], postOpCallback);
    };
    HtmlTreeViewDragDrop._eventCallback = {
    };
    HtmlTreeViewDragDrop.registerEventCallback = function registerEventCallback(event, callback, mark) {
        if(!HtmlTreeViewDragDrop._eventCallback.hasOwnProperty(event)) {
            HtmlTreeViewDragDrop._eventCallback[event] = [];
        }
        HtmlTreeViewDragDrop._eventCallback[event].push({
            callback: callback,
            mark: mark
        });
        return true;
    };
    HtmlTreeViewDragDrop.unregisterEventCallback = function unregisterEventCallback(event, callback) {
        if(!HtmlTreeViewDragDrop._eventCallback.hasOwnProperty(event)) {
            return false;
        }
        var arr = HtmlTreeViewDragDrop._eventCallback[event];
        var len = arr.length;
        for(var i = 0; i < len; i++) {
            if(arr[i].callback === callback) {
                arr.splice(i, 1);
                if(HtmlTreeViewDragDrop._eventCallback[event].length === 0) {
                    delete HtmlTreeViewDragDrop._eventCallback[event];
                }
                return true;
            }
        }
        return false;
    };
    HtmlTreeViewDragDrop.raise = function raise(event, arg) {
        var count = 0;
        if(!HtmlTreeViewDragDrop._eventCallback.hasOwnProperty(event)) {
            return count;
        }
        var arr = HtmlTreeViewDragDrop._eventCallback[event].slice(0);
        var len = arr.length;
        for(var i = 0; i < len; i++) {
            arr[i].callback(event, arr[i].mark, arg);
        }
        return count;
    };
    HtmlTreeViewDragDrop.doDragEnd = function doDragEnd(event) {
        var dragFromItem = $m(this);
        var rootItem = dragFromItem.closest(HtmlTreeViewDragDrop._treeSelector);
        if(event.dataTransfer.dropEffect === 'none') {
            HtmlTreeViewDragDrop.raise('drag', 'cancel');
            HtmlTreeViewDragDrop.removeDroppable(rootItem);
            return;
        }
        if(HtmlTreeViewDragDrop._traceWriter) {
            HtmlTreeViewDragDrop._traceWriter.raiseEvent(Common.TraceEvents.Dom_DragDrop_Start);
        }
        var before = rootItem.find(HtmlTreeViewDragDrop._dropHereBeforeSelector);
        var after = rootItem.find(HtmlTreeViewDragDrop._dropHereAfterSelector);
        var dropTargetItem;
        var dropAction = HtmlTreeViewDragDrop.DropAction.Unknown;
        if(before.length === 1) {
            dropTargetItem = before.parent();
            if(before.hasClass(HtmlTreeViewDragDrop._headerClass)) {
                dropAction = HtmlTreeViewDragDrop.DropAction.BeforeSibling;
            } else {
                if(HtmlTreeViewDragDrop._htmlTreeView.isExpanded(dropTargetItem)) {
                    dropAction = HtmlTreeViewDragDrop.DropAction.LastChild;
                } else {
                    dropAction = HtmlTreeViewDragDrop.DropAction.BeforeSibling;
                }
            }
        } else if(after.length === 1) {
            dropTargetItem = after.parent();
            if(after.hasClass(HtmlTreeViewDragDrop._footerClass)) {
                dropAction = HtmlTreeViewDragDrop.DropAction.AfterSibling;
            } else if(HtmlTreeViewDragDrop._htmlTreeView.isExpanded(dropTargetItem)) {
                dropAction = HtmlTreeViewDragDrop.DropAction.FirstChild;
            } else {
                dropAction = HtmlTreeViewDragDrop.DropAction.AfterSibling;
            }
        } else {
            HtmlTreeViewDragDrop.raise('drag', 'cancel');
            HtmlTreeViewDragDrop.removeDroppable(rootItem);
            return;
        }
        HtmlTreeViewDragDrop.removeDroppable(rootItem);
        if(dropAction && dropTargetItem && dropTargetItem.length === 1) {
            var dragFromId = dragFromItem.attr('data-id');
            var dropTargetId = dropTargetItem.attr('data-id');
            if(dragFromId && dropTargetId) {
                if(HtmlTreeViewDragDrop._htmlTreeView.isExpanded(dragFromItem)) {
                    HtmlTreeViewDragDrop._htmlTreeView.toggle(dragFromItem);
                }
                HtmlTreeViewDragDrop.proxyReparent(dragFromId, dropTargetId, dropAction, function () {
                    if(HtmlTreeViewDragDrop._supportsMutation()) {
                        var millisecondDelay = 1000 / 4;
                        window.setTimeout(function () {
                            HtmlTreeViewDragDrop.selectBy(dropTargetId, dropAction);
                        }, millisecondDelay);
                    } else {
                        var targetParents = dropTargetItem.parents(HtmlTreeViewDragDrop._itemSelector).not(HtmlTreeViewDragDrop._hiddenRootSelector);
                        var fromParents = dragFromItem.parents(HtmlTreeViewDragDrop._itemSelector).not(HtmlTreeViewDragDrop._hiddenRootSelector);
                        var targetParentChain = [];
                        var fromParentChain = [];
                        targetParents.each(function (i, e) {
                            targetParentChain[(targetParents.length - 1) - i] = e.getAttribute('data-id');
                        });
                        fromParents.each(function (i, e) {
                            fromParentChain[(fromParents.length - 1) - i] = e.getAttribute('data-id');
                        });
                        if(dropAction !== HtmlTreeViewDragDrop.DropAction.BeforeSibling && dropAction !== HtmlTreeViewDragDrop.DropAction.AfterSibling) {
                            targetParentChain.push(dropTargetItem.attr('data-id'));
                        }
                        var closestCommonAncestor;
                        for(var i = 0; i < targetParentChain.length && i < fromParentChain.length; i++) {
                            if(targetParentChain[i] !== fromParentChain[i]) {
                                break;
                            }
                            closestCommonAncestor = targetParentChain[i];
                        }
                        var root = $m('[data-id=' + closestCommonAncestor + ']');
                        HtmlTreeView.toggle(root);
                        HtmlTreeView.expandElementChains([
                            targetParentChain, 
                            fromParentChain
                        ], function () {
                            HtmlTreeViewDragDrop.selectBy(dropTargetId, dropAction);
                        });
                    }
                });
            }
        }
        HtmlTreeViewDragDrop._lastExpandIcon = undefined;
        HtmlTreeViewDragDrop.raise('drag', 'complete');
        if(HtmlTreeViewDragDrop._traceWriter) {
            HtmlTreeViewDragDrop._traceWriter.raiseEvent(Common.TraceEvents.Dom_DragDrop_Stop);
        }
    };
    HtmlTreeViewDragDrop.selectBy = function selectBy(nearId, dropAction) {
        var item;
        if(dropAction === HtmlTreeViewDragDrop.DropAction.FirstChild) {
            item = $m('div.BPT-HtmlTreeItem[data-id="' + nearId + '"] > div.BPT-HtmlTree-ChildCollection > div.BPT-HtmlTreeItem:first-child');
        } else if(dropAction === HtmlTreeViewDragDrop.DropAction.LastChild) {
            item = $m('div.BPT-HtmlTreeItem[data-id="' + nearId + '"] > div.BPT-HtmlTree-ChildCollection > div.BPT-HtmlTreeItem:last-child');
        } else if(dropAction === HtmlTreeViewDragDrop.DropAction.BeforeSibling) {
            var nearElement = $m(HtmlTreeViewDragDrop._itemSelector + '[data-id="' + nearId + '"]').get(0);
            if(nearElement && nearElement.previousSibling) {
                item = $m(nearElement.previousSibling);
            }
        } else if(dropAction === HtmlTreeViewDragDrop.DropAction.AfterSibling) {
            item = $m(HtmlTreeViewDragDrop._itemSelector + '[data-id="' + nearId + '"] + div.BPT-HtmlTreeItem');
        }
        if(item && item.length === 1) {
            HtmlTreeViewDragDrop._htmlTreeView.select(item);
        }
    };
    HtmlTreeViewDragDrop.canDrag = function canDrag(tagLowerCase) {
        return [
            "html", 
            "head", 
            "body", 
            "script", 
            "noscript", 
            "#doctype"
        ].indexOf(tagLowerCase) < 0;
    };
    HtmlTreeViewDragDrop.addDraggable = function addDraggable(rootItem, item) {
        var children = item.children('.BPT-HtmlTreeItem-Header');
        children.attr('draggable', 'true');
        for(var i = 0, len = item.length; i < len; i++) {
            var element = item.get(i);
            if(element) {
                if(element.classList) {
                    element.classList.add(HtmlTreeViewDragDrop._draggableClass);
                }
                if(element.addEventListener) {
                    element.addEventListener('dragstart', HtmlTreeViewDragDrop.doDragStart, false);
                    element.addEventListener('drag', HtmlTreeViewDragDrop.doDrag, false);
                    element.addEventListener('dragend', HtmlTreeViewDragDrop.doDragEnd, false);
                }
            }
        }
        var rootTarget = rootItem.get(0);
        if(rootTarget) {
            rootTarget.addEventListener('dragenter', HtmlTreeViewDragDrop.doDropTargetEnter, false);
            rootTarget.addEventListener('dragover', HtmlTreeViewDragDrop.doDropTargetOver, false);
            rootTarget.addEventListener('dragleave', HtmlTreeViewDragDrop.doDropTargetLeave, false);
            rootTarget.addEventListener('drop', HtmlTreeViewDragDrop.doDropTargetDrop, false);
        }
    };
    HtmlTreeViewDragDrop.removeDraggable = function removeDraggable(rootItem, item) {
        var children = item.children('.BPT-HtmlTreeItem-Header');
        children.attr('draggable', 'false');
        for(var i = 0, len = item.length; i < len; i++) {
            var element = item.get(i);
            if(element) {
                if(element.classList) {
                    element.classList.remove(HtmlTreeViewDragDrop._draggableClass);
                }
                if(element.removeEventListener) {
                    element.removeEventListener('dragstart', HtmlTreeViewDragDrop.doDragStart, false);
                    element.removeEventListener('drag', HtmlTreeViewDragDrop.doDrag, false);
                    element.removeEventListener('dragend', HtmlTreeViewDragDrop.doDragEnd, false);
                }
            }
        }
        if(rootItem.length > 0) {
            var rootTarget = rootItem.get(0);
            rootTarget.removeEventListener('dragenter', HtmlTreeViewDragDrop.doDropTargetEnter, false);
            rootTarget.removeEventListener('dragover', HtmlTreeViewDragDrop.doDropTargetOver, false);
            rootTarget.removeEventListener('dragleave', HtmlTreeViewDragDrop.doDropTargetLeave, false);
            rootTarget.removeEventListener('drop', HtmlTreeViewDragDrop.doDropTargetDrop, false);
        }
    };
    HtmlTreeViewDragDrop.getHoverElement = function getHoverElement(x, y) {
        if(typeof x === 'number' && typeof y === 'number') {
            return (HtmlTreeViewDragDrop._document.elementFromPoint(x, y));
        }
        return undefined;
    };
    HtmlTreeViewDragDrop.getHoverHeaderFooterElement = function getHoverHeaderFooterElement(x, y) {
        if(typeof x === 'number' && typeof y === 'number') {
            var headerFooter = $m(HtmlTreeViewDragDrop._document.elementFromPoint(x, y)).closest(HtmlTreeViewDragDrop._headerFooterSelector);
            var element = headerFooter.get(0);
            if(element) {
                var parent = element.parentNode;
                if(parent && !parent.classList.contains(HtmlTreeViewDragDrop._hiddenRootClass)) {
                    return element;
                }
            }
        }
        return undefined;
    };
    HtmlTreeViewDragDrop.markHover = function markHover(lastHoverItem, currentHoverElement) {
        if(currentHoverElement) {
            currentHoverElement.classList.add(HtmlTreeViewDragDrop._hoverClass);
        }
        for(var i = 0, len = lastHoverItem.length; i < len; i++) {
            var hoverElement = lastHoverItem.get(i);
            if(hoverElement !== currentHoverElement) {
                hoverElement.classList.remove(HtmlTreeViewDragDrop._hoverClass);
            }
        }
        return currentHoverElement ? true : false;
    };
    HtmlTreeViewDragDrop.nearby = function nearby(a, b, drift) {
        if(b + drift < a || b - drift > a) {
            return false;
        }
        return true;
    };
    HtmlTreeViewDragDrop.autoExpand = function autoExpand(event) {
        HtmlTreeViewDragDrop.autoExpandUpdate(event) || HtmlTreeViewDragDrop.autoExpandIcon(event) || HtmlTreeViewDragDrop.autoExpandNonExpandable(event);
    };
    HtmlTreeViewDragDrop.autoExpandUpdate = function autoExpandUpdate(event) {
        var nearby = HtmlTreeViewDragDrop.nearby;
        var element = HtmlTreeViewDragDrop.getHoverElement(event.clientX, event.clientY);
        if(!HtmlTreeViewDragDrop._lastExpandIcon || HtmlTreeViewDragDrop._lastExpandIcon.element !== element) {
            HtmlTreeViewDragDrop._lastExpandIcon = {
                element: element,
                timeStamp: event.timeStamp,
                clientX: event.clientX,
                clientY: event.clientY
            };
            return true;
        }
        if(!nearby(event.clientX, HtmlTreeViewDragDrop._lastExpandIcon.clientX, HtmlTreeViewDragDrop._autoexpandPixelDrift) || !nearby(event.clientY, HtmlTreeViewDragDrop._lastExpandIcon.clientY, HtmlTreeViewDragDrop._autoexpandPixelDrift)) {
            HtmlTreeViewDragDrop._lastExpandIcon = {
                element: element,
                timeStamp: event.timeStamp,
                clientX: event.clientX,
                clientY: event.clientY
            };
            return true;
        }
        return false;
    };
    HtmlTreeViewDragDrop.autoExpandIcon = function autoExpandIcon(event) {
        if((event.timeStamp - HtmlTreeViewDragDrop._lastExpandIcon.timeStamp) < HtmlTreeViewDragDrop._autoexpandDisclosureTriangleMillisecondDelay) {
            return false;
        }
        var element = HtmlTreeViewDragDrop.getHoverElement(event.clientX, event.clientY);
        if(!element || !element.classList.contains(HtmlTreeViewDragDrop._expandIconClass)) {
            return false;
        }
        var htmlTreeElement = element.parentNode;
        if(htmlTreeElement && htmlTreeElement.classList.contains(HtmlTreeViewDragDrop._collapsedClass) && ($m(htmlTreeElement).children(HtmlTreeViewDragDrop._headerSelector).hasClass(HtmlTreeViewDragDrop._dropBeforeClass) || $m(htmlTreeElement).children(HtmlTreeViewDragDrop._headerSelector).hasClass(HtmlTreeViewDragDrop._dropAfterClass))) {
            HtmlTreeViewDragDrop._lastExpandIcon = undefined;
            var rootItem = $m(htmlTreeElement).closest(HtmlTreeViewDragDrop._treeSelector);
            var dragItem = rootItem.find(HtmlTreeViewDragDrop._dragSelector);
            HtmlTreeViewDragDrop.removeDroppable(rootItem);
            HtmlTreeViewDragDrop._htmlTreeView.toggle($m(htmlTreeElement), function () {
                HtmlTreeViewDragDrop.addDroppable(rootItem, dragItem);
            });
            return true;
        }
        return false;
    };
    HtmlTreeViewDragDrop.autoExpandNonExpandable = function autoExpandNonExpandable(event) {
        if((event.timeStamp - HtmlTreeViewDragDrop._lastExpandIcon.timeStamp) < HtmlTreeViewDragDrop._autoexpandNonExpandableMillisecondDelay) {
            return false;
        }
        var element = HtmlTreeViewDragDrop.getHoverElement(event.clientX, event.clientY);
        if(!element) {
            return false;
        }
        var htmlTreeItem = $m(element).closest(HtmlTreeViewDragDrop._itemSelector);
        if(htmlTreeItem.length !== 1 || htmlTreeItem.hasClass(HtmlTreeViewDragDrop._collapsedClass) || htmlTreeItem.hasClass(HtmlTreeViewDragDrop._expandedClass) || !htmlTreeItem.attr('data-tag')) {
            return false;
        }
        if(htmlTreeItem.children(HtmlTreeViewDragDrop._headerSelector).hasClass(HtmlTreeViewDragDrop._dropBeforeClass) || htmlTreeItem.children(HtmlTreeViewDragDrop._headerSelector).hasClass(HtmlTreeViewDragDrop._dropAfterClass)) {
            HtmlTreeViewDragDrop._lastExpandIcon = undefined;
            var rootItem = htmlTreeItem.closest(HtmlTreeViewDragDrop._treeSelector);
            var dragItem = rootItem.find(HtmlTreeViewDragDrop._dragSelector);
            HtmlTreeViewDragDrop.removeDroppable(rootItem);
            HtmlTreeViewDragDrop._htmlTreeView.changeExpandableState(htmlTreeItem, true);
            HtmlTreeViewDragDrop._htmlTreeView.toggle(htmlTreeItem, function () {
                HtmlTreeViewDragDrop.addDroppable(rootItem, dragItem);
            });
            return true;
        }
        return false;
    };
    HtmlTreeViewDragDrop.doDropTargetEnter = function doDropTargetEnter(event) {
        var rootElement = event.currentTarget;
        var rootItem = $m(rootElement);
        var lastHoverItem = rootItem.find(HtmlTreeViewDragDrop._hoverSelector);
        var nowHoverItem = HtmlTreeViewDragDrop.getHoverHeaderFooterElement(event.clientX, event.clientY);
        HtmlTreeViewDragDrop.markHover(lastHoverItem, nowHoverItem);
        event.dataTransfer.dropEffect = 'move';
        event.preventDefault();
        event.stopPropagation();
    };
    HtmlTreeViewDragDrop.doDropTargetOver = function doDropTargetOver(event) {
        var rootElement = event.currentTarget;
        var lastHoverItem = $m(rootElement).find(HtmlTreeViewDragDrop._hoverSelector);
        var nowHoverItem = HtmlTreeViewDragDrop.getHoverHeaderFooterElement(event.clientX, event.clientY);
        HtmlTreeViewDragDrop.markHover(lastHoverItem, nowHoverItem);
        event.dataTransfer.dropEffect = 'move';
        HtmlTreeViewDragDrop.autoExpand(event);
        event.preventDefault();
        event.stopPropagation();
        return false;
    };
    HtmlTreeViewDragDrop.doDropTargetLeave = function doDropTargetLeave(event) {
        var rootElement = event.currentTarget;
        var lastHoverItem = $m(rootElement).find(HtmlTreeViewDragDrop._hoverSelector);
        HtmlTreeViewDragDrop.markHover(lastHoverItem);
        event.preventDefault();
        event.stopPropagation();
    };
    HtmlTreeViewDragDrop.doDropTargetDrop = function doDropTargetDrop(event) {
        var rootElement = event.currentTarget;
        var hoverElement = $m(rootElement).find(HtmlTreeViewDragDrop._hoverSelector);
        if(hoverElement.hasClass(HtmlTreeViewDragDrop._dropAfterClass)) {
            hoverElement.addClass(HtmlTreeViewDragDrop._dropHereAfterClass);
        } else if(hoverElement.hasClass(HtmlTreeViewDragDrop._dropBeforeClass)) {
            hoverElement.addClass(HtmlTreeViewDragDrop._dropHereBeforeClass);
        }
        event.preventDefault();
        event.stopPropagation();
    };
    HtmlTreeViewDragDrop.isParent = function isParent(parent, child) {
        if(!child) {
            return false;
        }
        var node = child.parentNode;
        while(node) {
            if(node === parent) {
                return true;
            }
            node = node.parentNode;
        }
        return false;
    };
    HtmlTreeViewDragDrop.isScopeItem = function isScopeItem(element) {
        var tagLowerCase = element.getAttribute('data-tag');
        return [
            "html", 
            "head", 
            "body", 
            "frame", 
            "iframe", 
            "script", 
            "noscript"
        ].indexOf(tagLowerCase) >= 0;
    };
    HtmlTreeViewDragDrop.findDragScope = function findDragScope(chain) {
        for(var i = 0; i < chain.length; i++) {
            var element = chain.get(i);
            if(HtmlTreeViewDragDrop.isScopeItem(element)) {
                return $m(element);
            }
        }
        return null;
    };
    HtmlTreeViewDragDrop.filterSubDragScope = function filterSubDragScope(dropTargets, dragItem) {
        var result = [];
        if(dropTargets.length > 0) {
            result.push({
                element: dropTargets.get(0),
                open: false
            });
        }
        var i = 1;
        var len = dropTargets.length;
        while(i < len) {
            var element = dropTargets.get(i);
            if(HtmlTreeViewDragDrop.isScopeItem(element)) {
                result.push({
                    element: element,
                    open: false
                });
                i++;
                var skipChildren = $m(element).find(HtmlTreeViewDragDrop._itemSelector);
                var j = 0;
                while(j < skipChildren.length && skipChildren.get(j) === dropTargets.get(i)) {
                    j++;
                    i++;
                }
            } else {
                result.push({
                    element: element,
                    open: true
                });
                i++;
            }
        }
        return result;
    };
    HtmlTreeViewDragDrop.addDroppable = function addDroppable(rootItem, dragItem) {
        if(!rootItem) {
            throw "Bad parameter in addDroppable: !rootItem";
        }
        if(!dragItem) {
            throw "Bad parameter in addDroppable: !dragItem";
        }
        if(dragItem.length !== 1) {
            throw "Bad parameter in addDroppable: dragItem.length !== 1";
        }
        var dragParentChain = dragItem.parents(HtmlTreeViewDragDrop._itemSelector).not(HtmlTreeViewDragDrop._hiddenRootSelector);
        var dragScopeItem = HtmlTreeViewDragDrop.findDragScope(dragParentChain);
        var potentialDropTargets = dragScopeItem ? dragScopeItem.find(HtmlTreeViewDragDrop._itemSelector).not(HtmlTreeViewDragDrop._hiddenRootSelector) : rootItem.find(HtmlTreeViewDragDrop._itemSelector).not(HtmlTreeViewDragDrop._hiddenRootSelector);
        var dropTargets = HtmlTreeViewDragDrop.filterSubDragScope(potentialDropTargets, dragItem);
        var dropBefore = true;
        var dragElement = dragItem.get(0);
        for(var i = 0, len = dropTargets.length; i < len; i++) {
            var possibleDropTarget = dropTargets[i].element;
            var isOpen = dropTargets[i].open;
            var isParentOfDrag = HtmlTreeViewDragDrop.isParent(possibleDropTarget, dragElement);
            var isChildOfDrag = HtmlTreeViewDragDrop.isParent(dragElement, possibleDropTarget);
            var possibleDropTargetItem = $m(possibleDropTarget);
            if(possibleDropTarget === dragElement) {
                dropBefore = false;
                possibleDropTargetItem.addClass(HtmlTreeViewDragDrop._dragClass);
            } else if(isChildOfDrag) {
            } else if(!possibleDropTargetItem.attr('data-id')) {
            } else if(dropBefore) {
                possibleDropTargetItem.children(HtmlTreeViewDragDrop._headerSelector).addClass(HtmlTreeViewDragDrop._dropBeforeClass);
                if(isParentOfDrag) {
                    possibleDropTargetItem.children(HtmlTreeViewDragDrop._footerSelector).addClass(HtmlTreeViewDragDrop._dropAfterClass);
                } else if(isOpen) {
                    possibleDropTargetItem.children(HtmlTreeViewDragDrop._footerSelector).addClass(HtmlTreeViewDragDrop._dropBeforeClass);
                }
            } else {
                if(isOpen || possibleDropTargetItem.hasClass(HtmlTreeViewDragDrop._collapsedClass)) {
                    possibleDropTargetItem.children(HtmlTreeViewDragDrop._headerSelector).addClass(HtmlTreeViewDragDrop._dropAfterClass);
                }
                possibleDropTargetItem.children(HtmlTreeViewDragDrop._footerSelector).addClass(HtmlTreeViewDragDrop._dropAfterClass);
            }
        }
    };
    HtmlTreeViewDragDrop.removeDroppable = function removeDroppable(rootItem) {
        if(!rootItem) {
            throw "Bad parameter in removeDroppable: !rootItem";
        }
        rootItem.find(HtmlTreeViewDragDrop._dragSelector).removeClass(HtmlTreeViewDragDrop._dragClass);
        rootItem.find(HtmlTreeViewDragDrop._dropBeforeSelector).removeClass(HtmlTreeViewDragDrop._dropBeforeClass);
        rootItem.find(HtmlTreeViewDragDrop._dropAfterSelector).removeClass(HtmlTreeViewDragDrop._dropAfterClass);
        rootItem.find(HtmlTreeViewDragDrop._dropHereBeforeSelector).removeClass(HtmlTreeViewDragDrop._dropHereBeforeClass);
        rootItem.find(HtmlTreeViewDragDrop._dropHereAfterSelector).removeClass(HtmlTreeViewDragDrop._dropHereAfterClass);
        rootItem.find(HtmlTreeViewDragDrop._hoverSelector).removeClass(HtmlTreeViewDragDrop._hoverClass);
    };
    return HtmlTreeViewDragDrop;
})();
//@ sourceMappingURL=htmlTreeViewDragDrop.js.map

// m.ts
function $m(arg) {
    if(typeof arg === "string") {
        var matches = arg.match(/<(\w+?)>/);
        if(matches) {
            return new $mList("", document.createElement(matches[1]));
        } else {
            var list;
            list = document.querySelectorAll(arg);
            return new $mList(arg, list);
        }
    }
    return new $mList("", arg);
}
//@ sourceMappingURL=m.js.map

// mList.ts
"use strict";
var $mList = (function () {
    function $mList(selector, nodeListOrNode) {
        this.selector = selector;
        if(nodeListOrNode === null) {
            this._array = [];
        } else if(nodeListOrNode.length !== undefined) {
            this._array = [];
            var nodeList = nodeListOrNode;
            var len = nodeList.length;
            for(var i = 0; i < len; i++) {
                this._array.push(new $mNode(nodeList[i]));
            }
        } else {
            this._array = [
                new $mNode(nodeListOrNode)
            ];
        }
    }
    Object.defineProperty($mList.prototype, "length", {
        get: function () {
            return this._array.length;
        },
        enumerable: true,
        configurable: true
    });
    $mList.domEvents = [
        "click", 
        "dblclick", 
        "mousedown", 
        "mouseup", 
        "mousemove", 
        "mouseover", 
        "mouseout", 
        "contextmenu", 
        "focus", 
        "blur", 
        "focusin", 
        "focusout", 
        "keydown", 
        "keyup", 
        "keypress", 
        "change", 
        "reset", 
        "select", 
        "submit"
    ];
    $mList.prototype.push = function (mNode) {
        this._array.push(mNode);
    };
    $mList.isClassSelector = function isClassSelector(selector) {
        if(selector[0] !== ".") {
            return false;
        }
        if(selector.indexOf(",") !== -1) {
            return false;
        }
        if(selector.indexOf("#") !== -1) {
            return false;
        }
        if(selector.indexOf(">") !== -1) {
            return false;
        }
        if(selector.indexOf(" ") !== -1) {
            return false;
        }
        if(selector.indexOf("[") !== -1) {
            return false;
        }
        return true;
    };
    $mList.prototype.is = function (s) {
        if(s === ":hidden") {
            for(var i = 0; i < this.length; i++) {
                if(!this._array[i].is(":hidden")) {
                    return false;
                }
            }
            return true;
        }
        if(s === ":visible") {
            return !this.is(":hidden");
        }
        throw "$mNode.is(s: string) : bool - can only be called with :hidden or :visible";
    };
    $mList.prototype.scrollTop = function (value) {
        if(this.length === 0) {
            return undefined;
        }
        return this._array[0].scrollTop();
    };
    $mList.prototype.scrollLeft = function (value) {
        if(this.length === 0) {
            return undefined;
        }
        return this._array[0].scrollLeft();
    };
    $mList.prototype.data = function (key, value) {
        if(this.length === 0) {
            return undefined;
        }
        return this._array[0].data(key, value);
    };
    $mList.prototype.attr = function (attributeName, setValue) {
        if(this.length === 0) {
            return undefined;
        }
        if(setValue !== undefined) {
            for(var i = 0; i < this.length; i++) {
                this._array[i].setAttr(attributeName, setValue);
            }
            return this;
        } else {
            return this._array[0].attr(attributeName);
        }
    };
    $mList.prototype.removeAttr = function (attributeName) {
        for(var i = 0; i < this.length; i++) {
            this._array[i].removeAttr(attributeName);
        }
        return this;
    };
    $mList.prototype.matchAttr = function (attributeName, value) {
        var result = new $mList(this.selector + " → matchAttr", null);
        var len = this.length;
        for(var i = 0; i < len; i++) {
            var node = this._array[i];
            if(node.matchAttr(attributeName, value)) {
                result.push(node);
            }
        }
        return result;
    };
    $mList.prototype.addClass = function (className) {
        for(var i = 0; i < this.length; i++) {
            this._array[i].addClass(className);
        }
        return this;
    };
    $mList.prototype.removeClass = function (s) {
        var len = this.length;
        for(var i = 0; i < len; i++) {
            this._array[i].removeClass(s);
        }
        return this;
    };
    $mList.prototype.hasClass = function (className) {
        for(var i = 0; i < this.length; i++) {
            if(this._array[i].hasClass(className)) {
                return true;
            }
        }
        return false;
    };
    $mList.prototype.hide = function () {
        var len = this.length;
        for(var i = 0; i < len; i++) {
            this._array[i].hide();
        }
        return this;
    };
    $mList.prototype.show = function () {
        var len = this.length;
        for(var i = 0; i < len; i++) {
            this._array[i].show();
        }
        return this;
    };
    $mList.prototype.placeholder = function (s) {
        var len = this.length;
        for(var i = 0; i < len; i++) {
            this._array[i].placeholder(s);
        }
        return this;
    };
    $mList.prototype.focus = function () {
        if(this.length >= 1) {
            this._array[0].focus();
        }
        return this;
    };
    $mList.prototype.tooltip = function (s) {
        var len = this.length;
        for(var i = 0; i < len; i++) {
            this._array[i].tooltip(s);
        }
        return this;
    };
    $mList.prototype.text = function (s) {
        if(s === undefined) {
            if(this.length > 0) {
                return this._array[0].text();
            }
            return undefined;
        }
        var len = this.length;
        for(var i = 0; i < len; i++) {
            this._array[i].text(s);
        }
        return this;
    };
    $mList.prototype.html = function (htmlString) {
        if(htmlString === undefined) {
            if(this.length > 0) {
                return this._array[0].html();
            }
            return undefined;
        }
        var len = this.length;
        for(var i = 0; i < len; i++) {
            this._array[i].html(htmlString);
        }
        return this;
    };
    $mList.prototype.each = function (fn) {
        var len = this.length;
        for(var i = 0; i < len; i++) {
            fn.call(this._array[i].get(), i, this._array[i].get());
        }
    };
    $mList.prototype.parent = function (s) {
        if(s !== undefined) {
            if(!$mList.isClassSelector(s)) {
                return undefined;
            }
            s = s.substr(1);
        }
        var result = new $mList(this.selector + " → parent", null);
        var len = this.length;
        for(var i = 0; i < len; i++) {
            var parent = this._array[i].parent(s);
            if(parent) {
                result.push(parent);
            }
        }
        return result;
    };
    $mList.prototype.parents = function (s) {
        if(!$mList.isClassSelector(s)) {
            return undefined;
        }
        s = s.substr(1);
        var result = new $mList(this.selector + " → parents", null);
        var len = this.length;
        for(var i = 0; i < len; i++) {
            var subResult = this._array[i].parents(s);
            if(subResult && subResult.length) {
                for(var j = 0; j < subResult.length; j++) {
                    result.push(subResult[j]);
                }
            }
        }
        return result;
    };
    $mList.prototype.children = function (s) {
        if(s !== undefined) {
            if(!$mList.isClassSelector(s)) {
                return undefined;
            }
            s = s.substr(1);
        }
        var result = new $mList(this.selector + " → children", null);
        var len = this.length;
        for(var i = 0; i < len; i++) {
            var element = this._array[i].get();
            var sibling = element.firstChild;
            while(sibling) {
                if(sibling.nodeType === 1) {
                    var node = new $mNode(sibling);
                    if(s === undefined || node.hasClass(s)) {
                        result.push(node);
                    }
                }
                sibling = sibling.nextSibling;
            }
        }
        return result;
    };
    $mList.prototype.siblings = function (s) {
        if(s !== undefined) {
            if(!$mList.isClassSelector(s)) {
                return undefined;
            }
            s = s.substr(1);
        }
        var result = new $mList(this.selector + " → siblings", null);
        var len = this.length;
        for(var i = 0; i < len; i++) {
            var thisChild = this._array[i].get();
            var element = this._array[i].get().parentNode;
            var sibling = element.firstChild;
            while(sibling) {
                if(sibling.nodeType === 1 && sibling != thisChild) {
                    var node = new $mNode(sibling);
                    if(s === undefined || node.hasClass(s)) {
                        result.push(node);
                    }
                }
                sibling = sibling.nextSibling;
            }
        }
        return result;
    };
    $mList.prototype.next = function (s) {
        if(s !== undefined) {
            if(!$mList.isClassSelector(s)) {
                return undefined;
            }
            s = s.substr(1);
        }
        var result = new $mList(this.selector + " → next", null);
        var len = this.length;
        for(var i = 0; i < len; i++) {
            var child = this._array[i].get().nextSibling;
            while(child) {
                var node = new $mNode(child);
                if(s === undefined || node.hasClass(s)) {
                    result.push(node);
                    return result;
                }
                child = child.nextSibling;
            }
        }
        return result;
    };
    $mList.prototype.prev = function (s) {
        if(s !== undefined) {
            if(!$mList.isClassSelector(s)) {
                return undefined;
            }
            s = s.substr(1);
        }
        var result = new $mList(this.selector + " → prev", null);
        var len = this.length;
        for(var i = 0; i < len; i++) {
            var child = this._array[i].get().previousSibling;
            while(child) {
                var node = new $mNode(child);
                if(s === undefined || node.hasClass(s)) {
                    result.push(node);
                    return result;
                }
                child = child.previousSibling;
            }
        }
        return result;
    };
    $mList.prototype.appendTo = function (item) {
        if(item.length == 1) {
            var len = this.length;
            var parent = item.get(0);
            for(var i = 0; i < len; i++) {
                parent.appendChild(this.get(i));
            }
        }
        return this;
    };
    $mList.prototype.after = function (item) {
        if(item.length > 0) {
            var len = this.length;
            for(var i = 0; i < len; i++) {
                var child = this.get(i);
                var parent = child.parentNode;
                if(child.nextSibling) {
                    for(var j = 0; j < item.length; j++) {
                        parent.insertBefore(item.get(j), child.nextSibling);
                    }
                } else {
                    for(var j = 0; j < item.length; j++) {
                        parent.appendChild(item.get(j));
                    }
                }
            }
        }
        return this;
    };
    $mList.prototype.not = function (s) {
        if(!$mList.isClassSelector(s)) {
            return undefined;
        }
        s = s.substr(1);
        var result = new $mList(this.selector + " → not", null);
        var len = this.length;
        for(var i = 0; i < len; i++) {
            var node = this._array[i];
            if(!node.hasClass(s)) {
                result.push(node);
            }
        }
        return result;
    };
    $mList.prototype.slice = function (start, end) {
        var result = new $mList(this.selector + " → slice", null);
        var len = this.length;
        if(end == undefined || end > len) {
            end = len;
        }
        for(var i = start; i < end; i++) {
            var node = this._array[i];
            result.push(node);
        }
        return result;
    };
    $mList.prototype.closest = function (s) {
        var classes = s.split(/[ ,]+/);
        for(var classIndex = 0; classIndex < classes.length; classIndex++) {
            if(!$mList.isClassSelector(classes[classIndex])) {
                return undefined;
            }
            classes[classIndex] = classes[classIndex].substr(1);
        }
        var result = new $mList(this.selector + " → closest", null);
        var len = this.length;
        for(var i = 0; i < len; i++) {
            var element = this._array[i].closest(classes);
            if(element) {
                result.push(element);
            }
        }
        return result;
    };
    $mList.prototype.find = function (subselector) {
        var result = new $mList(this.selector + " → find", null);
        var len = this.length;
        for(var i = 0; i < len; i++) {
            var element = this._array[i].get();
            var nodeList = element.querySelectorAll(subselector);
            if(nodeList) {
                for(var j = 0, nodeListLen = nodeList.length; j < nodeListLen; j++) {
                    result.push(new $mNode(nodeList[j]));
                }
            }
        }
        return result;
    };
    $mList.prototype.remove = function () {
        var result = new $mList(this.selector + " → remove", null);
        var len = this.length;
        for(var i = 0; i < len; i++) {
            this._array[i].remove();
        }
        return result;
    };
    $mList.prototype.prepend = function (item) {
        if(item.length > 0) {
            var len = this.length;
            for(var i = 0; i < len; i++) {
                for(var j = item.length - 1; j >= 0; j--) {
                    this._array[i].prepend((item)._array[j].get());
                }
            }
        }
        return this;
    };
    $mList.prototype.append = function (item) {
        if(item.length > 0) {
            var len = this.length;
            for(var i = 0; i < len; i++) {
                for(var j = 0; j < item.length; j++) {
                    this._array[i].append((item)._array[j].get());
                }
            }
        }
        return this;
    };
    $mList.prototype.appendText = function (s) {
        var len = this.length;
        for(var i = 0; i < len; i++) {
            var child = (this)._array[i];
            child.append(document.createTextNode(s));
        }
        return this;
    };
    $mList.prototype.replaceWith = function (item) {
        var len = this.length;
        if(len > 0 && item.length == 1) {
            for(var i = 0; i < len; i++) {
                this._array[i].replaceWith((item)._array[0]);
            }
        }
        return this;
    };
    $mList.prototype.select = function () {
        var len = this.length;
        for(var i = 0; i < len; i++) {
            this._array[i].select();
        }
        return this;
    };
    $mList.prototype.val = function (s) {
        var len = this.length;
        if(s !== undefined) {
            for(var i = 0; i < len; i++) {
                this._array[i].val(s);
            }
            return this;
        }
        if(len == 0) {
            return undefined;
        }
        return this._array[0].val(s);
    };
    $mList.prototype.css = function (keyOrMap, value) {
        var len = this.length;
        if(value !== undefined) {
            for(var i = 0; i < len; i++) {
                this._array[i].css(keyOrMap, value);
            }
            return this;
        }
        if(len == 0) {
            return undefined;
        }
        return this._array[0].css(keyOrMap);
    };
    $mList.prototype.click = function () {
        var len = this.length;
        for(var i = 0; i < len; i++) {
            this._array[i].click();
        }
        return this;
    };
    $mList.prototype.dblclick = function () {
        var len = this.length;
        for(var i = 0; i < len; i++) {
            this._array[i].dblclick();
        }
        return this;
    };
    $mList.prototype.changeBinding = function (target, isBind, events, fn, arg) {
        var eventList = events.split(" ");
        var len = this.length;
        for(var i = 0; i < len; i++) {
            for(var j = 0; j < eventList.length; j++) {
                var event = eventList[j];
                if($mList.domEvents.indexOf(event) >= 0) {
                    this._array[i].changeEventBinding(isBind, target, event, fn, arg);
                } else {
                    this._array[i].changeSpecialBinding(isBind, target, event, fn, arg);
                }
            }
        }
        return this;
    };
    $mList.prototype.bindTarget = function (target, events, fn, arg) {
        return this.changeBinding(target, true, events, fn, arg);
    };
    $mList.prototype.bind = function (events, fn, arg) {
        return this.changeBinding(undefined, true, events, fn, arg);
    };
    $mList.prototype.unbind = function (events, fn) {
        return this.changeBinding(undefined, false, events, fn);
    };
    $mList.prototype.trigger = function (events, extra) {
        var eventList = events.split(" ");
        var len = this.length;
        for(var i = 0; i < len; i++) {
            for(var j = 0; j < eventList.length; j++) {
                var event = eventList[j];
                if($mList.domEvents.indexOf(event) >= 0) {
                    this._array[i].triggerEvent(event, extra);
                } else {
                    this._array[i].triggerSpecial(event, extra);
                }
            }
        }
        return this;
    };
    $mList.prototype.get = function (n) {
        if(n < 0) {
            n = n + this.length;
        }
        if(n >= this.length || n < 0) {
            return null;
        }
        return this._array[n].get();
    };
    $mList.prototype.first = function () {
        var result = new $mList(this.selector + " → first", null);
        if(this.length > 0) {
            result.push(this._array[0]);
        }
        return result;
    };
    $mList.prototype.last = function () {
        var result = new $mList(this.selector + " → last", null);
        if(this.length > 0) {
            result.push(this._array[this.length - 1]);
        }
        return result;
    };
    $mList.prototype.position = function () {
        var len = this.length;
        if(len > 0) {
            return this._array[0].position();
        }
        return undefined;
    };
    $mList.prototype.height = function () {
        var len = this.length;
        if(len > 0) {
            return this._array[0].height();
        }
        return undefined;
    };
    $mList.prototype.outerHeight = function (includeMargin) {
        var len = this.length;
        if(len > 0) {
            return this._array[0].outerHeight(includeMargin);
        }
        return undefined;
    };
    $mList.prototype.width = function () {
        var len = this.length;
        if(len > 0) {
            return this._array[0].width();
        }
        return undefined;
    };
    $mList.prototype.outerWidth = function (includeMargin) {
        var len = this.length;
        if(len > 0) {
            return this._array[0].outerWidth(includeMargin);
        }
        return undefined;
    };
    return $mList;
})();
//@ sourceMappingURL=mList.js.map

// mNode.ts
var $mNode = (function () {
    function $mNode(node) {
        this.length = 1;
        this._node = node;
    }
    $mNode.bindingKey = "$BPT$Binding$";
    $mNode.dataKey = "$BPT$QueryData$";
    $mNode.prototype.get = function () {
        return this._node;
    };
    $mNode.prototype.is = function (s) {
        if(!(this._node instanceof HTMLElement)) {
            throw "$mNode.is(s: string) : bool - can only be called on HTML elements";
        }
        var element = this._node;
        if(s === ":hidden") {
            return element.style.display === "none";
        } else if(s === ":visible") {
            return element.style.display !== "none";
        }
        throw "$mNode.is(s: string) : bool - can only be called with :hidden or :visible";
    };
    $mNode.prototype.hide = function () {
        if(!(this._node instanceof HTMLElement) && !(this._node instanceof SVGElement)) {
            throw "$mNode.hide(): IQueryNode - can only be called on HTML or SVG elements";
        }
        var element = this._node;
        element.style.display = "none";
        return this;
    };
    $mNode.prototype.show = function () {
        if(!(this._node instanceof HTMLElement) && !(this._node instanceof SVGElement)) {
            throw "$mNode.show(): IQueryNode - can only be called on HTML or SVG elements";
        }
        var element = this._node;
        element.style.display = "";
        var style = element.ownerDocument.parentWindow.getComputedStyle(element);
        var display = style.display;
        if(display == "none") {
            element.style.display = "block";
        }
        return this;
    };
    $mNode.prototype.tooltip = function (s) {
        if(!(this._node instanceof HTMLElement)) {
            throw "$mNode.tooltip(s: string): IQueryNode - can only be called on HTML elements";
        }
        var element = this._node;
        element.title = s;
        return this;
    };
    $mNode.prototype.placeholder = function (s) {
        if(!(this._node instanceof HTMLInputElement)) {
            throw "$mNode.placeholder(s: string): IQueryNode - can only be called on HTMLInput elements";
        }
        var element = this._node;
        element.placeholder = s;
        return this;
    };
    $mNode.prototype.focus = function () {
        var element = this._node;
        element.focus();
        return this;
    };
    $mNode.prototype.scrollTop = function (value) {
        if(!(this._node instanceof HTMLElement)) {
            throw "$mNode.scrollTop(value?: number): number - can only be called on HTML elements";
        }
        var element = this._node;
        if(value !== undefined) {
            return element.scrollTop;
        }
        element.scrollTop = value;
        return value;
    };
    $mNode.prototype.addClass = function (className) {
        if(!(this._node instanceof HTMLElement)) {
            throw "$mNode.addClass(className: string) - can only be called on HTML elements";
        }
        var element = this._node;
        if(!element.classList.contains(className)) {
            element.classList.add(className);
        }
    };
    $mNode.prototype.removeClass = function (className) {
        if(!(this._node instanceof HTMLElement)) {
            throw "$mNode.removeClass(className: string) - can only be called on HTML elements";
        }
        var element = this._node;
        if(element.classList.contains(className)) {
            element.classList.remove(className);
        }
    };
    $mNode.prototype.hasClass = function (className) {
        if(!(this._node instanceof HTMLElement)) {
            return false;
        }
        var element = this._node;
        return element.classList && element.classList.contains(className);
    };
    $mNode.prototype.scrollLeft = function (value) {
        if(!(this._node instanceof Element)) {
            throw "$mNode.scrollLeft(value?: number): number - can only be called on Elements";
        }
        var element = this._node;
        if(value !== undefined) {
            return element.scrollLeft;
        }
        element.scrollLeft = value;
        return value;
    };
    $mNode.prototype.data = function (key, value) {
        var data = this._node[$mNode.dataKey];
        if(!data) {
            this._node[$mNode.dataKey] = data = {
            };
        }
        if(key === undefined) {
            return data;
        }
        if(value !== undefined) {
            data[key] = value;
        } else {
            return data[key];
        }
        return data;
    };
    $mNode.prototype.attr = function (attributeName) {
        if(!(this._node instanceof Element)) {
            throw "$mNode.attr(attributeName: string): string - can only be called on Elements";
        }
        var element = this._node;
        var result = element[attributeName];
        if(result == undefined) {
            result = element.getAttribute(attributeName);
        }
        return result === null ? undefined : result;
    };
    $mNode.prototype.removeAttr = function (attributeName) {
        if(!(this._node instanceof Element)) {
            throw "$mNode.removeAttr(attributeName: string): string - can only be called on Elements";
        }
        var element = this._node;
        element.removeAttribute(attributeName);
    };
    $mNode.prototype.matchAttr = function (attributeName, value) {
        if(!(this._node instanceof Element)) {
            throw "$mNode.matchAttr(attributeName: string, value: string) - can only be called on Elements";
        }
        var element = this._node;
        return element.getAttribute(attributeName) == value;
    };
    $mNode.prototype.setAttr = function (attributeName, setValue) {
        if(!(this._node instanceof Element)) {
            throw "$mNode.setAttr(attributeName: string, setValue: any): void - can only be called on Elements";
        }
        var element = this._node;
        element.setAttribute(attributeName, setValue);
    };
    $mNode.prototype.parent = function (s) {
        if(!(this._node instanceof HTMLElement)) {
            return undefined;
        }
        var parentNode = this._node.parentNode;
        return s === undefined || parentNode.classList.contains(s) ? new $mNode(parentNode) : undefined;
    };
    $mNode.prototype.parents = function (s) {
        if(!(this._node instanceof HTMLElement)) {
            throw "$mNode.parents(s: string): IQueryNode - can only be called on HTML elements";
        }
        var node = this._node;
        var results = [];
        while(node.parentNode instanceof HTMLElement) {
            var node = node.parentNode;
            if(node.classList.contains(s)) {
                results.push(new $mNode(node));
            }
        }
        return results;
    };
    $mNode.prototype.text = function (s) {
        if(!(this._node instanceof HTMLElement)) {
            throw "$mNode.text(s?: string): string - can only be called on HTML elements";
        }
        var element = this._node;
        if(s === undefined) {
            return element.innerText;
        }
        element.innerText = s;
        return s;
    };
    $mNode.prototype.html = function (htmlString) {
        if(!(this._node instanceof HTMLElement)) {
            throw "$mNode.html(htmlString?: string): string - can only be called on HTML elements";
        }
        var element = this._node;
        if(htmlString === undefined) {
            return element.innerHTML;
        }
        element.innerHTML = htmlString;
        return htmlString;
    };
    $mNode.prototype.remove = function () {
        if(this._node.parentNode) {
            this._node.parentNode.removeChild(this._node);
        }
    };
    $mNode.prototype.prepend = function (node) {
        this._node.insertBefore(node, this._node.firstChild);
    };
    $mNode.prototype.append = function (node) {
        this._node.appendChild(node);
    };
    $mNode.prototype.replaceWith = function (node) {
        var parent = this._node.parentNode;
        if(parent) {
            var nextSibling = this._node.nextSibling;
            parent.removeChild(this._node);
            var replacement = (node)._node;
            if(nextSibling) {
                parent.insertBefore(replacement, nextSibling);
            } else {
                parent.appendChild(replacement);
            }
        }
    };
    $mNode.prototype.select = function () {
        if(!(this._node instanceof HTMLElement)) {
            throw "$mNode.select() - can only be called on HTML elements";
        }
        var element = this._node;
        element.select();
    };
    $mNode.prototype.val = function (s) {
        if(!(this._node instanceof HTMLInputElement)) {
            throw "$mNode.val(): string - can only be called on HTMLInput elements";
        }
        var element = this._node;
        if(s === undefined) {
            var value = element.value;
            if(typeof value === "string") {
                return value.replace(/\r/g, "");
            }
            if(value === undefined || value === null) {
                return "";
            }
            return value;
        }
        element.value = s;
    };
    $mNode.prototype.closest = function (classes) {
        var element = this._node;
        while(element) {
            if(element.classList) {
                for(var i = 0; i < classes.length; i++) {
                    if(element.classList.contains(classes[i])) {
                        return new $mNode(element);
                    }
                }
            }
            element = element.parentNode;
        }
        return undefined;
    };
    $mNode.prototype.css = function (keyOrMap, value) {
        if(keyOrMap && typeof keyOrMap === "object") {
            var map = keyOrMap;
            for(var key in map) {
                this.css(key, map[key]);
            }
        } else {
            var key = keyOrMap;
            var element = this._node;
            if(value !== undefined) {
                element.style[key] = value;
            }
            return element.style ? element.style[key] : undefined;
        }
    };
    $mNode.prototype.click = function () {
        if(!(this._node instanceof HTMLElement)) {
            throw "$mNode.click(): IQueryNode - can only be called on HTML elements";
        }
        var element = this._node;
        element.click();
        return this;
    };
    $mNode.prototype.dblclick = function () {
        if(!(this._node instanceof HTMLElement)) {
            throw "$mNode.dblclick(): IQueryNode - can only be called on HTML elements";
        }
        var element = this._node;
        element.fireEvent("ondblclick");
    };
    $mNode.prototype.changeEventBinding = function (isBind, target, event, fn, arg) {
        var element = this._node;
        var name = "on" + event;
        var oldBinding = element[name];
        var newBinding;
        var currentFuncs = oldBinding && oldBinding.boundFuncList ? oldBinding.boundFuncList : [];
        var index;
        if(isBind) {
            currentFuncs.push(fn);
        } else if(fn) {
            index = currentFuncs.indexOf(fn);
            if(index >= 0) {
                currentFuncs.splice(index, 1);
            }
        } else {
            currentFuncs = [];
        }
        if(currentFuncs.length) {
            if(target === undefined) {
                target = element;
            }
            newBinding = function (e) {
                var i;
                var bubble = true;
                e.target = target;
                for(i = 0; i < currentFuncs.length; i++) {
                    if(currentFuncs[i].call(target, e, arg) == false) {
                        e.preventDefault();
                        e.stopPropagation();
                        bubble = false;
                    }
                }
                return bubble;
            };
            newBinding.boundFuncList = currentFuncs;
        }
        element[name] = newBinding;
        return this;
    };
    $mNode.prototype.triggerEvent = function (event, extra) {
        var element = this._node;
        var trigger = element[event];
        if(trigger) {
            trigger.call(element, {
            }, extra);
        }
        return this;
    };
    $mNode.prototype.changeSpecialBinding = function (isBind, target, event, fn, arg) {
        var element = this._node;
        var key = $mNode.bindingKey + event;
        element[key] = isBind ? fn : undefined;
        return this;
    };
    $mNode.prototype.triggerSpecial = function (event, extra) {
        var element = this._node;
        var key = $mNode.bindingKey + event;
        var trigger = element[key];
        if(trigger) {
            trigger.call(element, {
            }, extra);
        }
        return this;
    };
    $mNode.prototype.position = function () {
        var element = this._node;
        var position = {
            top: element.offsetTop,
            left: element.offsetLeft
        };
        return position;
    };
    $mNode.prototype.height = function () {
        var element = this._node;
        var height = element.getBoundingClientRect().height;
        var compStyle = window.getComputedStyle(element, null);
        height -= parseInt(compStyle.paddingTop, 10);
        height -= parseInt(compStyle.paddingBottom, 10);
        height -= parseInt(compStyle.borderTopWidth, 10);
        height -= parseInt(compStyle.borderBottomWidth, 10);
        return height;
    };
    $mNode.prototype.outerHeight = function (includeMargin) {
        var element = this._node;
        var outerHeight = element.getBoundingClientRect().height;
        if(includeMargin) {
            var compStyle = window.getComputedStyle(element, null);
            outerHeight += parseInt(compStyle.marginTop, 10);
            outerHeight += parseInt(compStyle.marginBottom, 10);
        }
        return outerHeight;
    };
    $mNode.prototype.width = function () {
        var element = this._node;
        var width = element.getBoundingClientRect().width;
        var compStyle = window.getComputedStyle(element, null);
        width -= parseInt(compStyle.paddingLeft, 10);
        width -= parseInt(compStyle.paddingRight, 10);
        width -= parseInt(compStyle.borderLeftWidth, 10);
        width -= parseInt(compStyle.borderRightWidth, 10);
        return width;
    };
    $mNode.prototype.outerWidth = function (includeMargin) {
        var element = this._node;
        var outerWidth = element.getBoundingClientRect().width;
        if(includeMargin) {
            var compStyle = window.getComputedStyle(element, null);
            outerWidth += parseInt(compStyle.marginLeft, 10);
            outerWidth += parseInt(compStyle.marginRight, 10);
        }
        return outerWidth;
    };
    return $mNode;
})();
//@ sourceMappingURL=mNode.js.map

// dataTreeView.ts
var DataTreeView = (function () {
    function DataTreeView() { }
    DataTreeView.dataTreeIndent = 10;
    DataTreeView.dataTreeInitialWidth = 170;
    DataTreeView.dataTreeMinWidth = 80;
    DataTreeView.init = function init(item, initialWidth) {
        if (typeof initialWidth === "undefined") { initialWidth = DataTreeView.dataTreeInitialWidth; }
        var rootElement = $m("<div>").addClass("BPT-DataTree");
        rootElement.attr("data-treeWidth", initialWidth);
        item.append(rootElement);
        var useDarkTheme = toolwindowHelpers.isDarkThemeBackground(rootElement);
        if(useDarkTheme) {
            rootElement.addClass("BPT-Tree-DarkTheme");
        } else {
            rootElement.removeClass("BPT-Tree-DarkTheme");
        }
        if(!rootElement.data("attachedHandlers")) {
            var container = rootElement.parent(".BPT-DataTree-Container");
            container.bind("mousedown", function (event) {
                $m(this).data("mouseActivate", true);
            });
            container.bind("click", function (event) {
                var element = $m(event.target);
                if(!element.hasClass("BPT-DataTreeItem-ChildCollection")) {
                    var row = element.closest(".BPT-DataTreeItem");
                    if(row.length > 0) {
                        if(element.hasClass("BPT-DataTreeItem-ExpandIcon")) {
                            DataTreeView.toggle(row);
                        }
                        DataTreeView.select(row);
                    }
                }
            });
            container.bind("dblclick", function (event) {
                var element = $m(event.target);
                var item = element.closest(".BPT-DataTreeItem, .BPT-DataTreeItem-EditableSection");
                if(item.length > 0) {
                    if(item.hasClass("BPT-DataTreeItem")) {
                        if(item.hasClass("BPT-DataTreeItem-Collapsed") || item.hasClass("BPT-DataTreeItem-Expanded")) {
                            if(!element.hasClass("BPT-DataTreeItem-ExpandIcon")) {
                                DataTreeView.toggle(item);
                            }
                        }
                    } else if(item.hasClass("BPT-DataTreeItem-EditableSection")) {
                        var row = item.parents(".BPT-DataTreeItem").first();
                        if(row.length > 0) {
                            var editCallback = row.data("editCallback");
                            editCallback = (editCallback ? editCallback : row.parent().data("editCallback"));
                            if(editCallback) {
                                editCallback(row, item);
                                event.stopPropagation();
                            }
                        }
                    }
                }
            });
            container.bind("focus", function (event) {
                if(!$m(this).data("mouseActivate")) {
                    var element = $m(this);
                    var selected = DataTreeView.getSelected(element.children(".BPT-DataTree"));
                    if(selected && selected.length === 0) {
                        selected = DataTreeView.select(element.find(".BPT-DataTreeItem").first());
                    }
                    if(selected && selected.length > 0) {
                        var wasScrolled = toolwindowHelpers.scrollIntoView(selected.children(".BPT-DataTreeItem-Header").get(0), selected.closest(".BPT-DataTree-ScrollContainer").get(0));
                        if(wasScrolled) {
                            event.preventDefault();
                            return false;
                        }
                    }
                }
                event.preventDefault();
                $m(this).data("mouseActivate", false);
            });
            container.bind("focusin", function (event) {
                $m(this).addClass("BPT-DataTree-Container-CurrentFocus");
            });
            container.bind("focusout", function (event) {
                $m(this).removeClass("BPT-DataTree-Container-CurrentFocus");
            });
            container.bind("keydown", function (event) {
                var selected;
                if(event.keyCode >= Common.KeyCodes.ARROW_FIRST && event.keyCode <= Common.KeyCodes.ARROW_LAST) {
                    if(document.activeElement instanceof HTMLInputElement) {
                        return;
                    }
                    selected = DataTreeView.getSelected($m(this).children().first());
                    var moveUp = function (toParent) {
                        var newElement = null;
                        var sibling = selected.prev(".BPT-DataTreeItem").last();
                        if(sibling.length > 0 && !toParent) {
                            newElement = sibling.find(".BPT-DataTreeItem").last();
                            if(newElement.length === 0) {
                                newElement = sibling;
                            }
                        } else {
                            newElement = selected.parents(".BPT-DataTreeItem").first();
                        }
                        if(newElement.length > 0) {
                            DataTreeView.select(newElement);
                            toolwindowHelpers.scrollIntoView(newElement.children(".BPT-DataTreeItem-Header").get(0), newElement.closest(".BPT-DataTree-ScrollContainer").get(0));
                            event.preventDefault();
                            return false;
                        }
                    };
                    var moveDown = function () {
                        var newElement = selected.find(".BPT-DataTreeItem").first();
                        newElement = (newElement && newElement.length > 0 ? newElement : selected.next(".BPT-DataTreeItem").first());
                        var searchedParent = selected;
                        while(newElement.length === 0) {
                            searchedParent = searchedParent.parents(".BPT-DataTreeItem");
                            if(searchedParent.length === 0) {
                                break;
                            }
                            newElement = searchedParent.next(".BPT-DataTreeItem").first();
                        }
                        if(newElement.length > 0) {
                            DataTreeView.select(newElement);
                            toolwindowHelpers.scrollIntoView(newElement.children(".BPT-DataTreeItem-Header").get(0), newElement.closest(".BPT-DataTree-ScrollContainer").get(0));
                            event.preventDefault();
                            return false;
                        }
                    };
                    if(selected.length > 0) {
                        switch(event.keyCode) {
                            case Common.KeyCodes.ARROW_LEFT:
                                if(selected.hasClass("BPT-DataTreeItem-Expanded")) {
                                    DataTreeView.toggle(selected);
                                } else {
                                    moveUp(true);
                                }
                                break;
                            case Common.KeyCodes.ARROW_UP:
                                moveUp();
                                break;
                            case Common.KeyCodes.ARROW_RIGHT:
                                if(selected.hasClass("BPT-DataTreeItem-Collapsed")) {
                                    DataTreeView.toggle(selected);
                                } else if(selected.hasClass("BPT-DataTreeItem-Expanded")) {
                                    moveDown();
                                }
                                break;
                            case Common.KeyCodes.ARROW_DOWN:
                                moveDown();
                                break;
                        }
                    }
                    event.preventDefault();
                    return false;
                } else if(event.keyCode === Common.KeyCodes.ENTER || event.keyCode === Common.KeyCodes.SPACE) {
                    var element = $m(this).children(".BPT-DataTree");
                    selected = DataTreeView.getSelected(element).children(".BPT-DataTreeItem-Header");
                    if(selected.length > 0) {
                        var activeElement = document.activeElement;
                        if(activeElement && (activeElement).type !== "text" && (activeElement.className && activeElement.className.indexOf("BPT-FileLink") === -1)) {
                            if(event.keyCode === Common.KeyCodes.ENTER) {
                                var valueNode = selected.find(".BPT-DataTreeItem-Value");
                                var eventData = valueNode.data("events");
                                if(eventData && eventData.dblclick) {
                                    valueNode.triggerHandler("dblclick");
                                    return false;
                                }
                            }
                            var clickable = selected.find("input[type='checkbox']");
                            clickable = (clickable.length > 0 ? clickable : selected.find("a"));
                            if(clickable.length === 0) {
                                var src = $m(event.srcElement);
                                if(src.hasClass("BPT-FileLink")) {
                                    clickable = src;
                                } else {
                                    clickable = selected.find(".BPT-FileLink");
                                    if(clickable.length === 0) {
                                        clickable = DataTreeView.getSelected(element).children(".BPT-FileLink");
                                    }
                                }
                            }
                            if(clickable.length > 0) {
                                clickable.get(0).click();
                                return false;
                            } else if(event.keyCode === Common.KeyCodes.SPACE) {
                                return false;
                            }
                        }
                    }
                } else if(event.keyCode === Common.KeyCodes.TAB && !event.shiftKey) {
                    var tree = $m(this).children(".BPT-DataTree");
                    var link = DataTreeView.getSelected(tree).children(".BPT-DataTreeItem-Header").find(".BPT-FileLink");
                    if(link.length > 0 && document.activeElement !== link.get(0)) {
                        $m(document.body).addClass("showFocus");
                        (link.get(0)).setActive();
                        link.focus();
                        return false;
                    }
                }
            });
            container = null;
            rootElement.data("attachedHandlers", true);
        }
        var divider = $m("<div>").addClass("BPT-DataTree-Divider").css("left", initialWidth + "px");
        divider.bind("mousedown", function (e) {
            var prevCursor = document.body.style.cursor;
            document.body.style.cursor = "w-resize";
            var offsetX = (divider.get(0)).getBoundingClientRect().left;
            var startX = divider.css("pixelLeft");
            divider.addClass("BPT-DataTree-DividerVisible");
            var mouseMoveHandler, mouseUpHandler;
            mouseMoveHandler = function (e) {
                var newWidth = startX + (e.pageX - offsetX);
                if(newWidth < DataTreeView.dataTreeMinWidth) {
                    newWidth = DataTreeView.dataTreeMinWidth;
                }
                divider.css("left", newWidth + "px");
            };
            mouseUpHandler = function () {
                $m(document).unbind("mousemove", mouseMoveHandler);
                $m(document).unbind("mouseup", mouseUpHandler);
                document.body.style.cursor = prevCursor;
                divider.removeClass("BPT-DataTree-DividerVisible");
                var rootElement = divider.parent();
                var treeWidth = parseInt(rootElement.children().first().css("left"), 10);
                rootElement.find(".BPT-DataTreeItem").not(".BPT-DataTreeItem-CollapsibleBlock").each(function () {
                    var element = $m(this);
                    var indent = parseInt(element.attr("data-indent"), 10);
                    element.find(".BPT-DataTreeItem-Header:first-child .BPT-DataTreeItem-Name").css("width", (treeWidth - indent) + "px");
                });
                rootElement.attr("data-treeWidth", treeWidth);
            };
            $m(document).bind("mousemove", mouseMoveHandler);
            $m(document).bind("mouseup", mouseUpHandler);
            e.stopImmediatePropagation();
            e.preventDefault();
        });
        rootElement.append(divider);
        return item;
    };
    DataTreeView.destroy = function destroy(item) {
        if(item.data("attachedHandlers")) {
            item.parent(".BPT-DataTree-Container").unbind(".dataTreeView");
            item.data("attachedHandlers", false);
        }
    };
    DataTreeView.addSingleItem = function addSingleItem(item, id, preName, name, value) {
        var data = {
            uid: id,
            preName: preName,
            name: name,
            value: value,
            hasChildren: false
        };
        var childrenCollection = DataTreeView.addItems(item, [
            data
        ]);
        return childrenCollection.children().last();
    };
    DataTreeView.addItems = function addItems(item, items, toggleCallback, editCallback, selectCallback, stopAutoScroll) {
        var childrenCollection = $m("<span>").addClass("BPT-DataTreeItem-ChildCollection");
        var isDataTree = !(item.hasClass("BPT-DataTreeItem"));
        var indent = isDataTree ? 0 : (item.parents(".BPT-DataTreeItem").length + 1) * DataTreeView.dataTreeIndent;
        var initialWidth = ((isDataTree ? item.children(".BPT-DataTree").attr("data-treeWidth") : item.closest(".BPT-DataTree").attr("data-treeWidth")) - indent) + "px";
        for(var i = 0; i < items.length; i++) {
            var id = items[i].uid;
            var preName = items[i].preName;
            var name = items[i].name;
            var preValue = items[i].preValue;
            var value = items[i].value;
            var isExpandable = items[i].hasChildren;
            var link = items[i].link;
            var blockOpenText = items[i].blockOpenText;
            var blockCloseText = items[i].blockCloseText;
            var blockIsInline = items[i].blockIsInline;
            var tooltip = items[i].alreadyEncodedTooltip;
            var showValue = items[i].showValue !== undefined ? items[i].showValue : true;
            var removeChildOnCollapse = items[i].removeChildOnCollapse !== undefined ? items[i].removeChildOnCollapse : true;
            var collapsibleBlockFooter;
            var collapsibleBlockHeader;
            var nameElement = $m("<span>").addClass("BPT-DataTreeItem-Name");
            if(preName) {
                nameElement.append(preName);
            }
            nameElement.append(name);
            var valueElement;
            if(!blockIsInline || showValue) {
                valueElement = $m("<span>").addClass("BPT-DataTreeItem-Value");
            }
            if(blockIsInline) {
                if(!showValue) {
                    initialWidth = "100%";
                }
                nameElement.css("width", initialWidth);
                if(blockOpenText) {
                    nameElement.append($m("<span>").appendText(blockOpenText));
                }
                if(showValue) {
                    if(preValue) {
                        valueElement.append(preValue);
                    }
                    if(typeof value == "string") {
                        valueElement.appendText(value);
                    } else {
                        valueElement.append(value);
                    }
                    if(blockCloseText) {
                        valueElement.append($m("<span>").appendText(blockCloseText));
                    }
                }
            } else {
                if(blockOpenText && blockCloseText) {
                    collapsibleBlockHeader = $m("<span>").addClass("BPT-DataTreeItem-CollapsedBlockFooter").appendText("..." + blockCloseText);
                    collapsibleBlockFooter = $m("<span>").addClass("BPT-DataTreeItem-BlockFooter").appendText(blockCloseText);
                } else {
                    initialWidth = showValue ? initialWidth : "100%";
                    nameElement.css("width", initialWidth);
                }
                if(collapsibleBlockHeader) {
                    nameElement.append($m("<span>").appendText(blockOpenText));
                    nameElement.append(collapsibleBlockHeader);
                }
                if(preValue) {
                    valueElement.append(preValue);
                }
                if(typeof value == "string") {
                    valueElement.appendText(value);
                } else {
                    valueElement.append(value);
                }
            }
            var expandIcon;
            if(isExpandable) {
                expandIcon = $m("<div>").addClass("BPT-DataTreeItem-ExpandIcon");
            }
            var linkElement = DataTreeView.createLinkDiv(link, "BPT-DataTreeItem-FileLink-Right", false);
            var divElement = $m("<div>").addClass("BPT-DataTreeItem").attr("data-id", id).attr("data-indent", indent);
            if(tooltip) {
                divElement.attr("title", tooltip.replace(/\r\n/g, "&#13;&#10;"));
            }
            if(isExpandable) {
                divElement.addClass("BPT-DataTreeItem-Collapsed");
            }
            if(collapsibleBlockFooter) {
                divElement.addClass("BPT-DataTreeItem-CollapsibleBlock");
            }
            if(removeChildOnCollapse) {
                divElement.addClass("BPT-DataTreeItem-RemoveChildOnCollapse");
            }
            if(expandIcon) {
                divElement.append(expandIcon);
            }
            if(linkElement && collapsibleBlockFooter) {
                divElement.append(linkElement);
            }
            var subDivElement = $m("<div>").addClass("BPT-DataTreeItem-Header").append(nameElement);
            if(valueElement) {
                subDivElement.append(valueElement);
            }
            if(linkElement && !collapsibleBlockFooter) {
                subDivElement.append(linkElement);
            }
            divElement.append(subDivElement);
            if(collapsibleBlockFooter) {
                divElement.append(collapsibleBlockFooter);
            }
            childrenCollection.append(divElement);
        }
        if(toggleCallback || editCallback || selectCallback) {
            childrenCollection.data("toggleCallback", toggleCallback);
            childrenCollection.data("editCallback", editCallback);
            childrenCollection.data("selectCallback", selectCallback);
        }
        var header = (isDataTree ? item.children(".BPT-DataTree") : item.children(".BPT-DataTreeItem-Header"));
        var childHolder = (isDataTree ? header.children(".BPT-DataTreeItem-ChildCollection") : header.siblings(".BPT-DataTreeItem-ChildCollection"));
        if(childHolder.length > 0) {
            if(toggleCallback || editCallback || selectCallback) {
                childrenCollection.children().data(childrenCollection.data());
            }
            childrenCollection.children().appendTo(childHolder);
            childrenCollection = childHolder;
        } else {
            if(isDataTree) {
                header.append(childrenCollection);
            } else {
                header.after(childrenCollection);
            }
        }
        var links = childrenCollection.find(".BPT-DataTreeItem-FileLink-Right");
        for(var linkIndex = 0; linkIndex < links.length; linkIndex++) {
            var link = links.get(linkIndex);
            var width = link.clientWidth + 10;
            if(link.parentNode.className.indexOf("BPT-DataTreeItem-CollapsibleBlock") >= 0) {
                link.nextSibling.style.maxWidth = "calc(100% - " + width + "px)";
            } else {
                link.parentNode.style.minWidth = "calc(100% - 10px)";
            }
        }
        if(!stopAutoScroll) {
            window.setTimeout(function () {
                var child = childrenCollection.children().last();
                var scrollContainer = child.closest(".BPT-DataTree-ScrollContainer").first();
                if(scrollContainer.length > 0) {
                    var x = scrollContainer.scrollLeft;
                    if(toolwindowHelpers.scrollIntoView(child.children(".BPT-DataTreeItem-Header").get(0), scrollContainer.get(0))) {
                        (childrenCollection.get(0)).scrollIntoView(true);
                        scrollContainer.scrollLeft = x;
                    }
                }
            }, 0);
        }
        return childrenCollection;
    };
    DataTreeView.showLoading = function showLoading(item, text) {
        if(!item.hasClass("BPT-DataTreeItem-ShowingLoader")) {
            item.append($m("<div>").addClass("BPT-DataTreeItem BPT-DataTreeItem-Loading").appendText(text));
            item.addClass("BPT-DataTreeItem-ShowingLoader");
        }
        return item;
    };
    DataTreeView.hideLoading = function hideLoading(item) {
        if(item.hasClass("BPT-DataTreeItem-ShowingLoader")) {
            item.removeClass("BPT-DataTreeItem-ShowingLoader");
            item.children(".BPT-DataTreeItem-Loading").remove();
        }
        return item;
    };
    DataTreeView.getChildren = function getChildren(item) {
        if(item.hasClass("BPT-DataTree-Container")) {
            return item.children().first().children(".BPT-DataTreeItem-ChildCollection").children(".BPT-DataTreeItem");
        }
        return item.children(".BPT-DataTreeItem-ChildCollection").children(".BPT-DataTreeItem");
    };
    DataTreeView.getName = function getName(item) {
        var nameNode = item.find("span.BPT-DataTreeItem-Name").first();
        var cssName = nameNode.children(".BPT-HTML-CSS-Name");
        return (cssName.length === 1 ? cssName : nameNode);
    };
    DataTreeView.getValue = function getValue(item) {
        var valueNode = item.find("span.BPT-DataTreeItem-Value").first();
        var cssValue = valueNode.children(".BPT-HTML-CSS-Value");
        return (cssValue.length === 1 ? cssValue : valueNode);
    };
    DataTreeView.isCollapsed = function isCollapsed(item) {
        return item.hasClass("BPT-DataTreeItem-Collapsed");
    };
    DataTreeView.isExpanded = function isExpanded(item) {
        return item.hasClass("BPT-DataTreeItem-Expanded");
    };
    DataTreeView.toggle = function toggle(item, onExpandComplete) {
        var toggleCallback = item.data("toggleCallback");
        toggleCallback = (toggleCallback ? toggleCallback : item.parent().data("toggleCallback"));
        if(toggleCallback) {
            toolwindowHelpers.codeMarker(toolwindowHelpers.codeMarkers.perfBrowserTools_DiagnosticsToolWindowsDataTreeToggleBegin);
            if(item.hasClass("BPT-DataTreeItem-Collapsed")) {
                item.removeClass("BPT-DataTreeItem-Collapsed");
                toggleCallback(true, item, item.attr("data-id"), onExpandComplete);
                item.addClass("BPT-DataTreeItem-Expanded");
            } else {
                item.removeClass("BPT-DataTreeItem-Expanded");
                item.addClass("BPT-DataTreeItem-Collapsed");
                toggleCallback(false, item, item.attr("data-id"));
                if(item.hasClass("BPT-DataTreeItem-RemoveChildOnCollapse")) {
                    item.children(".BPT-DataTreeItem-ChildCollection").remove();
                }
                toolwindowHelpers.codeMarker(toolwindowHelpers.codeMarkers.perfBrowserTools_DiagnosticsToolWindowsDataTreeToggleEnd);
            }
        }
        return item;
    };
    DataTreeView.getSelected = function getSelected(item) {
        if(item.hasClass("BPT-DataTreeItem-Selected")) {
            return item;
        }
        var rootElement = item.closest(".BPT-DataTree");
        rootElement = (rootElement.length > 0 ? rootElement : item);
        return rootElement.find(".BPT-DataTreeItem-Selected").first();
    };
    DataTreeView.select = function select(item) {
        var rootElement = item.closest(".BPT-DataTree");
        rootElement.find(".BPT-DataTreeItem-Selected").removeClass("BPT-DataTreeItem-Selected");
        item.addClass("BPT-DataTreeItem-Selected");
        var activeElement = document.activeElement;
        if(activeElement && activeElement.className && activeElement.className.indexOf("BPT-FileLink") >= 0) {
            var container = rootElement.parent(".BPT-DataTree-Container");
            container.focus();
        }
        var selectCallback = item.data("selectCallback");
        selectCallback = (selectCallback ? selectCallback : item.parent().data("selectCallback"));
        if(selectCallback) {
            selectCallback(item, item.attr("data-id"), item.attr("data-tag"));
        }
        item.trigger("itemSelected");
        return item;
    };
    DataTreeView.clear = function clear(item) {
        item.children(".BPT-DataTreeItem-ChildCollection").remove();
        if(item.hasClass("BPT-DataTree-Container")) {
            item.children().first().children(".BPT-DataTreeItem-ChildCollection").remove();
        }
        return item;
    };
    DataTreeView.removeAndSelect = function removeAndSelect(item) {
        var select = item.prev(".BPT-DataTreeItem");
        select = (select.length > 0 ? select : item.next(".BPT-DataTreeItem"));
        item.remove();
        if(select.length > 0) {
            DataTreeView.select(select);
        }
    };
    DataTreeView.createLinkDiv = function createLinkDiv(link, styles, dontGenerateTooltip) {
        var linkElement;
        if(link && link.url) {
            var url = link.url.replace(/\\"/g, "\"");
            var linkText = toolwindowHelpers.createFileLinkText(link.url, link.line);
            var search = "";
            if(link.search) {
                search = "\"" + link.search.replace(/\\"/g, "\"") + "\"";
            }
            linkText = linkText.replace(/&/g, "&amp;").replace(/>/g, "&gt;").replace(/</g, "&lt;");
            var linkDiv = document.createElement("div");
            linkDiv.innerText = linkText;
            linkElement = $m(linkDiv).addClass("BPT-FileLink");
            linkElement.attr("role", "link");
            var classes = styles.split(" ");
            for(var i = 0; i < classes.length; i++) {
                linkElement.addClass(classes[i]);
            }
            linkElement.attr("data-linkUrl", url);
            if(!dontGenerateTooltip) {
                linkElement.attr("title", linkText);
            }
            if(search) {
                linkElement.attr("data-linkSearch", search);
            }
            if(link.line) {
                linkElement.attr("data-linkLine", link.line);
            }
            if(link.column) {
                linkElement.attr("data-linkCol", link.column);
            }
        }
        return linkElement;
    };
    return DataTreeView;
})();
//@ sourceMappingURL=dataTreeView.js.map

// App.ts
var Common;
(function (Common) {
    var App = (function () {
        function App() { }
        Object.defineProperty(App.prototype, "diagnosticsBridge", {
            get: function () {
                return this._diagnosticsBridge;
            },
            enumerable: true,
            configurable: true
        });
        Object.defineProperty(App.prototype, "hostBridge", {
            get: function () {
                return this._hostBridge;
            },
            enumerable: true,
            configurable: true
        });
        App.prototype.main = function () {
            var externalObj;
            if(window.parent.getExternalObj) {
                externalObj = window.parent.getExternalObj();
            } else if(window.external) {
                externalObj = window.external;
            }
            if(Plugin && (Plugin).F12) {
                this._hostBridge = new Common.IEHostBridge(externalObj);
                this._diagnosticsBridge = new Common.IEDiagnosticsBridge(externalObj);
            } else {
                this._hostBridge = new Common.HostBridge();
                this._diagnosticsBridge = new Common.DiagnosticsBridge();
            }
            if(document.documentMode < 10) {
                this._hostBridge.notifyUnsupportedBrowser(document.documentMode);
                window.navigate("about:blank");
                return;
            }
            this.onStartup();
        };
        App.prototype.onStartup = function () {
        };
        return App;
    })();
    Common.App = App;    
})(Common || (Common = {}));
//@ sourceMappingURL=App.js.map

// range.ts
var Common;
(function (Common) {
    (function (Templating) {
        var Range = (function () {
            function Range(firstIndex, lastIndex, content, isFromComplexBlock, isStart, rangeType) {
                this.firstIndex = firstIndex;
                this.lastIndex = lastIndex;
                this.content = content;
                this.isFromComplexBlock = isFromComplexBlock;
                this.isStart = isStart;
                this.rangeType = rangeType;
            }
            return Range;
        })();
        Templating.Range = Range;        
    })(Common.Templating || (Common.Templating = {}));
    var Templating = Common.Templating;
})(Common || (Common = {}));
//@ sourceMappingURL=range.js.map

// rangeFinder.ts
var Common;
(function (Common) {
    (function (Templating) {
        var RangeFinder = (function () {
            function RangeFinder() { }
            RangeFinder.prototype.RangeFinder = function () {
            };
            RangeFinder.prototype.findRanges = function (text) {
                var result = [];
                if(!text || text.length == 0) {
                    return result;
                }
                result = result.concat(this.internalFindRanges("##forEach(", ")##", text, "forEach", true));
                result = result.concat(this.internalFindRanges("##endForEach##", null, text, "forEach", false));
                result = result.concat(this.internalFindRanges("##if(", ")##", text, "if", true));
                result = result.concat(this.internalFindRanges("##endIf##", null, text, "if", false));
                result = result.concat(this.internalFindRanges("##include(", ")##", text, "include", false));
                result.sort(this.compareRanges);
                result = result.concat(this.findRemainingRanges(text, result));
                result.sort(this.compareRanges);
                return result;
            };
            RangeFinder.prototype.compareRanges = function (a, b) {
                if(a.firstIndex == b.firstIndex) {
                    return 0;
                }
                return a.firstIndex < b.firstIndex ? -1 : 1;
            };
            RangeFinder.prototype.internalFindRanges = function (startsWith, endsWith, textToSearch, rangeType, isStart) {
                var indexStartsWith;
                var minimumIndex = 0;
                var indexEndsWith;
                var results = [];
                var content;
                var lastIndex;
                while(minimumIndex < textToSearch.length) {
                    indexStartsWith = textToSearch.indexOf(startsWith, minimumIndex);
                    indexEndsWith = null;
                    content = null;
                    lastIndex = null;
                    if(indexStartsWith === -1) {
                        return results;
                    }
                    if(endsWith) {
                        minimumIndex = indexStartsWith + startsWith.length + 1;
                        if(minimumIndex >= textToSearch.length) {
                            return results;
                        }
                        indexEndsWith = textToSearch.indexOf(endsWith, minimumIndex);
                        if(indexEndsWith === -1) {
                            return results;
                        }
                        content = textToSearch.substring(indexStartsWith + startsWith.length, indexEndsWith);
                        lastIndex = indexEndsWith + endsWith.length - 1;
                    } else {
                        lastIndex = indexStartsWith + startsWith.length - 1;
                    }
                    results.push(new Templating.Range(indexStartsWith, lastIndex, content, true, isStart, rangeType));
                    minimumIndex = results[results.length - 1].lastIndex + 1;
                }
                return results;
            };
            RangeFinder.prototype.findRemainingRanges = function (text, rangesFound) {
                var result = [];
                if(rangesFound.length === 0) {
                    result.push(new Templating.Range(0, text.length - 1, text, false, false, "text"));
                    return result;
                }
                var startIndex = 0;
                var precedingGapLength;
                for(var i = 0; i < rangesFound.length; i++) {
                    precedingGapLength = rangesFound[i].firstIndex - startIndex;
                    if(precedingGapLength > 0) {
                        result.push(new Templating.Range(startIndex, startIndex + precedingGapLength - 1, text.substring(startIndex, startIndex + precedingGapLength), false, false, "text"));
                    }
                    startIndex = rangesFound[i].lastIndex + 1;
                }
                if(startIndex < text.length - 1) {
                    result.push(new Templating.Range(startIndex, text.length - 1, text.substring(startIndex, text.length), false, false, "text"));
                }
                return result;
            };
            return RangeFinder;
        })();
        Templating.RangeFinder = RangeFinder;        
    })(Common.Templating || (Common.Templating = {}));
    var Templating = Common.Templating;
})(Common || (Common = {}));
//@ sourceMappingURL=rangeFinder.js.map

// block.ts
var Common;
(function (Common) {
    (function (Templating) {
        var Block = (function () {
            function Block() {
                this.blocks = [];
            }
            Block.prototype.addBlock = function (block) {
                this.blocks.push(block);
            };
            Block.prototype.process = function (obj) {
                return "";
            };
            return Block;
        })();
        Templating.Block = Block;        
    })(Common.Templating || (Common.Templating = {}));
    var Templating = Common.Templating;
})(Common || (Common = {}));
//@ sourceMappingURL=block.js.map

// ifBlock.ts
var __extends = this.__extends || function (d, b) {
    function __() { this.constructor = d; }
    __.prototype = b.prototype;
    d.prototype = new __();
};
var Common;
(function (Common) {
    (function (Templating) {
        var IfBlock = (function (_super) {
            __extends(IfBlock, _super);
            function IfBlock(range, text) {
                        _super.call(this);
                this._negate = false;
                this._decisionVariable = range.content;
                if(this._decisionVariable[0] == '!') {
                    this._negate = true;
                    this._decisionVariable = this._decisionVariable.substr(1);
                }
                this.containerType = "if";
            }
            IfBlock.prototype.process = function (obj) {
                var result = "";
                var decisionValue = obj[this._decisionVariable];
                if(typeof decisionValue === "function") {
                    var decisionFunction = decisionValue;
                    decisionValue = decisionFunction.call(obj);
                }
                if(this._negate) {
                    decisionValue = !decisionValue;
                }
                if(decisionValue) {
                    for(var i = 0; i < this.blocks.length; i++) {
                        result = result + this.blocks[i].process(obj);
                    }
                }
                return result;
            };
            return IfBlock;
        })(Templating.Block);
        Templating.IfBlock = IfBlock;        
    })(Common.Templating || (Common.Templating = {}));
    var Templating = Common.Templating;
})(Common || (Common = {}));
//@ sourceMappingURL=ifBlock.js.map

// forEachBlock.ts
var __extends = this.__extends || function (d, b) {
    function __() { this.constructor = d; }
    __.prototype = b.prototype;
    d.prototype = new __();
};
var Common;
(function (Common) {
    (function (Templating) {
        var ForEachBlock = (function (_super) {
            __extends(ForEachBlock, _super);
            function ForEachBlock(range, text) {
                        _super.call(this);
                this._iterationVariable = range.content;
                this.containerType = "forEach";
            }
            ForEachBlock.prototype.process = function (obj) {
                var result = "";
                var collection = obj[this._iterationVariable];
                var i, j;
                for(i = 0; i < collection.length; i++) {
                    var item = collection[i];
                    for(j = 0; j < this.blocks.length; j++) {
                        result = result + this.blocks[j].process(item);
                    }
                }
                return result;
            };
            return ForEachBlock;
        })(Templating.Block);
        Templating.ForEachBlock = ForEachBlock;        
    })(Common.Templating || (Common.Templating = {}));
    var Templating = Common.Templating;
})(Common || (Common = {}));
//@ sourceMappingURL=forEachBlock.js.map

// textBlock.ts
var __extends = this.__extends || function (d, b) {
    function __() { this.constructor = d; }
    __.prototype = b.prototype;
    d.prototype = new __();
};
var Common;
(function (Common) {
    (function (Templating) {
        var TextBlock = (function (_super) {
            __extends(TextBlock, _super);
            function TextBlock(range) {
                        _super.call(this);
                this._text = range.content;
                this.containerType = "text";
            }
            TextBlock._delimiterRegex = /%%[$a-zA-Z_][$a-zA-Z0-9_]*(\.[$a-zA-Z_][$a-zA-Z0-9_]*)*%%/;
            TextBlock._gtRegex = />/g;
            TextBlock._ltRegex = /</g;
            TextBlock._doubleQuoteRegex = /"/g;
            TextBlock._singleQuoteRegex = /'/g;
            TextBlock._delimiterLength = 2;
            TextBlock.prototype.process = function (model) {
                var replaceWhat;
                var text = this._text;
                while(replaceWhat = this.findNextDelimitedString(text)) {
                    var propertyPath = replaceWhat.substring(TextBlock._delimiterLength, replaceWhat.length - TextBlock._delimiterLength);
                    var replaceWith = "";
                    var subModel = model;
                    propertyPath.split(".").forEach(function (value, index, array) {
                        if(!subModel) {
                            return;
                        }
                        subModel = subModel[value];
                    });
                    if(typeof subModel !== "undefined" && subModel !== null) {
                        if(typeof subModel === "string") {
                            replaceWith = subModel;
                        } else {
                            replaceWith = subModel.toString();
                        }
                    }
                    replaceWith = replaceWith.replace(TextBlock._gtRegex, "&gt;").replace(TextBlock._ltRegex, "&lt;").replace(TextBlock._doubleQuoteRegex, '&quot;').replace(TextBlock._singleQuoteRegex, '&#39;');
                    text = text.replace(replaceWhat, replaceWith);
                }
                return text;
            };
            TextBlock.prototype.findNextDelimitedString = function (s) {
                var allResults = TextBlock._delimiterRegex.exec(s);
                if(!allResults) {
                    return null;
                }
                return allResults[0];
            };
            return TextBlock;
        })(Templating.Block);
        Templating.TextBlock = TextBlock;        
    })(Common.Templating || (Common.Templating = {}));
    var Templating = Common.Templating;
})(Common || (Common = {}));
//@ sourceMappingURL=textBlock.js.map

// includeBlock.ts
var __extends = this.__extends || function (d, b) {
    function __() { this.constructor = d; }
    __.prototype = b.prototype;
    d.prototype = new __();
};
var Common;
(function (Common) {
    (function (Templating) {
        var IncludeBlock = (function (_super) {
            __extends(IncludeBlock, _super);
            function IncludeBlock(_container, range, _text) {
                        _super.call(this);
                this._container = _container;
                this._text = _text;
                this._template = range.content;
                this.containerType = "include";
            }
            IncludeBlock.prototype.process = function (obj) {
                var template = new Templating.Template({
                    htmlElementSource: document,
                    templateId: this._template
                });
                return template.createTemplateText(obj);
            };
            return IncludeBlock;
        })(Templating.Block);
        Templating.IncludeBlock = IncludeBlock;        
    })(Common.Templating || (Common.Templating = {}));
    var Templating = Common.Templating;
})(Common || (Common = {}));
//@ sourceMappingURL=includeBlock.js.map

// blockFactory.ts
var Common;
(function (Common) {
    (function (Templating) {
        var BlockFactory = (function () {
            function BlockFactory() { }
            BlockFactory.prototype.loadBlocks = function (container, text) {
                var rangeFinder = new Templating.RangeFinder();
                var ranges = rangeFinder.findRanges(text);
                var stack = [
                    container
                ];
                var range;
                var complexBlock;
                var containerType;
                var rangeType;
                for(var i = 0; i < ranges.length; i++) {
                    range = ranges[i];
                    if(range.rangeType === "text") {
                        stack[stack.length - 1].addBlock(new Templating.TextBlock(range));
                    } else if(range.rangeType === "include") {
                        stack[stack.length - 1].addBlock(new Templating.IncludeBlock(container, range, text));
                    } else if(range.isStart) {
                        if(range.rangeType === "if") {
                            complexBlock = new Templating.IfBlock(range, text);
                        } else if(range.rangeType === "forEach") {
                            complexBlock = new Templating.ForEachBlock(range, text);
                        }
                        if(!complexBlock) {
                            throw new Error("unrecognized block type " + range.rangeType);
                        }
                        stack[stack.length - 1].addBlock(complexBlock);
                        stack.push(complexBlock);
                        complexBlock = null;
                    } else {
                        rangeType = range.rangeType;
                        containerType = stack[stack.length - 1].containerType;
                        if(rangeType !== containerType) {
                            throw new Error("the current container (" + containerType + ") is missing an end tag. Found a (" + rangeType + ") end tag instead");
                        }
                        stack.pop();
                    }
                }
            };
            return BlockFactory;
        })();
        Templating.BlockFactory = BlockFactory;        
    })(Common.Templating || (Common.Templating = {}));
    var Templating = Common.Templating;
})(Common || (Common = {}));
//@ sourceMappingURL=blockFactory.js.map

// template.ts
var Common;
(function (Common) {
    (function (Templating) {
        ;
        var Template = (function () {
            function Template(documentSource, htmlText, localizer) {
                this._templateId = "";
                this._blocks = [];
                this.containerType = "template";
                if(documentSource) {
                    this._htmlElementSource = documentSource.htmlElementSource;
                    this._templateId = documentSource.templateId;
                    var templateContainerElement = this._htmlElementSource.getElementById(this._templateId);
                    if(!templateContainerElement) {
                        throw new Error("Template with id " + this._templateId + " is not valid.");
                    }
                    var templateText = templateContainerElement.innerHTML;
                    var localizedTemplateText = this.localize(templateText, localizer);
                    this.initialize(localizedTemplateText);
                } else {
                    this.initialize(htmlText);
                }
            }
            Template._localizationRegex = /%L%[a-zA-Z]+%L%/;
            Template._delimiterLength = 3;
            Template.prototype.localize = function (text, localizer) {
                if(!localizer) {
                    return text;
                }
                var replaceWhat;
                var thingsToReplace = Template._localizationRegex.exec(text);
                if(!thingsToReplace || thingsToReplace.length === 0) {
                    return text;
                }
                for(var i = 0; i < thingsToReplace.length; i++) {
                    replaceWhat = thingsToReplace[i];
                    var localizationKey = replaceWhat.substring(Template._delimiterLength, replaceWhat.length - Template._delimiterLength);
                    var replaceWith = localizer.getString(localizationKey);
                    text = text.replace(replaceWhat, replaceWith);
                }
                return text;
            };
            Template.prototype.initialize = function (text) {
                var blockFactory = new Templating.BlockFactory();
                blockFactory.loadBlocks(this, text);
            };
            Template.prototype.addBlock = function (block) {
                this._blocks.push(block);
            };
            Template.prototype.createTemplateText = function (obj) {
                return this.processBlocks(obj);
            };
            Template.prototype.createTemplateElement = function (obj) {
                var templateInstance = this._htmlElementSource.createElement("div");
                templateInstance.innerHTML = this.createTemplateText(obj);
                var elementNode;
                for(var i = 0; i < templateInstance.childNodes.length; i++) {
                    if(templateInstance.childNodes[i].nodeType === Node.TEXT_NODE) {
                        if(!templateInstance.childNodes[i].textContent.match(/^\s+$/)) {
                            return templateInstance;
                        }
                    }
                    if(templateInstance.childNodes[i].nodeType === Node.ELEMENT_NODE) {
                        if(elementNode) {
                            return templateInstance;
                        }
                        elementNode = templateInstance.childNodes[i];
                    }
                }
                return elementNode;
            };
            Template.prototype.appendChild = function (parent, obj, className) {
                var child = this.createTemplateElement(obj);
                if(className) {
                    child.classList.add(className);
                }
                parent.appendChild(child);
            };
            Template.prototype.replaceChildren = function (parent, obj, className) {
                parent.innerHTML = "";
                this.appendChild(parent, obj, className);
            };
            Template.prototype.processBlocks = function (model) {
                var result = "";
                for(var i = 0; i < this._blocks.length; i++) {
                    result = result + this._blocks[i].process(model);
                }
                return result;
            };
            return Template;
        })();
        Templating.Template = Template;        
    })(Common.Templating || (Common.Templating = {}));
    var Templating = Common.Templating;
})(Common || (Common = {}));
//@ sourceMappingURL=template.js.map

// listModel.ts
var Common;
(function (Common) {
    (function (ModelView) {
        var ListModel = (function () {
            function ListModel(listSource) {
                this.listSource = listSource;
            }
            ListModel.prototype.load = function (loadCompleteCallback) {
                var _this = this;
                this.listSource(function (results) {
                    _this.cache = results;
                    loadCompleteCallback();
                }, this._loadArgs);
            };
            ListModel.prototype.setLoadArgs = function (loadArgs) {
                this._loadArgs = loadArgs;
            };
            Object.defineProperty(ListModel.prototype, "length", {
                get: function () {
                    if(!this.cache) {
                        return undefined;
                    }
                    return this.cache.length;
                },
                enumerable: true,
                configurable: true
            });
            ListModel.prototype.item = function (index) {
                if(!this.cache) {
                    return undefined;
                }
                return this.cache[index];
            };
            return ListModel;
        })();
        ModelView.ListModel = ListModel;        
    })(Common.ModelView || (Common.ModelView = {}));
    var ModelView = Common.ModelView;
})(Common || (Common = {}));
//@ sourceMappingURL=listModel.js.map

// listView.ts
var T = Common.Templating;
var Common;
(function (Common) {
    (function (ModelView) {
        ;
        var ListView = (function () {
            function ListView(htmlElementSource, listViewDivId, defaultItemTemplateId, model, alternateTemplates, localizer) {
                this.htmlElementSource = htmlElementSource;
                this.listViewDivId = listViewDivId;
                var _this = this;
                this._alternateTemplates = [];
                this._handlersAdded = [];
                this.listRoot = htmlElementSource.getElementById(listViewDivId);
                if(!this.listRoot) {
                    throw new Error("Can't find list root element with id '" + listViewDivId + "'.");
                }
                this._defaultTemplate = this.createTemplate(defaultItemTemplateId, localizer);
                if(!this.listRoot) {
                    throw new Error("Can't find default template element with id '" + defaultItemTemplateId + "'.");
                }
                this.model = model;
                if(alternateTemplates) {
                    alternateTemplates.forEach(function (value, index, array) {
                        var template = _this.createTemplate(value.templateId);
                        _this._alternateTemplates.push({
                            selectionFunction: value.templateMatchFunction,
                            template: template
                        });
                    });
                }
            }
            ListView.prototype.createTemplate = function (id, localizer) {
                return new T.Template({
                    htmlElementSource: this.htmlElementSource,
                    templateId: id
                }, null, localizer);
            };
            ListView.prototype.addHandlers = function (baseElement, event, classes, func) {
                var _this = this;
                classes.forEach(function (className) {
                    var elements = [];
                    var childElements = baseElement.querySelectorAll("." + className);
                    for(var i = 0; i < childElements.length; i++) {
                        elements.push(childElements[i]);
                    }
                    if(baseElement.classList.contains(className)) {
                        elements.push(baseElement);
                    }
                    elements.forEach(function (element) {
                        var handler = function (evt) {
                            if(!func(evt)) {
                                evt.preventDefault();
                                evt.stopPropagation();
                            }
                        };
                        element.addEventListener(event, handler);
                        _this._handlersAdded.push({
                            element: element,
                            event: event,
                            handler: handler
                        });
                    });
                });
            };
            ListView.prototype.addHandler = function (element, event, func) {
                var handler = function (evt) {
                    if(!func(evt)) {
                        evt.preventDefault();
                        evt.stopPropagation();
                    }
                };
                element.addEventListener(event, handler);
                this._handlersAdded.push({
                    element: element,
                    event: event,
                    handler: handler
                });
            };
            ListView.prototype.updateView = function () {
                var _this = this;
                this.model.load(function () {
                    _this.renderView();
                });
            };
            ListView.prototype.renderView = function () {
                this.clearView();
                this.preViewProcessing();
                for(var i = 0; i < this.model.length; i++) {
                    this.preItemViewProcessing(i);
                    this.listRoot.appendChild(this.renderItem(this.model.item(i), "BPT-List-Item"));
                    this.postItemViewProcessing(i);
                }
                this.postViewProcessing();
                if(this.renderViewCallback) {
                    this.renderViewCallback();
                }
            };
            ListView.prototype.renderItem = function (item, className) {
                var selectedTemplate = this.chooseTemplate(item);
                var element = selectedTemplate.createTemplateElement(item);
                if(className) {
                    element.classList.add(className);
                }
                return element;
            };
            ListView.prototype.chooseTemplate = function (item) {
                var selectedTemplate = null;
                this._alternateTemplates.forEach(function (value, index, array) {
                    if(value.selectionFunction(item)) {
                        selectedTemplate = value.template;
                        return;
                    }
                });
                if(!selectedTemplate) {
                    selectedTemplate = this._defaultTemplate;
                }
                return selectedTemplate;
            };
            ListView.prototype.renderItemText = function (item) {
                var selectedTemplate = this.chooseTemplate(item);
                return selectedTemplate.createTemplateText(item);
            };
            ListView.prototype.clearView = function () {
                this.removeAllHandlers();
                $m(this.listRoot).children().remove();
            };
            ListView.prototype.removeAllHandlers = function () {
                this._handlersAdded.forEach(function (handler) {
                    handler.element.removeEventListener(handler.event, handler.handler);
                });
                this._handlersAdded = [];
            };
            ListView.prototype.setFocus = function (element) {
                var tabElements = this.listRoot.querySelectorAll("[tabIndex='1']");
                for(var i = 0; i < tabElements.length; i++) {
                    (tabElements[i]).removeAttribute("tabIndex");
                }
                element.setAttribute("tabIndex", "1");
                element.focus();
            };
            ListView.prototype.postViewProcessing = function () {
            };
            ListView.prototype.preViewProcessing = function () {
            };
            ListView.prototype.preItemViewProcessing = function (index) {
            };
            ListView.prototype.postItemViewProcessing = function (index) {
            };
            return ListView;
        })();
        ModelView.ListView = ListView;        
    })(Common.ModelView || (Common.ModelView = {}));
    var ModelView = Common.ModelView;
})(Common || (Common = {}));
//@ sourceMappingURL=listView.js.map

// listReconciler.ts
var Common;
(function (Common) {
    (function (ModelView) {
        var ListReconciler = (function () {
            function ListReconciler(_idPropertyName, _sortPropertyName, _insertBeforeCallback, _updateCallback, _deleteCallback, _isChanged, _clearDirtyFlag) {
                this._idPropertyName = _idPropertyName;
                this._sortPropertyName = _sortPropertyName;
                this._insertBeforeCallback = _insertBeforeCallback;
                this._updateCallback = _updateCallback;
                this._deleteCallback = _deleteCallback;
                this._isChanged = _isChanged;
                this._clearDirtyFlag = _clearDirtyFlag;
                if(!this._isChanged) {
                    this._isChanged = function (newThing, oldThing) {
                        return newThing !== oldThing;
                    };
                }
            }
            ListReconciler.prototype.reconcile = function (oldList, newList) {
                var _this = this;
                if(oldList === null || oldList === undefined) {
                    oldList = [];
                }
                if(newList === null || newList === undefined) {
                    newList = [];
                }
                if(this._sortPropertyName) {
                    newList.sort(function (a, b) {
                        var aValue = a[_this._sortPropertyName];
                        var bValue = b[_this._sortPropertyName];
                        if(aValue === bValue) {
                            return 0;
                        } else if(aValue < bValue) {
                            return -1;
                        } else {
                            return 1;
                        }
                    });
                }
                var oldIndex = 0;
                var newIndex = 0;
                while(oldIndex < oldList.length || newIndex < newList.length) {
                    if(newIndex >= newList.length) {
                        this._deleteCallback(oldList[oldIndex++]);
                    } else if(oldIndex >= oldList.length) {
                        this._insertBeforeCallback(newList[newIndex++], oldIndex < oldList.length ? oldList[oldIndex] : null);
                    } else if(newList[newIndex][this._idPropertyName] === oldList[oldIndex][this._idPropertyName]) {
                        if(this._isChanged(newList[newIndex], oldList[oldIndex])) {
                            this._updateCallback(newList[newIndex], oldList[oldIndex]);
                            if(this._clearDirtyFlag) {
                                this._clearDirtyFlag(newList[newIndex]);
                            }
                        }
                        newIndex++;
                        oldIndex++;
                    } else if(newList[newIndex][this._sortPropertyName] > oldList[oldIndex][this._sortPropertyName]) {
                        this._deleteCallback(oldList[oldIndex++]);
                    } else {
                        this._insertBeforeCallback(newList[newIndex++], oldList[oldIndex]);
                    }
                }
            };
            return ListReconciler;
        })();
        ModelView.ListReconciler = ListReconciler;        
    })(Common.ModelView || (Common.ModelView = {}));
    var ModelView = Common.ModelView;
})(Common || (Common = {}));
//@ sourceMappingURL=listReconciler.js.map

// reconcilingListView.ts
var __extends = this.__extends || function (d, b) {
    function __() { this.constructor = d; }
    __.prototype = b.prototype;
    d.prototype = new __();
};
var Common;
(function (Common) {
    (function (ModelView) {
        var ReconcilingListView = (function (_super) {
            __extends(ReconcilingListView, _super);
            function ReconcilingListView(htmlElementSource, listViewDivId, defaultItemTemplateId, model, alternateTemplates, localizer, idPropertyName, _sortPropertyName, isChanged, clearDirtyFlag) {
                        _super.call(this, htmlElementSource, listViewDivId, defaultItemTemplateId, model, alternateTemplates, localizer);
                this.htmlElementSource = htmlElementSource;
                this.listViewDivId = listViewDivId;
                this.idPropertyName = idPropertyName;
                this._sortPropertyName = _sortPropertyName;
                this.objectsPreviouslyRendered = [];
                if(this.idPropertyName && this._sortPropertyName) {
                    this.listReconciler = new ModelView.ListReconciler(idPropertyName, _sortPropertyName, this.insertBefore.bind(this), this.update.bind(this), this.deleteItem.bind(this), isChanged, clearDirtyFlag);
                }
            }
            ReconcilingListView._listItemClassName = "BPT-List-Item";
            ReconcilingListView.prototype.renderView = function () {
                if(!this.listReconciler) {
                    _super.prototype.renderView.call(this);
                    return;
                }
                this.preViewProcessing();
                this.listReconciler.reconcile(this.objectsPreviouslyRendered, this.model.cache);
                this.objectsPreviouslyRendered = this.model.cache;
                this.postViewProcessing();
                if(this.renderViewCallback) {
                    this.renderViewCallback();
                }
            };
            ReconcilingListView.prototype.insertBefore = function (newThing, insertBefore) {
                var newElement = this.renderItem(newThing, ReconcilingListView._listItemClassName);
                if(!insertBefore) {
                    this.listRoot.appendChild(newElement);
                    return;
                }
                var insertBeforeElement = this.listRoot.querySelector("#" + insertBefore[this.idPropertyName]);
                if(insertBeforeElement) {
                    this.listRoot.insertBefore(newElement, insertBeforeElement);
                } else {
                    this.listRoot.appendChild(newElement);
                }
            };
            ReconcilingListView.prototype.update = function (newThing, oldThing) {
                var oldElement = this.listRoot.querySelector("#" + oldThing[this.idPropertyName]);
                this.beforeUpdate(newThing, oldThing, oldElement);
                var newElementText = this.renderItemText(newThing);
                oldElement.outerHTML = newElementText;
                oldElement.classList.add(ReconcilingListView._listItemClassName);
                this.afterUpdate(newThing, oldThing, oldElement);
            };
            ReconcilingListView.prototype.beforeUpdate = function (newThing, oldThing, updatedElement) {
            };
            ReconcilingListView.prototype.afterUpdate = function (newThing, oldThing, updatedElement) {
            };
            ReconcilingListView.prototype.deleteItem = function (thingToDelete) {
                var oldElement = this.listRoot.querySelector("#" + thingToDelete[this.idPropertyName]);
                oldElement.removeNode(true);
            };
            ReconcilingListView.prototype.clearView = function () {
                _super.prototype.clearView.call(this);
                this.objectsPreviouslyRendered = [];
            };
            return ReconcilingListView;
        })(ModelView.ListView);
        ModelView.ReconcilingListView = ReconcilingListView;        
    })(Common.ModelView || (Common.ModelView = {}));
    var ModelView = Common.ModelView;
})(Common || (Common = {}));
//@ sourceMappingURL=reconcilingListView.js.map

// control.ts
var Common;
(function (Common) {
    (function (Controls) {
        var Control = (function () {
            function Control(root) {
                this._rootElement = root;
                if(typeof this._rootElement === "undefined") {
                    this._rootElement = document.createElement("div");
                    this._rootElement.style.width = this._rootElement.style.height = "100%";
                } else if(this._rootElement === null) {
                    throw new Error("Invalid root element for Control.");
                }
            }
            Control.prototype.appendChild = function (child) {
                this._rootElement.appendChild(child.rootElement);
                child.parent = this;
            };
            Control.prototype.removeChild = function (child) {
                if(child.rootElement.parentElement) {
                    this._rootElement.removeChild(child.rootElement);
                    child.parent = null;
                }
            };
            Object.defineProperty(Control.prototype, "rootElement", {
                get: function () {
                    return this._rootElement;
                },
                set: function (newRoot) {
                    if(!newRoot) {
                        throw new Error("Invalid root");
                    }
                    var oldRoot = this._rootElement;
                    this._rootElement = newRoot;
                    if(oldRoot && oldRoot.parentNode) {
                        oldRoot.parentNode.replaceChild(newRoot, oldRoot);
                    }
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(Control.prototype, "parent", {
                get: function () {
                    return this._parent;
                },
                set: function (newParent) {
                    if(this._parent !== newParent) {
                        this._parent = newParent;
                        if(this._parent && !this._parent.rootElement.contains(this._rootElement)) {
                            this._parent.appendChild(this);
                        }
                        this.onParentChanged();
                    }
                },
                enumerable: true,
                configurable: true
            });
            Control.prototype.onParentChanged = function () {
            };
            return Control;
        })();
        Controls.Control = Control;        
    })(Common.Controls || (Common.Controls = {}));
    var Controls = Common.Controls;
})(Common || (Common = {}));
//@ sourceMappingURL=control.js.map

// templateControl.ts
var __extends = this.__extends || function (d, b) {
    function __() { this.constructor = d; }
    __.prototype = b.prototype;
    d.prototype = new __();
};
var Common;
(function (Common) {
    (function (Controls) {
        var TemplateControl = (function (_super) {
            __extends(TemplateControl, _super);
            function TemplateControl(templateName) {
                        _super.call(this);
                this._idPostfix = TemplateControl._globalIdPostfix++;
                if(templateName) {
                    this.setTemplateFromName(templateName);
                }
            }
            TemplateControl._globalIdPostfix = 1;
            TemplateControl.prototype.setTemplateFromName = function (templateName) {
                var root = this.getTemplateElementCopy(templateName);
                this.adjustElementIds(root);
                this.rootElement = root;
            };
            TemplateControl.prototype.setTemplateFromHTML = function (htmlContent) {
                var root = this.getTemplateElementFromHTML(htmlContent);
                this.adjustElementIds(root);
                this.rootElement = root;
            };
            TemplateControl.prototype.findElement = function (id) {
                var fullId = id + this._idPostfix;
                return this.forAllSelfAndDescendants(this.rootElement, function (elem) {
                    if(elem.id && elem.id === fullId) {
                        return false;
                    }
                    return true;
                });
            };
            TemplateControl.prototype.getTemplateElementCopy = function (templateName) {
                var templateElement = document.getElementById(templateName);
                if(!templateElement) {
                    throw new Error("Couldn't find the template with name: " + templateName);
                }
                if(templateElement.tagName.toLowerCase() !== "script") {
                    throw new Error("Expecting the template container to be a script element.");
                }
                return this.getTemplateElementFromHTML(templateElement.innerHTML);
            };
            TemplateControl.prototype.getTemplateElementFromHTML = function (htmlContent) {
                var root = this.getTemplateRootElement();
                root.innerHTML = htmlContent;
                if(root.childElementCount === 1) {
                    root = root.firstElementChild;
                }
                return root;
            };
            TemplateControl.prototype.getTemplateRootElement = function () {
                var div = document.createElement("div");
                div.style.width = div.style.height = "100%";
                return div;
            };
            TemplateControl.prototype.adjustElementIds = function (root) {
                var idPostfix = this._idPostfix;
                this.forAllSelfAndDescendants(root, function (elem) {
                    if(elem.id) {
                        elem.id = elem.id + idPostfix;
                    }
                    return true;
                });
            };
            TemplateControl.prototype.forAllSelfAndDescendants = function (root, func) {
                var brokeAtElement = null;
                if(!func(root)) {
                    brokeAtElement = root;
                } else {
                    if(root.children) {
                        var children = root.children;
                        var childrenLength = children.length;
                        for(var i = 0; i < childrenLength; i++) {
                            brokeAtElement = this.forAllSelfAndDescendants(children[i], func);
                            if(brokeAtElement) {
                                break;
                            }
                        }
                    }
                }
                return brokeAtElement;
            };
            return TemplateControl;
        })(Controls.Control);
        Controls.TemplateControl = TemplateControl;        
    })(Common.Controls || (Common.Controls = {}));
    var Controls = Common.Controls;
})(Common || (Common = {}));
//@ sourceMappingURL=templateControl.js.map

// listBox.ts
var __extends = this.__extends || function (d, b) {
    function __() { this.constructor = d; }
    __.prototype = b.prototype;
    d.prototype = new __();
};
var Common;
(function (Common) {
    (function (Controls) {
        var ListBoxItem = (function () {
            function ListBoxItem(value, text, info, itemClass) {
                this.index = -1;
                this.value = value;
                this.text = text;
                this.info = info || "";
                this.itemClass = itemClass || "";
            }
            return ListBoxItem;
        })();
        Controls.ListBoxItem = ListBoxItem;        
        var ListBox = (function (_super) {
            __extends(ListBox, _super);
            function ListBox(templateName, listItemElementType) {
                var _this = this;
                        _super.call(this, templateName);
                if(!templateName) {
                    this.setTemplateFromHTML("<ul class=\"listBox\"></ul>");
                }
                this.rootElement.setAttribute("tabindex", "0");
                this.rootElement.setAttribute("role", "listbox");
                this.rootElement.onkeydown = function (e) {
                    return _this.onKeyDown(e);
                };
                this._listItemElementType = listItemElementType || "li";
                this._listItemContainers = [];
                this._selectedIndex = -1;
                if(!this.rootElement.id) {
                    this.rootElement.id = this.rootElement.uniqueID;
                }
            }
            Object.defineProperty(ListBox.prototype, "selectedItemChanged", {
                get: function () {
                    return this._onSelectedItemChanged;
                },
                set: function (value) {
                    this._onSelectedItemChanged = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(ListBox.prototype, "selectedIndexChanged", {
                get: function () {
                    return this._onSelectedIndexChanged;
                },
                set: function (value) {
                    this._onSelectedIndexChanged = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(ListBox.prototype, "itemDoubleClicked", {
                get: function () {
                    return this._onItemDoubleClicked;
                },
                set: function (value) {
                    this._onItemDoubleClicked = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(ListBox.prototype, "listItems", {
                get: function () {
                    return this._listItems;
                },
                set: function (value) {
                    this.fireBuildListBoxStartEvent();
                    this.resetItems();
                    if(value) {
                        for(var i = 0; i < value.length; ++i) {
                            var item = value[i];
                            item.index = i;
                            this._listItems.push(item);
                            if(i < this._listItemContainers.length) {
                                this._listItemContainers[i].item = item;
                                this._listItemContainers[i].rootElement.style.display = "list-item";
                                this._listItemContainers[i].rootElement.removeAttribute("aria-hidden");
                            } else {
                                var itemContainer = this.createListItemContainer(item);
                                this._listItemContainers.push(itemContainer);
                                this.appendChild(itemContainer);
                            }
                        }
                    }
                    this.fireBuildListBoxEndEvent();
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(ListBox.prototype, "itemContainers", {
                get: function () {
                    return this._listItemContainers;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(ListBox.prototype, "selectedIndex", {
                get: function () {
                    return this._selectedIndex;
                },
                set: function (value) {
                    if(this._selectedIndex !== value) {
                        var oldIdx = this._selectedIndex;
                        this._selectedIndex = value;
                        if(oldIdx >= 0) {
                            var oldItem = this._listItemContainers[oldIdx];
                            oldItem.selected = false;
                        }
                        if(value >= 0 && value < this._listItemContainers.length) {
                            var newItem = this._listItemContainers[value];
                            newItem.selected = true;
                            if(value != oldIdx) {
                                if(this._onSelectedIndexChanged) {
                                    this._onSelectedIndexChanged(value);
                                }
                                if(this._onSelectedItemChanged) {
                                    this._onSelectedItemChanged(this._listItems[value]);
                                }
                            }
                        }
                    }
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(ListBox.prototype, "selectedItem", {
                get: function () {
                    var i = this.selectedIndex;
                    if(i >= 0) {
                        return this._listItems[i];
                    }
                    return null;
                },
                set: function (value) {
                    var oldIdx = this.selectedIndex;
                    var newIdx = this._listItems.indexOf(value);
                    this.selectedIndex = newIdx;
                },
                enumerable: true,
                configurable: true
            });
            ListBox.prototype.scrollIntoView = function (item, alignToTop) {
                var index = this._listItems.indexOf(item);
                if(index >= 0) {
                    var itemElement = this._listItemContainers[index].rootElement;
                    var rect = itemElement.getBoundingClientRect();
                    var topLeftCornerElement = document.elementFromPoint(rect.left + 1, rect.top + 1);
                    var bottomRightCornerElement = document.elementFromPoint(rect.right - 1, rect.bottom - 1);
                    if(topLeftCornerElement != itemElement || bottomRightCornerElement != itemElement) {
                        this._listItemContainers[index].rootElement.scrollIntoView(alignToTop);
                    }
                }
            };
            ListBox.prototype.createListItemContainer = function (item) {
                return new ListBoxItemContainer(this, item, this._listItemElementType);
            };
            ListBox.prototype.fireBuildListBoxStartEvent = function () {
            };
            ListBox.prototype.fireBuildListBoxEndEvent = function () {
            };
            ListBox.prototype.fireResetListBoxStartEvent = function () {
            };
            ListBox.prototype.fireResetListBoxEndEvent = function () {
            };
            ListBox.prototype.resetItems = function () {
                this.fireResetListBoxStartEvent();
                this.selectedIndex = -1;
                for(var i = 0; i < this._listItemContainers.length; ++i) {
                    this._listItemContainers[i].item = null;
                    this._listItemContainers[i].rootElement.style.display = "none";
                    this._listItemContainers[i].rootElement.setAttribute("aria-hidden", "true");
                }
                this._listItems = [];
                this.fireResetListBoxEndEvent();
            };
            ListBox.prototype.onKeyDown = function (e) {
                var noKeys = !event.shiftKey && !event.ctrlKey && !event.altKey;
                if(e.keyCode === Common.KeyCodes.ARROW_UP && noKeys) {
                    if(this.selectedIndex > 0) {
                        this.selectedIndex--;
                        this.scrollIntoView(this.selectedItem, true);
                    }
                } else if(e.keyCode === Common.KeyCodes.ARROW_DOWN && noKeys) {
                    if(this.selectedIndex < (this._listItemContainers.length - 1)) {
                        this.selectedIndex++;
                        this.scrollIntoView(this.selectedItem, false);
                    }
                }
            };
            return ListBox;
        })(Controls.TemplateControl);
        Controls.ListBox = ListBox;        
        var ListBoxItemContainer = (function (_super) {
            __extends(ListBoxItemContainer, _super);
            function ListBoxItemContainer(owner, item, elementType) {
                var _this = this;
                        _super.call(this, document.createElement(elementType));
                this._owner = owner;
                this._item = item;
                this.rootElement.innerText = item.text;
                (this.rootElement).value = item.value;
                if(item.itemClass && item.itemClass.length > 0) {
                    this.rootElement.classList.add(item.itemClass);
                }
                this.rootElement.title = item.info;
                this.rootElement.setAttribute("role", "option");
                this.rootElement.onmousedown = function (e) {
                    return _this.onMouseDown(e);
                };
                this.rootElement.onclick = function (e) {
                    return _this.onMouseDown(e);
                };
                this.rootElement.ondblclick = function (e) {
                    return _this.onDoubleClicked(e);
                };
                if(!this.rootElement.getAttribute("id")) {
                    this.rootElement.setAttribute("id", this.rootElement.uniqueID);
                }
            }
            ListBoxItemContainer.CONTENT_ELEMENT_ID = "content";
            Object.defineProperty(ListBoxItemContainer.prototype, "selectedChanged", {
                get: function () {
                    return this._onSelectChanged;
                },
                set: function (value) {
                    this._onSelectChanged = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(ListBoxItemContainer.prototype, "selected", {
                get: function () {
                    return this._selected;
                },
                set: function (value) {
                    var selectedChanged = value !== this._selected;
                    this._selected = value;
                    if(selectedChanged) {
                        if(value) {
                            this.rootElement.setAttribute("selected", "selected");
                            this.rootElement.setAttribute("aria-selected", "true");
                            this._owner.selectedItem = this._item;
                        } else {
                            this.rootElement.removeAttribute("selected");
                            this.rootElement.removeAttribute("aria-selected");
                        }
                    }
                    if(this._onSelectChanged && selectedChanged) {
                        this._onSelectChanged(value);
                    }
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(ListBoxItemContainer.prototype, "item", {
                get: function () {
                    return this._item;
                },
                set: function (value) {
                    if(value) {
                        this._item = value;
                        this.rootElement.innerText = this._item.text;
                        this.rootElement.title = this._item.info;
                        this.rootElement.setAttribute("aria-label", this._item.text);
                    } else {
                        this._item = null;
                        this.rootElement.innerText = "";
                        this.rootElement.title = "";
                        this.rootElement.removeAttribute("aria-label");
                    }
                },
                enumerable: true,
                configurable: true
            });
            ListBoxItemContainer.prototype.onMouseDown = function (e) {
                this.selected = true;
                this._owner.rootElement.focus();
            };
            ListBoxItemContainer.prototype.onDoubleClicked = function (e) {
                this.selected = true;
                this._owner.rootElement.focus();
                if(this._owner.itemDoubleClicked) {
                    this._owner.itemDoubleClicked(this._item);
                }
            };
            return ListBoxItemContainer;
        })(Controls.Control);
        Controls.ListBoxItemContainer = ListBoxItemContainer;        
    })(Common.Controls || (Common.Controls = {}));
    var Controls = Common.Controls;
})(Common || (Common = {}));
//@ sourceMappingURL=listBox.js.map

// choiceCommitSource.ts
var Common;
(function (Common) {
    (function (Intellisense) {
        (function (ChoiceCommitSource) {
            ChoiceCommitSource._map = [];
            ChoiceCommitSource._map[0] = "Tab";
            ChoiceCommitSource.Tab = 0;
            ChoiceCommitSource._map[1] = "Enter";
            ChoiceCommitSource.Enter = 1;
            ChoiceCommitSource._map[2] = "DoubleClick";
            ChoiceCommitSource.DoubleClick = 2;
        })(Intellisense.ChoiceCommitSource || (Intellisense.ChoiceCommitSource = {}));
        var ChoiceCommitSource = Intellisense.ChoiceCommitSource;
    })(Common.Intellisense || (Common.Intellisense = {}));
    var Intellisense = Common.Intellisense;
})(Common || (Common = {}));
//@ sourceMappingURL=choiceCommitSource.js.map

// intellisenseListBox.ts
var __extends = this.__extends || function (d, b) {
    function __() { this.constructor = d; }
    __.prototype = b.prototype;
    d.prototype = new __();
};
var Common;
(function (Common) {
    (function (Intellisense) {
        var IntellisenseChoice = (function (_super) {
            __extends(IntellisenseChoice, _super);
            function IntellisenseChoice(optionName, info) {
                        _super.call(this, optionName, optionName, info);
            }
            Object.defineProperty(IntellisenseChoice.prototype, "optionName", {
                get: function () {
                    return this.text;
                },
                enumerable: true,
                configurable: true
            });
            return IntellisenseChoice;
        })(Common.Controls.ListBoxItem);
        Intellisense.IntellisenseChoice = IntellisenseChoice;        
        var IntellisenseListBox = (function (_super) {
            __extends(IntellisenseListBox, _super);
            function IntellisenseListBox(templateName, listItemTemplateName, traceProvider) {
                var _this = this;
                        _super.call(this, templateName, listItemTemplateName);
                this.itemDoubleClicked = function (item) {
                    return _this.optionDoubleClicked(item);
                };
                this._traceProvider = traceProvider;
            }
            Object.defineProperty(IntellisenseListBox.prototype, "intellisenseChoiceSelected", {
                get: function () {
                    return this._intellisenseChoiceSelected;
                },
                set: function (value) {
                    this._intellisenseChoiceSelected = value;
                },
                enumerable: true,
                configurable: true
            });
            IntellisenseListBox.prototype.optionDoubleClicked = function (intellisenseChoice) {
                if(this._intellisenseChoiceSelected) {
                    this._intellisenseChoiceSelected(intellisenseChoice, Intellisense.ChoiceCommitSource.DoubleClick);
                }
            };
            IntellisenseListBox.prototype.fireBuildListBoxStartEvent = function () {
                if(this._traceProvider) {
                    this._traceProvider.fireBuildListBoxStartEvent();
                }
            };
            IntellisenseListBox.prototype.fireBuildListBoxEndEvent = function () {
                if(this._traceProvider) {
                    this._traceProvider.fireBuildListBoxEndEvent();
                }
            };
            IntellisenseListBox.prototype.fireResetListBoxStartEvent = function () {
                if(this._traceProvider) {
                    this._traceProvider.fireResetListBoxStartEvent();
                }
            };
            IntellisenseListBox.prototype.fireResetListBoxEndEvent = function () {
                if(this._traceProvider) {
                    this._traceProvider.fireResetListBoxEndEvent();
                }
            };
            return IntellisenseListBox;
        })(Common.Controls.ListBox);
        Intellisense.IntellisenseListBox = IntellisenseListBox;        
    })(Common.Intellisense || (Common.Intellisense = {}));
    var Intellisense = Common.Intellisense;
})(Common || (Common = {}));
//@ sourceMappingURL=intellisenseListBox.js.map

// IntellisenseContext.ts
var Common;
(function (Common) {
    (function (Intellisense) {
        var IntellisenseContext = (function () {
            function IntellisenseContext(textEditorBridge, intellisenseMenu, intellisenseProvider, events) {
                this._textEditorBridge = textEditorBridge;
                this._intellisenseMenu = intellisenseMenu;
                this._intellisenseProvider = intellisenseProvider;
                this._isInitialized = false;
                this._deactivationHandler = this.uninitialize.bind(this);
                this._events = events;
                if(this._events) {
                    this._events.addEventListener("deactivated", this._deactivationHandler);
                }
            }
            Object.defineProperty(IntellisenseContext.prototype, "textEditorBridge", {
                get: function () {
                    return this._textEditorBridge;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(IntellisenseContext.prototype, "intellisenseMenu", {
                get: function () {
                    return this._intellisenseMenu;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(IntellisenseContext.prototype, "intellisenseProvider", {
                get: function () {
                    return this._intellisenseProvider;
                },
                enumerable: true,
                configurable: true
            });
            IntellisenseContext.prototype.initialize = function (target) {
                if(this._isInitialized) {
                    return;
                }
                this.textEditorBridge.attach(target);
                this.intellisenseMenu.attach(this.textEditorBridge);
                this.intellisenseProvider.attach(this);
                this._isInitialized = true;
            };
            IntellisenseContext.prototype.uninitialize = function () {
                if(!this._isInitialized) {
                    return;
                }
                this._isInitialized = false;
                if(this._events) {
                    this._events.removeEventListener("deactivated", this._deactivationHandler);
                }
                this.intellisenseProvider.detach();
                this.intellisenseMenu.detach();
                this.textEditorBridge.detach();
            };
            return IntellisenseContext;
        })();
        Intellisense.IntellisenseContext = IntellisenseContext;        
    })(Common.Intellisense || (Common.Intellisense = {}));
    var Intellisense = Common.Intellisense;
})(Common || (Common = {}));
//@ sourceMappingURL=IntellisenseContext.js.map

// inputElementTextEditorBridge.ts
var Common;
(function (Common) {
    (function (Intellisense) {
        var InputElementTextEditorBridge = (function () {
            function InputElementTextEditorBridge() {
                var _this = this;
                this._lastSelectionLength = -1;
                this._lastCaretPosition = -1;
                this._timerFunction = function () {
                    return _this.timer_elapsed();
                };
            }
            InputElementTextEditorBridge.TIMER_INTERVAL = 100;
            Object.defineProperty(InputElementTextEditorBridge.prototype, "onTextChanged", {
                get: function () {
                    return this._onTextChanged;
                },
                set: function (value) {
                    this._onTextChanged = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(InputElementTextEditorBridge.prototype, "onCaptureKeyDown", {
                get: function () {
                    return this._onCaptureKeyDown;
                },
                set: function (value) {
                    this._onCaptureKeyDown = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(InputElementTextEditorBridge.prototype, "onBlur", {
                get: function () {
                    return this._onBlur;
                },
                set: function (value) {
                    this._onBlur = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(InputElementTextEditorBridge.prototype, "onCaretPositionChanged", {
                get: function () {
                    return this._onCaretPositionChanged;
                },
                set: function (value) {
                    this._onCaretPositionChanged = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(InputElementTextEditorBridge.prototype, "onSelectionLengthChanged", {
                get: function () {
                    return this._onSelectionLengthChanged;
                },
                set: function (value) {
                    this._onSelectionLengthChanged = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(InputElementTextEditorBridge.prototype, "onMenuRequested", {
                get: function () {
                    return this._onMenuRequested;
                },
                set: function (value) {
                    this._onMenuRequested = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(InputElementTextEditorBridge.prototype, "caretPosition", {
                get: function () {
                    if(this._editor) {
                        return this._editor.selectionEnd;
                    }
                    return -1;
                },
                set: function (value) {
                    if(this._editor) {
                        var valueChanged = this.caretPosition != value;
                        this._editor.setSelectionRange(value, value);
                        if(valueChanged) {
                            this.fireCaretPositionChanged();
                        }
                    }
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(InputElementTextEditorBridge.prototype, "selectionLength", {
                get: function () {
                    if(this._editor) {
                        return this._editor.selectionEnd - this._editor.selectionStart;
                    }
                    return -1;
                },
                set: function (value) {
                    if(this._editor) {
                        this._editor.setSelectionRange(this._editor.selectionStart, this._editor.selectionStart + value);
                        var valueChanged = this._lastSelectionLength != this.selectionLength;
                        this._lastSelectionLength = this.selectionLength;
                        if(valueChanged) {
                            this.fireSelectionLengthChanged();
                        }
                    }
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(InputElementTextEditorBridge.prototype, "text", {
                get: function () {
                    if(this._editor) {
                        return this._editor.value;
                    }
                    return null;
                },
                set: function (value) {
                    if(this._editor) {
                        this._editor.value = value;
                    }
                },
                enumerable: true,
                configurable: true
            });
            InputElementTextEditorBridge.prototype.attach = function (textEditor) {
                var _this = this;
                this._editor = InputElementTextEditorBridge.validateTextEditorElement(textEditor);
                if(this._editor) {
                    this._isAttached = true;
                    this._inputHandler = function (event) {
                        _this.editor_input(event);
                    };
                    this._editor.addEventListener("input", this._inputHandler);
                    this._blurHandler = function (focusEvent) {
                        _this.editor_blur(focusEvent);
                    };
                    this._editor.addEventListener("blur", this._blurHandler);
                    this._focusHandler = function (focusEvent) {
                        _this.editor_focus(focusEvent);
                    };
                    this._editor.addEventListener("focus", this._focusHandler);
                    this._captureKeyDownHandler = function (e) {
                        _this.editor_captureKeyDown(e);
                    };
                    this._editor.addEventListener("keydown", this._captureKeyDownHandler, true);
                    this._editor.setAttribute("aria-autocomplete", "list");
                    this._editor.setAttribute("aria-haspopup", "true");
                    if(document.activeElement === this._editor) {
                        this.startTimer();
                    }
                    return true;
                }
                return false;
            };
            InputElementTextEditorBridge.prototype.detach = function () {
                if(!this._isAttached) {
                    return;
                }
                this._isAttached = false;
                if(this._editor) {
                    this._editor.onselect = null;
                    this._editor.removeEventListener("input", this._inputHandler);
                    this._editor.removeEventListener("blur", this._blurHandler);
                    this._editor.removeEventListener("focus", this._focusHandler);
                    this._editor.removeEventListener("keydown", this._captureKeyDownHandler, true);
                    this._inputHandler = null;
                    this._blurHandler = null;
                    this._focusHandler = null;
                    this._captureKeyDownHandler = null;
                    this._editor.removeAttribute("aria-autocomplete");
                    this._editor.removeAttribute("aria-haspopup");
                    this._editor = null;
                }
                this.fireOnBlur();
            };
            InputElementTextEditorBridge.prototype.insertText = function (startPos, endPos, text) {
                var range = this._editor.createTextRange();
                var useUndo = range.queryCommandSupported("ms-beginUndoUnit");
                if(useUndo) {
                    range.execCommand("ms-beginUndoUnit");
                }
                range.move("character", startPos);
                range.moveEnd("character", endPos - startPos);
                range.text = text;
                if(useUndo) {
                    range.execCommand("ms-endUndoUnit");
                }
            };
            InputElementTextEditorBridge.prototype.setActiveDescendant = function (id) {
                if(id) {
                    this._editor.setAttribute("aria-activedescendant", id);
                } else {
                    this._editor.removeAttribute("aria-activedescendant");
                }
            };
            InputElementTextEditorBridge.prototype.setListBox = function (id) {
                if(id) {
                    this._editor.setAttribute("aria-controls", id);
                } else {
                    this._editor.removeAttribute("aria-controls");
                }
            };
            Object.defineProperty(InputElementTextEditorBridge.prototype, "placementTarget", {
                get: function () {
                    if(this._editor) {
                        var range = this._editor.createTextRange();
                        range.move("textedit", -1);
                        range.move("character", this.caretPosition);
                        return range.getBoundingClientRect();
                    }
                    return null;
                },
                enumerable: true,
                configurable: true
            });
            InputElementTextEditorBridge.prototype.focusEditor = function () {
                this._editor.focus();
            };
            InputElementTextEditorBridge.validateTextEditorElement = function validateTextEditorElement(textEditor) {
                var textEditorElement = textEditor;
                var textEditorInterface = textEditorElement;
                if(typeof (textEditorInterface.createTextRange) === "undefined" || typeof (textEditorInterface.selectionStart) === "undefined" || typeof (textEditorInterface.selectionEnd) === "undefined" || typeof (textEditorInterface.setSelectionRange) === "undefined" || typeof (textEditorInterface.value) === "undefined") {
                    return null;
                }
                return textEditorElement;
            };
            InputElementTextEditorBridge.prototype.startTimer = function () {
                if(!this._timerActivated) {
                    this._timerId = window.setInterval(this._timerFunction, InputElementTextEditorBridge.TIMER_INTERVAL);
                    this._timerActivated = true;
                }
            };
            InputElementTextEditorBridge.prototype.resetTimer = function () {
                if(this._timerActivated) {
                    this.stopTimer();
                    this.startTimer();
                }
            };
            InputElementTextEditorBridge.prototype.stopTimer = function () {
                if(this._timerActivated) {
                    this._timerActivated = false;
                    window.clearInterval(this._timerId);
                }
            };
            InputElementTextEditorBridge.prototype.timer_elapsed = function () {
                if(this._lastCaretPosition != this.caretPosition || this._lastSelectionLength != this.selectionLength) {
                    this.stopTimer();
                    if(this._isAttached) {
                        if(this._lastCaretPosition != this.caretPosition) {
                            this.fireCaretPositionChanged();
                            this._lastCaretPosition = this.caretPosition;
                        }
                        if(this._lastSelectionLength != this.selectionLength) {
                            this.fireSelectionLengthChanged();
                            this._lastSelectionLength = this.selectionLength;
                        }
                    }
                    this.startTimer();
                }
            };
            InputElementTextEditorBridge.prototype.editor_input = function (event) {
                this.fireTextChanged();
            };
            InputElementTextEditorBridge.prototype.editor_captureKeyDown = function (keyEvent) {
                if(keyEvent.keyCode === Common.KeyCodes.SPACE && keyEvent.ctrlKey) {
                    this.fireMenuRequested();
                    keyEvent.preventDefault();
                    return;
                }
                if(this._onCaptureKeyDown) {
                    this._onCaptureKeyDown(keyEvent);
                }
            };
            InputElementTextEditorBridge.prototype.editor_blur = function (focusEvent) {
                this.fireOnBlur();
            };
            InputElementTextEditorBridge.prototype.editor_focus = function (focusEvent) {
                this.startTimer();
            };
            InputElementTextEditorBridge.prototype.fireOnBlur = function () {
                this.stopTimer();
                if(this._onBlur) {
                    this._onBlur();
                }
            };
            InputElementTextEditorBridge.prototype.fireTextChanged = function () {
                this._lastCaretPosition = this.caretPosition;
                if(this._onTextChanged) {
                    this._onTextChanged(this._editor.value);
                }
                this.resetTimer();
            };
            InputElementTextEditorBridge.prototype.fireCaretPositionChanged = function () {
                if(this._onCaretPositionChanged) {
                    this._onCaretPositionChanged(this.caretPosition);
                }
            };
            InputElementTextEditorBridge.prototype.fireSelectionLengthChanged = function () {
                if(this._onSelectionLengthChanged) {
                    this._onSelectionLengthChanged(this.selectionLength);
                }
            };
            InputElementTextEditorBridge.prototype.fireMenuRequested = function () {
                if(this._onMenuRequested) {
                    this._onMenuRequested();
                }
            };
            return InputElementTextEditorBridge;
        })();
        Intellisense.InputElementTextEditorBridge = InputElementTextEditorBridge;        
    })(Common.Intellisense || (Common.Intellisense = {}));
    var Intellisense = Common.Intellisense;
})(Common || (Common = {}));
//@ sourceMappingURL=inputElementTextEditorBridge.js.map

// intellisenseMenu.ts
var Common;
(function (Common) {
    (function (Intellisense) {
        var IntellisenseMenu = (function () {
            function IntellisenseMenu(listBoxTemplateName, listItemElementType, maxMenuItems, autoSuppressMenu, menuTraceProvider, listBoxTraceProvider) {
                this._listBox = new Intellisense.IntellisenseListBox(listBoxTemplateName, listItemElementType, listBoxTraceProvider);
                this._listBox.rootElement.style.display = "none";
                this._isAttached = false;
                this._isDeferringLayout = false;
                this._suppressMenu = false;
                this._alreadyForcedOpen = false;
                this._ignoreCommit = false;
                this._willMenuBeOpen = false;
                if(maxMenuItems) {
                    this._maxMenuItems = maxMenuItems;
                } else {
                    this._maxMenuItems = IntellisenseMenu.MAX_MENU_ITEMS;
                }
                this._autoSuppressMenuEnabled = autoSuppressMenu ? true : false;
                this._traceProvider = menuTraceProvider;
            }
            IntellisenseMenu.MAX_MENU_HEIGHT = 300;
            IntellisenseMenu.MIN_MENU_WIDTH = 200;
            IntellisenseMenu.MAX_MENU_ITEMS = 50;
            IntellisenseMenu.DEFERRED_RENDER_TIMER_INTERVAL = 200;
            Object.defineProperty(IntellisenseMenu.prototype, "isOpen", {
                get: function () {
                    return this._isAttached;
                },
                set: function (value) {
                    if(value !== this.isOpen) {
                        if(value && !this.suppressMenu) {
                            this._willMenuBeOpen = true;
                            this.show();
                        } else {
                            this._willMenuBeOpen = false;
                            this.hide();
                            this._alreadyForcedOpen = false;
                        }
                    }
                },
                enumerable: true,
                configurable: true
            });
            IntellisenseMenu.prototype.forceOpen = function () {
                if(this._filteredOptions && this._filteredOptions.length > 0) {
                    this.suppressMenu = false;
                    this.isOpen = true;
                    this._listBox.listItems = this._filteredOptions;
                    this.isDeferringLayout = false;
                    this.updateLayout(!this._alreadyForcedOpen);
                    this.updateListBoxSelection();
                    this._alreadyForcedOpen = true;
                }
            };
            Object.defineProperty(IntellisenseMenu.prototype, "hasSelection", {
                get: function () {
                    return this.isOpen && !this.isDeferringLayout && !this._ignoreCommit && this._selectedOption != null;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(IntellisenseMenu.prototype, "currentSelection", {
                get: function () {
                    return this._selectedOption;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(IntellisenseMenu.prototype, "intellisenseChoices", {
                get: function () {
                    if(this._listBox) {
                        return this._options;
                    }
                    return [];
                },
                set: function (value) {
                    this._options = value;
                    this._filteredOptions = value;
                    this._selectedOption = null;
                    this._listBox.listItems = null;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(IntellisenseMenu.prototype, "filteredIntellisenseChoices", {
                get: function () {
                    return this._filteredOptions;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(IntellisenseMenu.prototype, "willIntellisenseMenuBeOpen", {
                get: function () {
                    return this._willMenuBeOpen;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(IntellisenseMenu.prototype, "menuListBox", {
                get: function () {
                    return this._listBox;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(IntellisenseMenu.prototype, "onClosing", {
                get: function () {
                    return this._onClosing;
                },
                set: function (value) {
                    this._onClosing = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(IntellisenseMenu.prototype, "onOpened", {
                get: function () {
                    return this._onOpened;
                },
                set: function (value) {
                    this._onOpened = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(IntellisenseMenu.prototype, "onChoiceCommitted", {
                get: function () {
                    return this._onChoiceCommitted;
                },
                set: function (value) {
                    this._onChoiceCommitted = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(IntellisenseMenu.prototype, "onSelectionChanged", {
                get: function () {
                    return this._onSelectionChanged;
                },
                set: function (value) {
                    this._onSelectionChanged = value;
                },
                enumerable: true,
                configurable: true
            });
            IntellisenseMenu.prototype.attach = function (textEditorBridge) {
                var _this = this;
                if(!this._textEditorBridge) {
                    document.body.appendChild(this._listBox.rootElement);
                    this._textEditorBridge = textEditorBridge;
                    this._textEditorBridge.onBlur = function () {
                        return _this.textEditorBridge_blur();
                    };
                }
                this._textEditorBridge.setListBox(this._listBox.rootElement.id);
            };
            IntellisenseMenu.prototype.detach = function () {
                if(this._textEditorBridge) {
                    this.isOpen = false;
                    this._textEditorBridge.onBlur = null;
                    this._textEditorBridge.setListBox(null);
                    this._textEditorBridge = null;
                    document.body.removeChild(this._listBox.rootElement);
                }
            };
            IntellisenseMenu.prototype.setFilter = function (filter) {
                var _this = this;
                this.fireSetFilterStartEvent();
                this._selectedOption = this.setFilterInternal(filter);
                this.fireSetFilterEndEvent();
                if(this._filteredOptions.length > this._maxMenuItems) {
                    this._willMenuBeOpen = true;
                    this.isDeferringLayout = true;
                    return;
                } else if(this._filteredOptions.length == 1 && this._selectedOption && this._selectedOption.text == filter) {
                    this._willMenuBeOpen = false;
                    window.setImmediate(function () {
                        return _this.isOpen = false;
                    });
                    return;
                }
                this._willMenuBeOpen = true;
                this._listBox.listItems = this._filteredOptions;
                this.updateLayout(this.isDeferringLayout);
                this.isDeferringLayout = false;
                this.updateListBoxSelection();
            };
            Object.defineProperty(IntellisenseMenu.prototype, "suppressMenu", {
                get: function () {
                    return this._suppressMenu && this._autoSuppressMenuEnabled;
                },
                set: function (value) {
                    this._suppressMenu = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(IntellisenseMenu.prototype, "isDeferringLayout", {
                get: function () {
                    return this._isDeferringLayout;
                },
                set: function (value) {
                    if(value) {
                        this.stopDeferredRenderTimer();
                        this.startDeferredRenderTimer();
                    } else {
                        this.stopDeferredRenderTimer();
                    }
                },
                enumerable: true,
                configurable: true
            });
            IntellisenseMenu.prototype.startDeferredRenderTimer = function () {
                var _this = this;
                if(!this._isDeferringLayout) {
                    this._deferredRenderTimerId = window.setTimeout(function () {
                        return _this.deferredRenderTimer_elapsed();
                    }, IntellisenseMenu.DEFERRED_RENDER_TIMER_INTERVAL);
                    this._ignoreCommit = true;
                    this._isDeferringLayout = true;
                }
            };
            IntellisenseMenu.prototype.stopDeferredRenderTimer = function () {
                if(this._isDeferringLayout) {
                    this._ignoreCommit = false;
                    this._isDeferringLayout = false;
                    window.clearTimeout(this._deferredRenderTimerId);
                }
            };
            IntellisenseMenu.prototype.deferredRenderTimer_elapsed = function () {
                var _this = this;
                this._isDeferringLayout = false;
                if(this.isOpen) {
                    this.forceOpen();
                    window.setTimeout(function () {
                        return _this._ignoreCommit = false;
                    }, IntellisenseMenu.DEFERRED_RENDER_TIMER_INTERVAL);
                }
            };
            IntellisenseMenu.prototype.updateListBoxSelection = function () {
                if(this._selectedOption) {
                    this._listBox.selectedItem = this._selectedOption;
                    this._listBox.scrollIntoView(this._selectedOption, false);
                } else if(this._listBox.listItems.length > 0) {
                    this._listBox.selectedIndex = -1;
                    this._listBox.scrollIntoView(this._listBox.listItems[0], false);
                }
            };
            IntellisenseMenu.prototype.setFilterInternal = function (filter) {
                if(filter && filter.length > 0 && this._options) {
                    var upperCaseFilter = filter.toUpperCase();
                    var filteredItems = this._options.filter(function (value, index, array) {
                        return value.optionName.toUpperCase().indexOf(upperCaseFilter) !== -1;
                    }, this);
                    if(filteredItems.length === 0) {
                        filteredItems = this._options.filter(function (value, index, array) {
                            var upperCaseOption = value.optionName.toUpperCase();
                            return upperCaseOption.indexOf(upperCaseFilter) !== -1 || upperCaseFilter.indexOf(upperCaseOption) === 0;
                        }, this);
                    }
                    if(filteredItems.length > 0) {
                        this._filteredOptions = filteredItems;
                        var matchingOptionIndex = this.getMatchingOption(filteredItems, filter, true);
                        if(matchingOptionIndex < 0) {
                            matchingOptionIndex = this.getMatchingOption(filteredItems, filter, false);
                            if(matchingOptionIndex < 0) {
                                return null;
                            }
                        }
                        return this._filteredOptions[matchingOptionIndex];
                    }
                } else {
                    this._filteredOptions = this._options;
                }
                return null;
            };
            IntellisenseMenu.prototype.getMatchingOption = function (items, filter, caseSensitive) {
                var testString = caseSensitive ? filter : filter.toUpperCase();
                for(var i = 0; i < items.length; ++i) {
                    var optionName = caseSensitive ? items[i].optionName : items[i].optionName.toUpperCase();
                    if(optionName.indexOf(testString) == 0) {
                        return i;
                    }
                }
                return -1;
            };
            IntellisenseMenu.prototype.textEditorBridge_blur = function () {
                if(document.activeElement !== this._listBox.rootElement) {
                    this.hide();
                } else if(document.activeElement === this._listBox.rootElement) {
                    this._textEditorBridge.focusEditor();
                }
            };
            IntellisenseMenu.prototype.updateLayout = function (setHorizontal) {
                if(!this.isOpen || !this._listBox.listItems || this._listBox.listItems.length == 0) {
                    return;
                }
                this.fireUpdateLayoutStartEvent();
                var oldLeft = this._listBox.rootElement.style.left;
                var target = this._textEditorBridge.placementTarget;
                var x = target.right;
                var y = target.bottom;
                this._listBox.rootElement.style.position = "absolute";
                this._listBox.rootElement.style.display = "block";
                this._listBox.rootElement.style.top = "0";
                this._listBox.rootElement.style.left = "0";
                this._listBox.rootElement.style.width = "";
                this._listBox.rootElement.style.minWidth = IntellisenseMenu.MIN_MENU_WIDTH + "px";
                this._listBox.rootElement.style.maxHeight = IntellisenseMenu.MAX_MENU_HEIGHT + "px";
                var offsetHeight = this._listBox.rootElement.offsetHeight;
                var offsetWidth = this._listBox.rootElement.offsetWidth;
                if(y + IntellisenseMenu.MAX_MENU_HEIGHT < window.innerHeight) {
                    this._listBox.rootElement.style.top = y + "px";
                } else {
                    y = target.top - offsetHeight;
                    if(y < 0) {
                        var top = Math.max(target.top - IntellisenseMenu.MAX_MENU_HEIGHT, 0);
                        var maxHeight = target.top - top;
                        this._listBox.rootElement.style.top = top + "px";
                        this._listBox.rootElement.style.maxHeight = maxHeight + "px";
                    } else {
                        this._listBox.rootElement.style.top = y + "px";
                    }
                }
                if(x + offsetWidth < window.innerWidth) {
                    this._listBox.rootElement.style.left = x + "px";
                } else if(x - offsetWidth > 0) {
                    this._listBox.rootElement.style.left = (x - offsetWidth) + "px";
                } else {
                    var left = Math.max(window.innerWidth - offsetWidth, 0);
                    var right = Math.min(left + offsetWidth, window.innerWidth - left);
                    this._listBox.rootElement.style.left = left + "px";
                    this._listBox.rootElement.style.width = (right - left) + "px";
                    this._listBox.rootElement.style.minWidth = "";
                }
                if(!setHorizontal) {
                    this._listBox.rootElement.style.left = oldLeft;
                }
                if(this._listBox.selectedItem) {
                    this._listBox.scrollIntoView(this._listBox.selectedItem, false);
                }
                this.fireUpdateLayoutEndEvent();
            };
            IntellisenseMenu.prototype.show = function () {
                var _this = this;
                if(this._isAttached) {
                    return;
                }
                this._isAttached = true;
                this.suppressMenu = false;
                this.updateLayout(true);
                this._listBox.intellisenseChoiceSelected = function (intellisenseChoice, choiceCommitSource) {
                    return _this.listBox_intellisenseChoiceSelected(intellisenseChoice, choiceCommitSource);
                };
                this._listBox.selectedItemChanged = function (newItem) {
                    return _this.listBox_selectedItemChanged(newItem);
                };
                this._textEditorBridge.onCaptureKeyDown = function (keyEvent) {
                    return _this.editor_captureKeyDown(keyEvent);
                };
                this._listBox.rootElement.setAttribute("aria-expanded", "true");
                if(this._listBox.selectedItem) {
                    this.listBox_selectedItemChanged(this._listBox.selectedItem);
                }
                if(this._onOpened) {
                    this._onOpened();
                }
            };
            IntellisenseMenu.prototype.hide = function () {
                if(!this._isAttached) {
                    return;
                }
                this._isAttached = false;
                if(this._onClosing) {
                    this._onClosing();
                }
                this._textEditorBridge.setActiveDescendant(null);
                this._listBox.intellisenseChoiceSelected = null;
                this._listBox.selectedItemChanged = null;
                this._textEditorBridge.onCaptureKeyDown = null;
                this._listBox.rootElement.style.display = "none";
                this._listBox.rootElement.removeAttribute("aria-expanded");
            };
            IntellisenseMenu.prototype.listBox_intellisenseChoiceSelected = function (intellisenseChoice, commitSource) {
                this.fireValueCommitted(intellisenseChoice, commitSource);
            };
            IntellisenseMenu.prototype.listBox_selectedItemChanged = function (newItem) {
                this._selectedOption = newItem;
                this._textEditorBridge.setActiveDescendant(this._listBox.itemContainers[newItem.index].rootElement.id);
                if(this._onSelectionChanged) {
                    this._onSelectionChanged(newItem);
                }
            };
            IntellisenseMenu.prototype.editor_captureKeyDown = function (keyEvent) {
                if(this.isDeferringLayout) {
                    return;
                }
                if(keyEvent.keyCode == Common.KeyCodes.ARROW_UP) {
                    this._listBox.selectedIndex = this._listBox.selectedIndex <= 0 ? 0 : this._listBox.selectedIndex - 1;
                    this._listBox.scrollIntoView(this._listBox.selectedItem, true);
                    keyEvent.preventDefault();
                    return;
                } else if(keyEvent.keyCode == Common.KeyCodes.ARROW_DOWN) {
                    this._listBox.selectedIndex = this._listBox.selectedIndex == this._listBox.listItems.length - 1 ? this._listBox.listItems.length - 1 : this._listBox.selectedIndex + 1;
                    this._listBox.scrollIntoView(this._listBox.selectedItem, false);
                    keyEvent.preventDefault();
                    return;
                } else if(keyEvent.keyCode == Common.KeyCodes.ENTER) {
                    if(this.fireSelectedValueCommitted(Intellisense.ChoiceCommitSource.Enter)) {
                        keyEvent.preventDefault();
                    }
                    return;
                } else if(keyEvent.keyCode == Common.KeyCodes.TAB) {
                    if(this.fireSelectedValueCommitted(Intellisense.ChoiceCommitSource.Tab)) {
                        keyEvent.preventDefault();
                    }
                    return;
                } else if(keyEvent.keyCode == Common.KeyCodes.SPACE) {
                    this.hide();
                    return;
                } else if(keyEvent.keyCode == Common.KeyCodes.ESCAPE) {
                    this.hide();
                    keyEvent.preventDefault();
                    keyEvent.stopImmediatePropagation();
                    this.suppressMenu = true;
                    return;
                }
            };
            IntellisenseMenu.prototype.fireValueCommitted = function (intellisenseChoice, commitSource) {
                if(this._onChoiceCommitted && intellisenseChoice) {
                    this._onChoiceCommitted(intellisenseChoice, commitSource);
                    return true;
                }
                return false;
            };
            IntellisenseMenu.prototype.fireSelectedValueCommitted = function (commitSource) {
                if(this._listBox && this._listBox.selectedItem !== null) {
                    return this.fireValueCommitted(this._listBox.selectedItem, commitSource);
                }
                return false;
            };
            IntellisenseMenu.prototype.fireSetFilterStartEvent = function () {
                if(this._traceProvider) {
                    this._traceProvider.fireSetFilterStartEvent();
                }
            };
            IntellisenseMenu.prototype.fireSetFilterEndEvent = function () {
                if(this._traceProvider) {
                    this._traceProvider.fireSetFilterEndEvent();
                }
            };
            IntellisenseMenu.prototype.fireUpdateLayoutStartEvent = function () {
                if(this._traceProvider) {
                    this._traceProvider.fireUpdateLayoutStartEvent();
                }
            };
            IntellisenseMenu.prototype.fireUpdateLayoutEndEvent = function () {
                if(this._traceProvider) {
                    this._traceProvider.fireUpdateLayoutEndEvent();
                }
            };
            return IntellisenseMenu;
        })();
        Intellisense.IntellisenseMenu = IntellisenseMenu;        
    })(Common.Intellisense || (Common.Intellisense = {}));
    var Intellisense = Common.Intellisense;
})(Common || (Common = {}));
//@ sourceMappingURL=intellisenseMenu.js.map

// intellisenseProviderBase.ts
var Common;
(function (Common) {
    (function (Intellisense) {
        var GetIntellisenseChoicesCancelToken = (function () {
            function GetIntellisenseChoicesCancelToken() {
                this._isCanceled = false;
            }
            Object.defineProperty(GetIntellisenseChoicesCancelToken.prototype, "isCanceled", {
                get: function () {
                    return this._isCanceled;
                },
                enumerable: true,
                configurable: true
            });
            GetIntellisenseChoicesCancelToken.prototype.cancel = function () {
            };
            return GetIntellisenseChoicesCancelToken;
        })();
        Intellisense.GetIntellisenseChoicesCancelToken = GetIntellisenseChoicesCancelToken;        
        var IntellisenseProviderBase = (function () {
            function IntellisenseProviderBase() {
                this._lastTextValue = "";
                this._lastSearchExpression = "";
                this._searchExpressionUpdated = false;
                this._currentSearchToken = "";
                this._currentSearchTokenStart = -1;
                this._currentSearchTokenEnd = -1;
                this._currentIntellisenseChoicesPromise = null;
                this._currentIntellisenseChoices = null;
                this._performingCommit = false;
            }
            Object.defineProperty(IntellisenseProviderBase.prototype, "textEditorBridge", {
                get: function () {
                    return this._intellisenseContext.textEditorBridge;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(IntellisenseProviderBase.prototype, "intellisenseMenu", {
                get: function () {
                    return this._intellisenseContext.intellisenseMenu;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(IntellisenseProviderBase.prototype, "currentSearchToken", {
                get: function () {
                    return this._currentSearchToken;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(IntellisenseProviderBase.prototype, "currentSearchTokenStart", {
                get: function () {
                    return this._currentSearchTokenStart;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(IntellisenseProviderBase.prototype, "currentSearchTokenEnd", {
                get: function () {
                    return this._currentSearchTokenEnd;
                },
                enumerable: true,
                configurable: true
            });
            IntellisenseProviderBase.prototype.attach = function (intellisenseContext) {
                var _this = this;
                this._intellisenseContext = intellisenseContext;
                this.textEditorBridge.onTextChanged = function (text) {
                    return _this.textEditorBridge_textChanged(text);
                };
                this.textEditorBridge.onCaretPositionChanged = function (caretPosition) {
                    return _this.textEditorBridge_caretPositionChanged(caretPosition);
                };
                this.textEditorBridge.onSelectionLengthChanged = function (selectionLength) {
                    return _this.textEditorBridge_selectionLengthChanged(selectionLength);
                };
                this.textEditorBridge.onMenuRequested = function () {
                    return _this.textEditorBridge_menuRequested();
                };
                this.intellisenseMenu.onSelectionChanged = function (selection) {
                    return _this.intellisenseMenu_selectionChanged(selection);
                };
                this.intellisenseMenu.onChoiceCommitted = function (choice, commitSource) {
                    return _this.intellisenseMenu_choiceCommitted(choice, commitSource);
                };
                this.intellisenseMenu.onClosing = function () {
                    return _this.intellisenseMenu_closing();
                };
                this._lastTextValue = this.textEditorBridge.text;
            };
            IntellisenseProviderBase.prototype.detach = function () {
                if(this._currentIntellisenseChoicesPromise) {
                    this._currentIntellisenseChoicesPromise.cancel();
                    this._currentIntellisenseChoicesPromise = null;
                }
                this._currentSearchToken = "";
                this._currentSearchTokenStart = -1;
                this._currentSearchTokenEnd = -1;
                this._currentIntellisenseChoices = null;
                this._lastTextValue = "";
                this.textEditorBridge.onTextChanged = null;
                this.textEditorBridge.onCaretPositionChanged = null;
                this.textEditorBridge.onSelectionLengthChanged = null;
                this.textEditorBridge.onMenuRequested = null;
                this.intellisenseMenu.onSelectionChanged = null;
                this.intellisenseMenu.onChoiceCommitted = null;
                this.intellisenseMenu.onClosing = null;
                this._intellisenseContext = null;
            };
            Object.defineProperty(IntellisenseProviderBase.prototype, "onIntellisenseResultsAvailable", {
                get: function () {
                    return this._onIntellisenseResultsAvailable;
                },
                set: function (value) {
                    this._onIntellisenseResultsAvailable = value;
                },
                enumerable: true,
                configurable: true
            });
            IntellisenseProviderBase.prototype.getCurrentFilteredIntellisenseCompletionList = function () {
                if(this._currentIntellisenseChoices && this._currentIntellisenseChoices.length > 0) {
                    return this.intellisenseMenu.filteredIntellisenseChoices;
                }
                return [];
            };
            IntellisenseProviderBase.prototype.clearLastValues = function () {
                this._currentSearchToken = "";
                this._currentSearchTokenStart = -1;
                this._currentSearchTokenEnd = -1;
                this._currentIntellisenseChoices = null;
                this._lastTextValue = "";
            };
            IntellisenseProviderBase.prototype.getDefaultExpression = function (caretPosition) {
                return {
                    text: "",
                    offset: caretPosition
                };
            };
            IntellisenseProviderBase.prototype.getCurrentExpression = function (text, caretPosition) {
                this.fireGetCurrentExpressionStartEvent();
                var startSubStr = text.substr(0, caretPosition);
                var endSubStr = text.substr(caretPosition);
                var nonResult = {
                    text: "",
                    offset: caretPosition
                };
                var currentLineStartMatch = startSubStr.match(/.+$/);
                var nextCharIsInsideSingleQuoteString = false;
                var nextCharIsInsideDoubleQuoteString = false;
                var nextCharIsEscaped = false;
                if(currentLineStartMatch && currentLineStartMatch.length > 0) {
                    var currentLineStart = currentLineStartMatch[0];
                    for(var i = 0; i < currentLineStart.length; ++i) {
                        var nextCharIsInsideString = nextCharIsInsideSingleQuoteString || nextCharIsInsideDoubleQuoteString;
                        if(currentLineStart[i] === "\\" && nextCharIsInsideString) {
                            nextCharIsEscaped = true;
                        } else {
                            if(currentLineStart[i] === "'" && !nextCharIsEscaped) {
                                nextCharIsInsideSingleQuoteString = !nextCharIsInsideSingleQuoteString && !nextCharIsInsideDoubleQuoteString;
                            } else if(currentLineStart[i] === "\"" && !nextCharIsEscaped) {
                                nextCharIsInsideDoubleQuoteString = !nextCharIsInsideSingleQuoteString && !nextCharIsInsideDoubleQuoteString;
                            }
                            nextCharIsEscaped = false;
                        }
                    }
                    if(nextCharIsInsideSingleQuoteString || nextCharIsInsideDoubleQuoteString) {
                        this.fireGetCurrentExpressionEndEvent();
                        return nonResult;
                    }
                }
                var varMatch = startSubStr.match(/var\s+\S+$/);
                if(varMatch && varMatch.length > 0) {
                    this.fireGetCurrentExpressionEndEvent();
                    return nonResult;
                }
                var startMatch = startSubStr.match(/[\w\.$]+$/);
                var expressionStart = "";
                if(startMatch) {
                    expressionStart = startMatch[0];
                }
                var endMatch = endSubStr.match(/^[\w$]+/);
                var expressionEnd = "";
                if(endMatch) {
                    expressionEnd = endMatch[0];
                }
                var resultText = expressionStart + expressionEnd;
                if(resultText.match(/^\d/)) {
                    this.fireGetCurrentExpressionEndEvent();
                    return nonResult;
                }
                this.fireGetCurrentExpressionEndEvent();
                return {
                    text: expressionStart + expressionEnd,
                    offset: startSubStr.length - expressionStart.length
                };
            };
            IntellisenseProviderBase.prototype.getSearchTokenFromFullExpression = function (expression) {
                var result = {
                    text: "",
                    offset: expression.length
                };
                var match = expression.match(/[\w$]+$/);
                if(match && match.length > 0) {
                    result.text = match[0];
                    result.offset = expression.length - result.text.length;
                    return result;
                }
                return result;
            };
            IntellisenseProviderBase.prototype.getIntellisenseChoices = function (searchExpression, completeCallback, cancelToken) {
                completeCallback(null);
            };
            IntellisenseProviderBase.prototype.onMenuSelectionChanged = function (value) {
            };
            IntellisenseProviderBase.prototype.onMenuChoiceCommitted = function (value, commitSource) {
                this.textEditorBridge.insertText(this.currentSearchTokenStart, this.currentSearchTokenEnd, value.text);
            };
            IntellisenseProviderBase.prototype.onMenuClosing = function () {
            };
            IntellisenseProviderBase.prototype.fireGetCurrentExpressionStartEvent = function () {
            };
            IntellisenseProviderBase.prototype.fireGetCurrentExpressionEndEvent = function () {
            };
            IntellisenseProviderBase.prototype.fireUpdateIntellisenseStartEvent = function () {
            };
            IntellisenseProviderBase.prototype.fireUpdateIntellisenseEndEvent = function () {
            };
            IntellisenseProviderBase.prototype.getIntellisenseChoicesAsync = function (searchExpression) {
                var _this = this;
                var cancelToken = new GetIntellisenseChoicesCancelToken();
                return new Plugin.Promise(function (complete) {
                    _this.getIntellisenseChoices(searchExpression, complete, cancelToken);
                }, function () {
                    cancelToken.cancel();
                });
            };
            IntellisenseProviderBase.prototype.updateIntellisense = function (text, caretPosition, forceMenuOpen) {
                var _this = this;
                if(this._performingCommit) {
                    return;
                }
                var expression = this.getCurrentExpression(text, caretPosition);
                if(expression.text.length == 0 && forceMenuOpen === true) {
                    expression = this.getDefaultExpression(caretPosition);
                }
                if(expression.text.length > 0) {
                    this.fireUpdateIntellisenseStartEvent();
                    var newSearchToken = this.getSearchTokenFromFullExpression(expression.text);
                    var searchTokenUpdated = newSearchToken.text != this._currentSearchToken || forceMenuOpen === true;
                    var searchTokenIsFresh = (!newSearchToken.text.match("^" + this._currentSearchToken) && !this._currentSearchToken.match("^" + newSearchToken.text)) || newSearchToken.text.length === 1;
                    this._currentSearchToken = newSearchToken.text;
                    this._currentSearchTokenEnd = expression.offset + expression.text.length;
                    this._currentSearchTokenStart = this._currentSearchTokenEnd - this._currentSearchToken.length;
                    var searchExpression = expression.text.substr(0, newSearchToken.offset - 1);
                    var searchRequiresNewPromise = (searchTokenUpdated && searchTokenIsFresh) || this._lastSearchExpression !== searchExpression;
                    var newSearchExpression = this._searchExpressionUpdated;
                    this._searchExpressionUpdated = false;
                    if(searchRequiresNewPromise || !this._currentIntellisenseChoices) {
                        if(this._currentIntellisenseChoicesPromise) {
                            this._currentIntellisenseChoicesPromise.cancel();
                            this._currentIntellisenseChoicesPromise = null;
                        }
                        this.intellisenseMenu.isOpen = false;
                        if(expression.text.indexOf(".") != 0 && expression.text.indexOf("..") < 0) {
                            this._currentIntellisenseChoicesPromise = this.getIntellisenseChoicesAsync(searchExpression);
                            this._lastSearchExpression = searchExpression;
                            newSearchExpression = true;
                        }
                    }
                    var newCharWasWhitespace = false;
                    if(caretPosition > 0 && text.length >= caretPosition) {
                        var lastChar = text[caretPosition - 1];
                        newCharWasWhitespace = !!lastChar.match(/\s/);
                    }
                    var menuWillBeOpen = this.intellisenseMenu.isOpen || forceMenuOpen === true;
                    if(this._lastTextValue.length == (text.length - 1) && !newCharWasWhitespace && (this._currentSearchToken.length == 1 || newSearchExpression)) {
                        menuWillBeOpen = true;
                    } else {
                        this._searchExpressionUpdated = newSearchExpression;
                    }
                    if(this._currentIntellisenseChoicesPromise) {
                        this._currentIntellisenseChoicesPromise.done(function (result) {
                            _this._currentIntellisenseChoices = result;
                            _this._currentIntellisenseChoicesPromise = null;
                            _this.updateMenu(text, searchTokenUpdated, menuWillBeOpen, forceMenuOpen);
                        });
                    } else {
                        this.updateMenu(text, searchTokenUpdated, menuWillBeOpen, forceMenuOpen);
                    }
                } else {
                    this.intellisenseMenu.isOpen = false;
                    this.intellisenseMenu.intellisenseChoices = null;
                    this._currentSearchToken = "";
                    this._currentSearchTokenStart = -1;
                    this._currentSearchTokenEnd = -1;
                    this._currentIntellisenseChoices = null;
                    this.fireOnIntellisenseResultsAvailable();
                }
                this._lastTextValue = text;
            };
            IntellisenseProviderBase.prototype.updateMenu = function (text, searchTokenUpdated, menuWillBeOpen, forceMenuOpen) {
                if(this._currentIntellisenseChoices && this._currentIntellisenseChoices.length > 0) {
                    if(menuWillBeOpen) {
                        if(this.intellisenseMenu.intellisenseChoices != this._currentIntellisenseChoices) {
                            this.intellisenseMenu.intellisenseChoices = this._currentIntellisenseChoices;
                            searchTokenUpdated = true;
                        }
                        if(searchTokenUpdated) {
                            this.intellisenseMenu.setFilter(this._currentSearchToken);
                        }
                        this.fireOnIntellisenseResultsAvailable();
                    }
                    if(forceMenuOpen) {
                        this.intellisenseMenu.forceOpen();
                    } else {
                        this.intellisenseMenu.isOpen = menuWillBeOpen;
                    }
                } else {
                    this.fireOnIntellisenseResultsAvailable();
                }
            };
            IntellisenseProviderBase.prototype.fireOnIntellisenseResultsAvailable = function () {
                if(this._onIntellisenseResultsAvailable) {
                    this._onIntellisenseResultsAvailable();
                }
            };
            IntellisenseProviderBase.prototype.textEditorBridge_textChanged = function (text) {
                this.updateIntellisense(text, this.textEditorBridge.caretPosition);
            };
            IntellisenseProviderBase.prototype.textEditorBridge_caretPositionChanged = function (caretPosition) {
                if(this.textEditorBridge.selectionLength == 0) {
                    this.updateIntellisense(this.textEditorBridge.text, caretPosition);
                }
            };
            IntellisenseProviderBase.prototype.textEditorBridge_selectionLengthChanged = function (selectionLength) {
                if(selectionLength > 0) {
                    this.intellisenseMenu.isOpen = false;
                }
            };
            IntellisenseProviderBase.prototype.textEditorBridge_menuRequested = function () {
                this.updateIntellisense(this.textEditorBridge.text, this.textEditorBridge.caretPosition, true);
            };
            IntellisenseProviderBase.prototype.intellisenseMenu_selectionChanged = function (value) {
                this.onMenuSelectionChanged(value);
            };
            IntellisenseProviderBase.prototype.intellisenseMenu_choiceCommitted = function (value, commitSource) {
                this._performingCommit = true;
                this.onMenuChoiceCommitted(value, commitSource);
                this.intellisenseMenu.isOpen = false;
                this._lastTextValue = this.textEditorBridge.text;
                this.textEditorBridge.focusEditor();
                this._performingCommit = false;
            };
            IntellisenseProviderBase.prototype.intellisenseMenu_closing = function () {
                this.onMenuClosing();
            };
            return IntellisenseProviderBase;
        })();
        Intellisense.IntellisenseProviderBase = IntellisenseProviderBase;        
    })(Common.Intellisense || (Common.Intellisense = {}));
    var Intellisense = Common.Intellisense;
})(Common || (Common = {}));
//@ sourceMappingURL=intellisenseProviderBase.js.map

// staticContentProvider.ts
var Common;
(function (Common) {
    (function (Intellisense) {
        var StaticContentProvider = (function () {
            function StaticContentProvider(_breakUpFilterTextByWhitespace) {
                if (typeof _breakUpFilterTextByWhitespace === "undefined") { _breakUpFilterTextByWhitespace = true; }
                this._breakUpFilterTextByWhitespace = _breakUpFilterTextByWhitespace;
            }
            StaticContentProvider.prototype.attach = function (intellisenseContext) {
                var _this = this;
                this._intellisenseContext = intellisenseContext;
                this._intellisenseContext.textEditorBridge.onTextChanged = function (text) {
                    return _this.textEditorBridge_textChanged(text);
                };
                this._intellisenseContext.textEditorBridge.onCaretPositionChanged = function (caretPosition) {
                    return _this.textEditorBridge_caretPositionChanged(caretPosition);
                };
                this._intellisenseContext.textEditorBridge.onSelectionLengthChanged = function (selectionLength) {
                    return _this.textEditorBridge_selectionLengthChanged(selectionLength);
                };
                this._intellisenseContext.textEditorBridge.onMenuRequested = function () {
                    return _this.textEditorBridge_menuRequested();
                };
                this._intellisenseContext.intellisenseMenu.onChoiceCommitted = function (choice, commitSource) {
                    return _this.intellisenseMenu_choiceCommitted(choice, commitSource);
                };
                this._intellisenseContext.intellisenseMenu.intellisenseChoices = this._choices;
            };
            StaticContentProvider.prototype.detach = function () {
                this._intellisenseContext.textEditorBridge.onTextChanged = null;
                this._intellisenseContext.textEditorBridge.onCaretPositionChanged = null;
                this._intellisenseContext.textEditorBridge.onSelectionLengthChanged = null;
                this._intellisenseContext.textEditorBridge.onMenuRequested = null;
                this._intellisenseContext.intellisenseMenu.onSelectionChanged = null;
                this._intellisenseContext.intellisenseMenu.onChoiceCommitted = null;
                this._intellisenseContext.intellisenseMenu.onClosing = null;
                this._intellisenseContext = null;
            };
            Object.defineProperty(StaticContentProvider.prototype, "choices", {
                get: function () {
                    return this._choices;
                },
                set: function (theChoices) {
                    this._choices = theChoices;
                    if(this._onIntellisenseResultsAvailable) {
                        this._onIntellisenseResultsAvailable();
                    }
                    if(this._intellisenseContext) {
                        this._intellisenseContext.intellisenseMenu.intellisenseChoices = theChoices;
                    }
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(StaticContentProvider.prototype, "onIntellisenseResultsAvailable", {
                get: function () {
                    return this._onIntellisenseResultsAvailable;
                },
                set: function (value) {
                    this._onIntellisenseResultsAvailable = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(StaticContentProvider.prototype, "onShouldOpenOnTextChange", {
                get: function () {
                    return this._onShouldOpenOnTextChange;
                },
                set: function (value) {
                    this._onShouldOpenOnTextChange = value;
                },
                enumerable: true,
                configurable: true
            });
            StaticContentProvider.prototype.getCurrentFilteredIntellisenseCompletionList = function () {
                return this._intellisenseContext.intellisenseMenu.filteredIntellisenseChoices;
            };
            StaticContentProvider.prototype.clearLastValues = function () {
            };
            StaticContentProvider.prototype.onMenuChoiceCommitted = function (value, commitSource) {
                this.closeMenu();
                this.insertText(this._token.leftIndex, this._token.rightIndex, value.text);
            };
            StaticContentProvider.prototype.insertText = function (leftIndex, rightIndex, text) {
                this._intellisenseContext.textEditorBridge.insertText(leftIndex, rightIndex, text);
            };
            StaticContentProvider.prototype.updateIntellisense = function (text, caretPosition, forceMenuOpen) {
                this._token = this.findTokenWhereCaretResides(text, caretPosition);
                this.setFilter(this._token.text);
                if(forceMenuOpen || (this._choices && this._choices.length > 0 && this._token.text && this._token.text.length > 0) && (!this._onShouldOpenOnTextChange || this._onShouldOpenOnTextChange(text))) {
                    this.openMenu(forceMenuOpen);
                } else {
                    this.closeMenu();
                }
            };
            StaticContentProvider.prototype.setFilter = function (filterText) {
                this._intellisenseContext.intellisenseMenu.setFilter(filterText);
            };
            StaticContentProvider.prototype.openMenu = function (forceMenuOpen) {
                if(forceMenuOpen) {
                    this._intellisenseContext.intellisenseMenu.forceOpen();
                } else {
                    this._intellisenseContext.intellisenseMenu.isOpen = true;
                }
            };
            StaticContentProvider.prototype.closeMenu = function () {
                this._intellisenseContext.intellisenseMenu.isOpen = false;
            };
            StaticContentProvider.prototype.findTokenWhereCaretResides = function (text, caretPosition) {
                if(!this._breakUpFilterTextByWhitespace) {
                    return {
                        leftIndex: 0,
                        rightIndex: text.length,
                        text: text
                    };
                }
                var left = caretPosition;
                while(!StaticContentProvider.isAtLeftEndOrHasWhiteSpaceToTheLeft(text, left - 1)) {
                    left--;
                }
                var right = caretPosition;
                while(!StaticContentProvider.isAtRightEndOrHasWhiteSpaceToTheRight(text, right)) {
                    right++;
                }
                return {
                    leftIndex: left,
                    rightIndex: (right),
                    text: text.substring(left, right)
                };
            };
            StaticContentProvider.isAtLeftEndOrHasWhiteSpaceToTheLeft = function isAtLeftEndOrHasWhiteSpaceToTheLeft(text, position) {
                if(position < 0) {
                    return true;
                }
                var ch = text.charAt(position);
                return ch === " " || ch === "\t";
            };
            StaticContentProvider.isAtRightEndOrHasWhiteSpaceToTheRight = function isAtRightEndOrHasWhiteSpaceToTheRight(text, position) {
                if(position >= text.length) {
                    return true;
                }
                var ch = text.charAt(position);
                return ch === " " || ch === "\t";
            };
            StaticContentProvider.prototype.textEditorBridge_textChanged = function (text) {
                this.updateIntellisense(text, this._intellisenseContext.textEditorBridge.caretPosition);
            };
            StaticContentProvider.prototype.textEditorBridge_caretPositionChanged = function (caretPosition) {
                if(this._intellisenseContext.textEditorBridge.selectionLength == 0) {
                    this.updateIntellisense(this._intellisenseContext.textEditorBridge.text, caretPosition);
                }
            };
            StaticContentProvider.prototype.textEditorBridge_selectionLengthChanged = function (selectionLength) {
                if(selectionLength > 0) {
                    this._intellisenseContext.intellisenseMenu.isOpen = false;
                }
            };
            StaticContentProvider.prototype.textEditorBridge_menuRequested = function () {
                this.updateIntellisense(this._intellisenseContext.textEditorBridge.text, this._intellisenseContext.textEditorBridge.caretPosition, true);
            };
            StaticContentProvider.prototype.intellisenseMenu_choiceCommitted = function (value, commitSource) {
                this.onMenuChoiceCommitted(value, commitSource);
            };
            return StaticContentProvider;
        })();
        Intellisense.StaticContentProvider = StaticContentProvider;        
    })(Common.Intellisense || (Common.Intellisense = {}));
    var Intellisense = Common.Intellisense;
})(Common || (Common = {}));
//@ sourceMappingURL=staticContentProvider.js.map

// intellisenseRemoteHelpers.ts
var Common;
(function (Common) {
    (function (Intellisense) {
        var IntellisenseRemoteHelpers = (function () {
            function IntellisenseRemoteHelpers(context) {
                this._context = context;
            }
            IntellisenseRemoteHelpers.jsKeywords = [
                "break", 
                "case", 
                "catch", 
                "const", 
                "continue", 
                "debugger", 
                "default", 
                "delete", 
                "do", 
                "else", 
                "finally", 
                "for", 
                "function", 
                "if", 
                "in", 
                "instanceof", 
                "let", 
                "new", 
                "return", 
                "switch", 
                "this", 
                "throw", 
                "try", 
                "var", 
                "void", 
                "while", 
                "with", 
                "typeof", 
                "false", 
                "true", 
                "cd", 
                "dir", 
                "select"
            ];
            IntellisenseRemoteHelpers.prototype.getIntellisenseItemsForExpression = function (expression) {
                return this.getIntellisenseItemsForExpressionUsingWindowContext(expression, this._context.currentWindowContext);
            };
            IntellisenseRemoteHelpers.prototype.getIntellisenseItemsForExpressionUsingWindowContext = function (expression, windowContext) {
                var current = this.getObjectContextForExpressionUsingEvaluator(expression, windowContext, IntellisenseRemoteHelpers.evaluateProperty);
                var includeKeywords = expression.length === 0;
                return this.getIntellisenseItemsForObjectContext(current, IntellisenseRemoteHelpers.getObjectContextPropertiesNames, includeKeywords);
            };
            IntellisenseRemoteHelpers.evaluateProperty = function evaluateProperty(object, propertyName, currentWindowContext, retrieveProperty) {
                var getPropertyDescriptor = function (object, propertyName) {
                    if(object) {
                        try  {
                            var descriptor = currentWindowContext.Object.getOwnPropertyDescriptor(object, propertyName);
                            if(descriptor) {
                                return descriptor;
                            } else {
                                return getPropertyDescriptor(currentWindowContext.Object.getPrototypeOf(object), propertyName);
                            }
                        } catch (e) {
                            if(e.name === "TypeError") {
                                return {
                                };
                            } else {
                                return;
                            }
                        }
                    }
                    return object;
                };
                var getValueProperty = function (object, propertyName, descriptor) {
                    if(descriptor) {
                        if(typeof descriptor.value !== "undefined" && descriptor.value !== null) {
                            return descriptor.value;
                        } else if(descriptor.get && /\[native code\]/.test(descriptor.get.toString())) {
                            return retrieveProperty(object, propertyName);
                        } else if(typeof descriptor.get === "undefined") {
                            return retrieveProperty(object, propertyName);
                        }
                    }
                    return undefined;
                };
                return object && getValueProperty(object, propertyName, getPropertyDescriptor(object, propertyName));
            };
            IntellisenseRemoteHelpers.getObjectContextPropertiesNames = function getObjectContextPropertiesNames(context, isCrossSiteWindow) {
                var propertyNames = [];
                if(context.object) {
                    var currentType = typeof context.object;
                    if(currentType === "string") {
                        context.object = new context.windowContext.String();
                    } else if((context.object).constructor === context.windowContext.Array) {
                        context.object = new context.windowContext.Array();
                    } else if(currentType !== "object" || currentType !== "function") {
                        context.object = new context.windowContext.Object(context.object);
                    }
                    if(isCrossSiteWindow(context.windowContext, context.object)) {
                        context.object = context.windowContext = dom.getCrossSiteWindow(context.windowContext, context.object);
                    }
                    var currentPropertyNames = context.windowContext.Object.getOwnPropertyNames(context.object);
                    if(currentPropertyNames) {
                        propertyNames = currentPropertyNames;
                    }
                    var prototype = context.windowContext.Object.getPrototypeOf(context.object);
                    while(prototype) {
                        var prototypeProperties = context.windowContext.Object.getOwnPropertyNames(prototype);
                        propertyNames = Array.prototype.concat.call(propertyNames, prototypeProperties);
                        prototype = context.windowContext.Object.getPrototypeOf(prototype);
                    }
                }
                return propertyNames;
            };
            IntellisenseRemoteHelpers.prototype.getObjectContextForExpressionUsingEvaluator = function (expression, currentWindowContext, evaluator) {
                var items = expression.split(".");
                var current = currentWindowContext;
                for(var i = 0; i < items.length && items[i].length > 0; ++i) {
                    var retrievePropertyFunc = Common.PropertyEvaluationIgnoreList.propertyEvaluationFunction(currentWindowContext, current);
                    current = evaluator(current, items[i], currentWindowContext, retrievePropertyFunc);
                    if(Common.RemoteHelpers.isCrossSiteWindow(currentWindowContext, current)) {
                        current = currentWindowContext = dom.getCrossSiteWindow(currentWindowContext, current);
                    }
                }
                return {
                    object: current,
                    windowContext: currentWindowContext
                };
            };
            IntellisenseRemoteHelpers.prototype.getIntellisenseItemsForObjectContext = function (context, propertyNameCallback, includeKeywords) {
                var propertyNames = propertyNameCallback(context, Common.RemoteHelpers.isCrossSiteWindow);
                if(includeKeywords) {
                    for(var keyIdx = 0; keyIdx < IntellisenseRemoteHelpers.jsKeywords.length; ++keyIdx) {
                        Array.prototype.push.call(propertyNames, IntellisenseRemoteHelpers.jsKeywords[keyIdx]);
                    }
                }
                propertyNames = Array.prototype.sort.call(propertyNames, function (a, b) {
                    var simpleCompare = function (a, b) {
                        if(a < b) {
                            return -1;
                        } else if(a > b) {
                            return 1;
                        } else {
                            return 0;
                        }
                    };
                    var result = simpleCompare(a.toLowerCase(), b.toLowerCase());
                    if(result === 0) {
                        return simpleCompare(b, a);
                    } else {
                        return result;
                    }
                });
                for(var i = 0; i < propertyNames.length; ) {
                    if(String.prototype.match.call(propertyNames[i], /^\d/)) {
                        Array.prototype.splice.call(propertyNames, i, 1);
                    } else if(i > 0 && propertyNames[i - 1] === propertyNames[i]) {
                        Array.prototype.splice.call(propertyNames, i, 1);
                    } else {
                        i++;
                    }
                }
                var choices = [];
                for(var i = 0; i < propertyNames.length; ++i) {
                    choices.push({
                        name: propertyNames[i],
                        info: ""
                    });
                }
                return {
                    choices: choices
                };
            };
            return IntellisenseRemoteHelpers;
        })();
        Intellisense.IntellisenseRemoteHelpers = IntellisenseRemoteHelpers;        
    })(Common.Intellisense || (Common.Intellisense = {}));
    var Intellisense = Common.Intellisense;
})(Common || (Common = {}));
//@ sourceMappingURL=intellisenseRemoteHelpers.js.map

// objectTreeView.ts
var Common;
(function (Common) {
    (function (ObjectView) {
        "use strict";
        var Measurements = (function () {
            function Measurements() {
                this._cellOffset = 0;
                this._rowHeight = 0;
                this._unitEx = 0;
            }
            Object.defineProperty(Measurements.prototype, "cellOffset", {
                get: function () {
                    return this._cellOffset;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(Measurements.prototype, "rowHeight", {
                get: function () {
                    return this._rowHeight;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(Measurements.prototype, "unitEx", {
                get: function () {
                    return this._unitEx;
                },
                enumerable: true,
                configurable: true
            });
            Measurements.prototype.update = function (container) {
                var measurementContainer = DomHelpers.createElement("div", "listview-grid");
                measurementContainer.style.display = "block";
                measurementContainer.style.position = "absolute";
                measurementContainer.style.left = "-5000px";
                measurementContainer.style.top = "-5000px";
                measurementContainer.style.width = "1000px";
                measurementContainer.style.height = "500px";
                (container || document.body).appendChild(measurementContainer);
                var row = DomHelpers.createElement("div", "listview-grid-row grid-row-normal");
                row.tabIndex = -1;
                row.setAttribute("role", "listitem");
                measurementContainer.appendChild(row);
                var cell = DomHelpers.createElement("div", "listview-grid-cell");
                cell.style.width = "100px";
                cell.innerText = "1";
                row.appendChild(cell);
                this._rowHeight = row.offsetHeight;
                this._cellOffset = cell.offsetWidth - 100;
                var textUnit = DomHelpers.createElement("div");
                textUnit.style.overflow = "hidden";
                textUnit.style.width = "1em";
                textUnit.style.height = "1ex";
                cell.appendChild(textUnit);
                this._unitEx = textUnit.offsetHeight;
                (container || document.body).removeChild(measurementContainer);
            };
            return Measurements;
        })();
        ObjectView.Measurements = Measurements;        
        (function (DomHelpers) {
            function createElement(type, className) {
                var element = document.createElement(type);
                if(className) {
                    element.className = className;
                }
                return element;
            }
            DomHelpers.createElement = createElement;
            function findClosestElement(element, selector, within) {
                var stop = within || document.body;
                var closest = element;
                while(closest && closest !== stop) {
                    if(closest.msMatchesSelector(selector)) {
                        return closest;
                    }
                    closest = closest.parentElement;
                }
                return null;
            }
            DomHelpers.findClosestElement = findClosestElement;
        })(ObjectView.DomHelpers || (ObjectView.DomHelpers = {}));
        var DomHelpers = ObjectView.DomHelpers;
        var ObjectTreeView = (function () {
            function ObjectTreeView(container, toggleCallback, selectCallback, editCallback, clickCallback, renderFunction) {
                this._isTabbingOut = false;
                this._delayedRenderRequestCount = 0;
                this._containerElement = container;
                this._toggleCallback = toggleCallback;
                this._selectCallback = selectCallback;
                this._editCallback = editCallback;
                this._clickCallback = clickCallback;
                this._nameColumnWidth = ObjectTreeView._defaultColumnSize;
                this._isInitialResize = true;
                this._autoScrollEnabled = true;
                this._scrollPadding = 5;
                this._hasIndent = true;
                this._renderFunction = renderFunction;
                if(!this._renderFunction) {
                    this._renderFunction = function (expression, msec, language) {
                        return window.setTimeout(expression, msec, language);
                    };
                }
                this.initialize();
            }
            ObjectTreeView._defaultColumnSize = 170;
            ObjectTreeView._indentWidth = 16;
            ObjectTreeView._maxSpacerSize = 1500000;
            ObjectTreeView._minColumnSize = 50;
            ObjectTreeView._separatorOffset = 8;
            ObjectTreeView._maxDelayedRenderRequestCount = 500;
            ObjectTreeView._delayedRenderInterval = 50;
            ObjectTreeView.EXPAND_ROW = 1;
            ObjectTreeView.COLLAPSE_ROW = -1;
            Object.defineProperty(ObjectTreeView.prototype, "onUpdated", {
                get: function () {
                    return this._onUpdated;
                },
                set: function (callback) {
                    this._onUpdated = callback;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(ObjectTreeView.prototype, "postRenderCallback", {
                set: function (callback) {
                    this._postRenderCallback = callback;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(ObjectTreeView.prototype, "notifyToggleCallback", {
                set: function (callback) {
                    this._notifyToggleCallback = callback;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(ObjectTreeView.prototype, "scrollPadding", {
                set: function (value) {
                    this._scrollPadding = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(ObjectTreeView.prototype, "hasIndent", {
                get: function () {
                    return this._hasIndent;
                },
                set: function (value) {
                    this._hasIndent = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(ObjectTreeView.prototype, "onBeforeRendering", {
                set: function (callback) {
                    this._onBeforeRendering = callback;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(ObjectTreeView.prototype, "onRendered", {
                set: function (callback) {
                    this._onRendered = callback;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(ObjectTreeView.prototype, "onBeforeItemToggle", {
                set: function (callback) {
                    this._onBeforeItemToggle = callback;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(ObjectTreeView.prototype, "onItemToggled", {
                set: function (callback) {
                    this._onItemToggled = callback;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(ObjectTreeView.prototype, "onBeforeScroll", {
                set: function (callback) {
                    this._onBeforeScroll = callback;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(ObjectTreeView.prototype, "onScrollCompleted", {
                set: function (callback) {
                    this._onScrollCompleted = callback;
                },
                enumerable: true,
                configurable: true
            });
            ObjectTreeView.prototype.initialize = function () {
                var _this = this;
                this._rootElement = DomHelpers.createElement("div", "listview");
                this._rootElement.setAttribute("tabindex", "1");
                this._rootElement.setAttribute("role", "tree");
                this._containerElement.appendChild(this._rootElement);
                this._spacerTopElement = DomHelpers.createElement("span", "listview-grid-content-spacer");
                this._rootElement.appendChild(this._spacerTopElement);
                this._rootElement.appendChild(DomHelpers.createElement("div", ""));
                this._gridElement = DomHelpers.createElement("div", "listview-grid");
                this._rootElement.appendChild(this._gridElement);
                this._groupLineElement = DomHelpers.createElement("div", "listview-grid-groupline");
                this._rootElement.appendChild(this._groupLineElement);
                this._separatorElement = DomHelpers.createElement("div", "listview-grid-separator");
                this._separatorElement.style.left = (ObjectTreeView._separatorOffset + this._nameColumnWidth) + "px";
                this._rootElement.appendChild(this._separatorElement);
                this._rootElement.appendChild(DomHelpers.createElement("div", ""));
                this._spacerBottomElement = DomHelpers.createElement("span", "listview-grid-content-spacer");
                this._rootElement.appendChild(this._spacerBottomElement);
                window.addEventListener("resize", function (e) {
                    return _this.onResize(e);
                });
                this._rootElement.addEventListener("scroll", function (e) {
                    return _this.onScroll(e);
                });
                this._rootElement.addEventListener("mousedown", function (e) {
                    return _this.onMouseDown(e);
                });
                this._rootElement.addEventListener("dblclick", function (e) {
                    return _this.onMouseDblClick(e);
                });
                this._rootElement.addEventListener("keydown", function (e) {
                    return _this.onKeyDown(e);
                });
                this._rootElement.addEventListener("copy", function (e) {
                    return _this.onCopy(e);
                });
                this._rootElement.addEventListener("focus", function (e) {
                    return _this.onFocus(e);
                }, true);
                this._rootElement.addEventListener("blur", function (e) {
                    return _this.onBlur(e);
                }, true);
                this._measurements = new Measurements();
                window.setTimeout(function () {
                    _this._measurements.update(_this._containerElement);
                }, 10);
                this.resetViewport();
                this._scrollHeight = 0;
                this._scrollBottom = this._rootElement.clientHeight + this._rootElement.scrollTop;
                this._dataContextMap = {
                };
                this._unfilteredList = [];
                this._filteredList = [];
                this._linesMap = {
                };
                this._errorLabel = toolwindowHelpers.loadString("SingleError", "");
                this._infoLabel = toolwindowHelpers.loadString("SingleMessage", "");
                this._warningLabel = toolwindowHelpers.loadString("SingleWarning", "");
            };
            ObjectTreeView.prototype.resetViewport = function () {
                this._currentViewport = {
                    first: Number.MAX_VALUE,
                    last: -1,
                    scrollTop: 0,
                    spaceTop: 0,
                    spaceBottom: 0,
                    unboundFirst: Number.MAX_VALUE,
                    unboundLast: -1
                };
            };
            ObjectTreeView.prototype.getViewportRowInfo = function () {
                var maxCount = Math.max(0, this._filteredList.length - 1);
                var rh = this._measurements.rowHeight;
                var maxTop = (maxCount + 2) * rh - this._rootElement.clientHeight;
                if(this._rootElement.scrollTop > maxTop) {
                    this._rootElement.scrollTop = maxTop;
                }
                var top = this._rootElement.scrollTop;
                var bottom = top + this._rootElement.clientHeight;
                var unboundFirst = Math.floor(top / rh) - this._scrollPadding;
                var unboundLast = Math.ceil(bottom / rh) + this._scrollPadding;
                var first = Math.min(maxCount, Math.max(0, unboundFirst));
                var last = Math.max(0, Math.min(maxCount, unboundLast));
                var spaceTop = Math.max(0, first * rh);
                var spaceBottom = Math.max(0, (maxCount - last) * rh);
                return {
                    first: first,
                    last: last,
                    scrollTop: top,
                    spaceTop: spaceTop,
                    spaceBottom: spaceBottom,
                    unboundFirst: unboundFirst,
                    unboundLast: unboundLast
                };
            };
            ObjectTreeView.prototype.sizeSpacer = function (spacerElement, height) {
                if(spacerElement.firstChild) {
                    spacerElement.removeChild(spacerElement.firstChild);
                }
                if(height < ObjectTreeView._maxSpacerSize) {
                    spacerElement.style.height = height + "px";
                    spacerElement.style.display = "block";
                } else {
                    var fragment = document.createDocumentFragment();
                    spacerElement.style.height = "auto";
                    spacerElement.style.display = "inline";
                    var div = document.createElement("div");
                    div.style.height = (height % ObjectTreeView._maxSpacerSize) + "px";
                    fragment.appendChild(div);
                    var count = Math.floor(height / ObjectTreeView._maxSpacerSize);
                    for(var i = 0; i < count; i++) {
                        div = document.createElement("div");
                        div.style.height = ObjectTreeView._maxSpacerSize + "px";
                        fragment.appendChild(div);
                    }
                    var span = document.createElement("span");
                    span.style.display = "inline-block";
                    span.appendChild(fragment);
                    spacerElement.appendChild(span);
                }
            };
            ObjectTreeView.prototype.requestRender = function (forceRedraw, selectNewIndex) {
                var _this = this;
                if(!this._delayedRenderCookie) {
                    this._delayedRenderCookie = this._renderFunction(function () {
                        return _this.executePendingRenderRequest(forceRedraw, selectNewIndex);
                    }, ObjectTreeView._delayedRenderInterval);
                } else {
                    this._delayedRenderRequestCount++;
                }
                if(this._delayedRenderRequestCount > ObjectTreeView._maxDelayedRenderRequestCount) {
                    if(this._delayedRenderCookie) {
                        window.clearTimeout(this._delayedRenderCookie);
                    }
                    this.executePendingRenderRequest(forceRedraw, selectNewIndex);
                }
            };
            ObjectTreeView.prototype.executePendingRenderRequest = function (forceRedraw, selectNewIndex) {
                if(this._onBeforeRendering) {
                    this._onBeforeRendering();
                }
                this._delayedRenderCookie = null;
                this._delayedRenderRequestCount = 0;
                this.performRender(forceRedraw, selectNewIndex);
                if(this._delayedScrollFunction) {
                    this._delayedScrollFunction();
                    this._delayedScrollFunction = null;
                }
                if(this._delayedSelectFunction) {
                    this._delayedSelectFunction();
                    this._delayedSelectFunction = null;
                }
            };
            ObjectTreeView.prototype.getLabelForAddedClasses = function (classes) {
                if(!classes) {
                    return "";
                }
                if(classes.lastIndexOf("consoleItemError") >= 0) {
                    return this._errorLabel;
                }
                if(classes.lastIndexOf("consoleItemInfo") >= 0) {
                    return this._infoLabel;
                }
                if(classes.lastIndexOf("consoleItemWarn") >= 0) {
                    return this._warningLabel;
                }
                return "";
            };
            ObjectTreeView.prototype.performRender = function (forceRedraw, selectNewIndex) {
                var _this = this;
                this._ignoreScroll = true;
                var newViewport = this.getViewportRowInfo();
                this._gridElement.style.height = this._gridElement.clientHeight + "px";
                this.sizeSpacer(this._spacerTopElement, newViewport.spaceTop);
                this.sizeSpacer(this._spacerBottomElement, newViewport.spaceBottom);
                this._separatorElement.style.top = newViewport.scrollTop + "px";
                if(forceRedraw) {
                    while(this._gridElement.hasChildNodes()) {
                        var rowToRemove = this._gridElement.lastChild;
                        if(this._selectedRow === rowToRemove) {
                            if(this.isFocusWithin()) {
                                var scrollY = this._rootElement.scrollTop;
                                this._rootElement.focus();
                                this._rootElement.scrollTop = scrollY;
                            }
                            this._selectedRow = null;
                        }
                        this._gridElement.removeChild(rowToRemove);
                    }
                    this.resetViewport();
                }
                var newRows = [];
                var fragmentTop = document.createDocumentFragment();
                var fragmentBottom = document.createDocumentFragment();
                for(var i = newViewport.first; i <= newViewport.last && i < this._filteredList.length; i++) {
                    if(i < this._currentViewport.first || i > this._currentViewport.last) {
                        var item = this.getItem(i);
                        var context = this._dataContextMap[item.id];
                        var indent = this.getIndent(context);
                        var isSingleCell = (item.name === null || item.name === undefined);
                        var lineIndex = (item.htmlLines && item.htmlLines.length > 0 ? this.getLineIndex(this._filteredList[i]) : -1);
                        var isExpanded = (context.descendantCount > (item.htmlLines ? item.htmlLines.length - 1 : 0));
                        var isSelected = (this.getSelectedItem() === item);
                        var ariaLabel = "";
                        var row = DomHelpers.createElement("div", "listview-grid-row" + (item.additionalClass ? " " + item.additionalClass : ""));
                        row.tabIndex = -1;
                        row.id = "row_" + i;
                        row.setAttribute("data-index", "" + i);
                        row.setAttribute("role", "treeitem");
                        row.style.height = (this._measurements.rowHeight) + "px";
                        if(isSelected) {
                            row.classList.add("listview-grid-row-selected");
                        }
                        var fragment = (i < this._currentViewport.first ? fragmentTop : fragmentBottom);
                        fragment.appendChild(row);
                        if(!isSingleCell) {
                            if(item.hasIcon) {
                                var iconCell = DomHelpers.createElement("div", "listview-grid-cell " + (lineIndex <= 0 ? "listview-grid-cell-icon" : "listview-grid-cell-icon-space"));
                                iconCell.style.position = "absolute";
                                iconCell.style.left = ((indent - 1) * ObjectTreeView._indentWidth) + "px";
                                row.appendChild(iconCell);
                                if(lineIndex <= 0 && item.additionalClass) {
                                    ariaLabel = this.getLabelForAddedClasses(item.additionalClass) + " ";
                                }
                            }
                            var nameCell = DomHelpers.createElement("div", "listview-grid-cell listview-grid-cell-resize");
                            nameCell.innerText = (lineIndex <= 0 ? item.name : "");
                            if(lineIndex <= 0 && item.name) {
                                ariaLabel = ariaLabel + item.name + " ";
                            }
                            nameCell.style.textIndent = ((indent + 1) * ObjectTreeView._indentWidth) + "px";
                            nameCell.style.width = this._nameColumnWidth + "px";
                            row.appendChild(nameCell);
                            if(item.hasChildren && (lineIndex === -1 || lineIndex === 0)) {
                                var treeIcon = DomHelpers.createElement("div", "listview-icon-tree");
                                treeIcon.classList.add(isExpanded ? "listview-icon-tree-expanded" : "listview-icon-tree-collapsed");
                                row.setAttribute("aria-expanded", isExpanded ? "true" : "false");
                                this.addDOMAttrModifiedHandler(row);
                                treeIcon.style.left = (indent * ObjectTreeView._indentWidth + 3) + "px";
                                row.appendChild(treeIcon);
                            }
                            var valueCell = DomHelpers.createElement("div", "listview-grid-cell listview-grid-cell-value");
                            if(lineIndex === -1) {
                                valueCell.innerText = item.value;
                                ariaLabel = ariaLabel + item.value;
                            } else {
                                valueCell.innerHTML = item.htmlLines[lineIndex];
                                if(lineIndex == 0) {
                                    for(var labelLine = 0; labelLine < item.htmlLines.length; labelLine++) {
                                        ariaLabel = ariaLabel + (item.htmlLines[labelLine]).replace(/<[^>]*>/g, "") + " ";
                                    }
                                }
                            }
                            row.appendChild(valueCell);
                        } else {
                            var cellIndent = this._hasIndent ? (indent + (item.hasIcon ? -1 : 1)) : 0;
                            var indentCell = DomHelpers.createElement("div", "listview-grid-cell listview-grid-cell-indent");
                            indentCell.style.width = (cellIndent * ObjectTreeView._indentWidth) + "px";
                            row.appendChild(indentCell);
                            if(item.hasIcon) {
                                var iconCell = DomHelpers.createElement("div", "listview-grid-cell " + (lineIndex <= 0 ? "listview-grid-cell-icon" : "listview-grid-cell-icon-space"));
                                if(lineIndex <= 0 && item.additionalClass) {
                                    ariaLabel = this.getLabelForAddedClasses(item.additionalClass) + " ";
                                }
                                row.appendChild(iconCell);
                            }
                            if(item.hasChildren) {
                                if(item.hasIcon) {
                                    iconCell.style.marginRight = "16px";
                                    cellIndent += 2;
                                }
                                if(lineIndex === -1 || lineIndex === 0) {
                                    var treeIcon = DomHelpers.createElement("div", "listview-icon-tree");
                                    treeIcon.classList.add(isExpanded ? "listview-icon-tree-expanded" : "listview-icon-tree-collapsed");
                                    row.setAttribute("aria-expanded", isExpanded ? "true" : "false");
                                    this.addDOMAttrModifiedHandler(row);
                                    treeIcon.style.left = (cellIndent * ObjectTreeView._indentWidth - 13) + "px";
                                    row.appendChild(treeIcon);
                                }
                            }
                            var valueCell = DomHelpers.createElement("div", "listview-grid-cell listview-grid-cell-full listview-grid-cell-value");
                            if(lineIndex === -1) {
                                valueCell.innerText = item.value;
                                ariaLabel = ariaLabel + item.value;
                            } else {
                                valueCell.innerHTML = item.htmlLines[lineIndex];
                                if(lineIndex == 0) {
                                    for(var labelLine = 0; labelLine < item.htmlLines.length; labelLine++) {
                                        ariaLabel = ariaLabel + (item.htmlLines[labelLine]).replace(/<[^>]*>/g, "") + " ";
                                    }
                                }
                                if(isSelected) {
                                    row.classList.add("listview-grid-row-selected");
                                }
                            }
                            row.appendChild(valueCell);
                        }
                        if(item.hasChildren) {
                            row.classList.add(isExpanded ? "listview-grid-row-expanded" : "listview-grid-row-collapsed");
                        }
                        if((lineIndex === -1 || lineIndex === item.htmlLines.length - 1)) {
                            var currentContext = context;
                            var drawLine = item.hasSeparator;
                            if(!drawLine && context.parentContext) {
                                currentContext = context.parentContext;
                                while(currentContext && i === this.getIndexOfItem(this._filteredList, currentContext.item) + currentContext.expandedCount) {
                                    if(currentContext.item.hasSeparator) {
                                        drawLine = true;
                                        break;
                                    }
                                    currentContext = currentContext.parentContext;
                                }
                            }
                            if(drawLine) {
                                var lineIndent = this.getIndent(currentContext);
                                var underline = DomHelpers.createElement("div", "listview-grid-underline");
                                underline.style.left = ((lineIndent - 1) * ObjectTreeView._indentWidth) + "px";
                                row.appendChild(underline);
                            }
                        }
                        row.setAttribute("aria-label", ariaLabel);
                    } else if(i == this._currentViewport.first) {
                        i = this._currentViewport.last;
                    }
                }
                for(var i = this._currentViewport.first; i <= this._currentViewport.last; i++) {
                    if(i < newViewport.first || i > newViewport.last) {
                        var row = document.getElementById("row_" + i);
                        if(row) {
                            if(this._selectedRow === row) {
                                if(this.isFocusWithin()) {
                                    var scrollY = this._rootElement.scrollTop;
                                    this._rootElement.focus();
                                    this._rootElement.scrollTop = scrollY;
                                }
                                this._selectedRow = null;
                            }
                            row.parentElement.removeChild(row);
                        }
                    } else if(i === newViewport.first) {
                        i = newViewport.last;
                    }
                }
                this._gridElement.insertBefore(fragmentTop, this._gridElement.firstChild);
                this._gridElement.appendChild(fragmentBottom);
                this._gridElement.style.height = "auto";
                if(!isNaN(selectNewIndex)) {
                    this._selectedIndex = selectNewIndex;
                    this._selectedRow = null;
                }
                var scrolledSelectedOutOfView = (this._selectedIndex >= 0) && (this._selectedIndex < newViewport.unboundFirst || this._selectedIndex > newViewport.unboundLast) && (this._selectedIndex >= this._currentViewport.unboundFirst && this._selectedIndex <= this._currentViewport.unboundLast);
                if(this._selectedIndex >= 0 && !this._selectedRow && !scrolledSelectedOutOfView) {
                    var toSelect = document.getElementById("row_" + this._selectedIndex);
                    if(toSelect) {
                        this._selectedRow = toSelect;
                    }
                    this.updateGroupLine();
                } else if(forceRedraw) {
                    this.updateGroupLine();
                }
                this._currentViewport = newViewport;
                this._ignoreScroll = false;
                setTimeout(function () {
                    if(_this._postRenderCallback) {
                        _this._postRenderCallback();
                        _this._postRenderCallback = null;
                    }
                });
                if(this._onRendered) {
                    this._onRendered();
                }
                this._rootElement.setAttribute("tabindex", this._filteredList.length > 0 ? "1" : "-1");
            };
            ObjectTreeView.prototype.getItemId = function (fullId) {
                var indexStart = fullId.lastIndexOf("::");
                if(indexStart > -1) {
                    fullId = fullId.substring(0, indexStart);
                }
                return fullId;
            };
            ObjectTreeView.prototype.getLineIndex = function (fullId) {
                var lineIndex = -1;
                if(fullId) {
                    var indexStart = fullId.lastIndexOf("::");
                    if(indexStart > -1) {
                        lineIndex = parseInt(fullId.substring(indexStart + 2), 10);
                    }
                }
                return lineIndex;
            };
            ObjectTreeView.prototype.getIndexOfItem = function (list, item, lastLineOfInput) {
                if (typeof lastLineOfInput === "undefined") { lastLineOfInput = true; }
                var rootLineId = this.getItemId(item.id);
                if(item.additionalClass === "consoleItemInput" && lastLineOfInput) {
                    rootLineId = rootLineId + (item.htmlLines && item.htmlLines.length > 0 ? ("::" + (item.htmlLines.length - 1).toString()) : "");
                } else {
                    rootLineId = rootLineId + (item.htmlLines && item.htmlLines.length > 0 ? "::0" : "");
                }
                return list.indexOf(rootLineId);
            };
            ObjectTreeView.prototype.getItem = function (index) {
                if(index >= 0 && index < this._filteredList.length) {
                    var id = this.getItemId(this._filteredList[index]);
                    if(this._dataContextMap[id]) {
                        return this._dataContextMap[id].item;
                    }
                }
                return null;
            };
            ObjectTreeView.prototype.isFocusWithin = function () {
                return (this._rootElement.querySelectorAll(":focus").length > 0);
            };
            ObjectTreeView.prototype.scrollIndexIntoView = function (index, alignToTop) {
                if(document.getElementById("row_" + index) === null || alignToTop || index < this._currentViewport.unboundFirst + this._scrollPadding || index >= this._currentViewport.unboundLast - this._scrollPadding - 1) {
                    if(alignToTop) {
                        this._rootElement.scrollTop = Math.min((this._filteredList.length * this._measurements.rowHeight) - this._rootElement.clientHeight, index * this._measurements.rowHeight);
                    } else {
                        var item = this.getItem(index);
                        var htmlLinesCount = 1;
                        if(item && item.htmlLines) {
                            htmlLinesCount = item.htmlLines.length;
                        }
                        this._rootElement.scrollTop = ((index + htmlLinesCount + 1) * this._measurements.rowHeight) - this._rootElement.clientHeight;
                    }
                    this.performRender();
                }
            };
            ObjectTreeView.prototype.getIndent = function (context) {
                if(!this._hasIndent) {
                    return 0;
                }
                var indent = (context.item.hasIcon ? 1 : 0);
                while(context && context.parentContext != null) {
                    context = context.parentContext;
                    indent += (context.item.hasIcon ? 2 : 1);
                }
                return indent;
            };
            ObjectTreeView.prototype.updateGroupLine = function () {
                var setLineHeight = false;
                if(this._selectedIndex >= 0 && this._selectedIndex < this._filteredList.length) {
                    var item = this.getItem(this._selectedIndex);
                    var context = this._dataContextMap[item.id];
                    if(context && context.expandedCount > (item.htmlLines ? item.htmlLines.length - 1 : 0)) {
                        this._groupLineElement.style.display = "inline-block";
                        this._groupLineElement.style.top = (this._selectedIndex * this._measurements.rowHeight + this._measurements.rowHeight) + "px";
                        this._groupLineElement.style.left = ((this.getIndent(context) + 1) * ObjectTreeView._indentWidth - 4) + "px";
                        this._groupLineElement.style.height = (context.expandedCount * this._measurements.rowHeight + 1) + "px";
                        setLineHeight = true;
                    }
                }
                if(!setLineHeight) {
                    this._groupLineElement.style.display = "none";
                }
            };
            ObjectTreeView.prototype.updateContextCounts = function (context, descentantCountChange, expandedCountChange) {
                var currentContext = context;
                while(currentContext) {
                    currentContext.descendantCount += descentantCountChange;
                    currentContext.expandedCount += expandedCountChange;
                    currentContext = currentContext.parentContext;
                }
            };
            ObjectTreeView.prototype.spliceArray = function (array, toAdd, insertAt) {
                var args;
                var limit = 200000;
                var parts = ~~(toAdd.length / limit);
                for(var i = 0; i < parts; i++) {
                    var start = (i * limit);
                    args = [
                        insertAt + start, 
                        0
                    ].concat(toAdd.slice(start, limit));
                    Array.prototype.splice.apply(array, args);
                }
                var mod = toAdd.length % limit;
                if(mod > 0) {
                    args = [
                        insertAt + (toAdd.length - mod), 
                        0
                    ].concat(toAdd.slice((toAdd.length - mod), toAdd.length));
                    Array.prototype.splice.apply(array, args);
                }
            };
            ObjectTreeView.prototype.moveSelectionUp = function (toParent) {
                if(toParent) {
                    var index = parseInt(this._selectedRow.getAttribute("data-index"), 10);
                    var item = this.getItem(index);
                    var context = this._dataContextMap[item.id];
                    if(context.parentContext) {
                        this.selectItem(context.parentContext.item);
                    }
                } else {
                    var up = this._selectedIndex - 1;
                    if(up >= 0 && up < this._filteredList.length) {
                        this.selectItem(this.getItem(up));
                    }
                }
            };
            ObjectTreeView.prototype.moveSelectionDown = function () {
                var item = this.getSelectedItem();
                var down = this._selectedIndex + (item.htmlLines && item.htmlLines.length > 0 ? item.htmlLines.length : 1);
                if(down >= 0 && down < this._filteredList.length) {
                    this.selectItem(this.getItem(down));
                }
            };
            ObjectTreeView.prototype.onDocumentMouseMove = function (e) {
                var diff = e.clientX - this._separatorStartX;
                this._nameColumnWidth = Math.max(ObjectTreeView._minColumnSize, this._nameColumnWidth + diff);
                this._separatorElement.style.left = (ObjectTreeView._separatorOffset + this._nameColumnWidth) + "px";
                this._separatorStartX = Math.max(ObjectTreeView._minColumnSize, e.clientX);
                return true;
            };
            ObjectTreeView.prototype.onDocumentMouseUp = function (e) {
                this._separatorElement.classList.remove("listview-grid-separator-visible");
                var nameCells = this._gridElement.querySelectorAll(".listview-grid-cell-resize");
                for(var i = 0; i < nameCells.length; i++) {
                    (nameCells.item(i)).style.width = this._nameColumnWidth + "px";
                }
                var fullSpanningCells = this._gridElement.querySelectorAll(".listview-grid-cell-full-content");
                for(var i = 0; i < fullSpanningCells.length; i++) {
                    (fullSpanningCells.item(i)).style.left = -this._nameColumnWidth + "px";
                }
                document.removeEventListener("mousemove", this._boundDocMouseMoveCallback);
                document.removeEventListener("mouseup", this._boundDocMouseUpCallback);
                return true;
            };
            ObjectTreeView.prototype.onMouseDown = function (e) {
                var _this = this;
                var target = e.target;
                var clicked = DomHelpers.findClosestElement(target, ".listview-grid-row, .listview-grid-separator");
                if(clicked) {
                    if(clicked.classList.contains("listview-grid-row")) {
                        this.selectRow(clicked, true);
                        if(target.classList.contains("listview-grid-cell-clicksection") && this._clickCallback) {
                            var index = parseInt(clicked.getAttribute("data-index"), 10);
                            var item = this.getItem(index);
                            if(item) {
                                this._clickCallback(item, clicked, target);
                            }
                        }
                        if(target.classList.contains("listview-icon-tree") && e.which === 1) {
                            clicked.focus();
                            this.toggleRow(clicked);
                        }
                    } else {
                        this._separatorStartX = e.clientX;
                        this._separatorElement.classList.add("listview-grid-separator-visible");
                        this._boundDocMouseMoveCallback = function (e) {
                            return _this.onDocumentMouseMove(e);
                        };
                        this._boundDocMouseUpCallback = function (e) {
                            return _this.onDocumentMouseUp(e);
                        };
                        document.addEventListener("mousemove", this._boundDocMouseMoveCallback);
                        document.addEventListener("mouseup", this._boundDocMouseUpCallback);
                    }
                }
            };
            ObjectTreeView.prototype.onMouseDblClick = function (e) {
                var target = e.target;
                var row = DomHelpers.findClosestElement(target, ".listview-grid-row");
                if(row && e.which === 1) {
                    if(target.classList.contains("listview-grid-cell-editsection") && this._editCallback) {
                        var index = parseInt(row.getAttribute("data-index"), 10);
                        var item = this.getItem(index);
                        this._editCallback(item, row, target);
                    } else if(!target.classList.contains("listview-icon-tree")) {
                        this.toggleRow(row);
                    }
                }
            };
            ObjectTreeView.prototype.onKeyDown = function (e) {
                if((e.keyCode >= Common.KeyCodes.ARROW_FIRST && e.keyCode <= Common.KeyCodes.ARROW_LAST) || e.keyCode === Common.KeyCodes.MINUS || e.keyCode === Common.KeyCodes.PLUS) {
                    if(this._selectedIndex >= 0) {
                        if(!this._selectedRow) {
                            this.scrollIndexIntoView(this._selectedIndex, true);
                            var row = document.getElementById("row_" + this._selectedIndex);
                            if(row) {
                                this.selectRow(row);
                            }
                        }
                        var index = parseInt(this._selectedRow.getAttribute("data-index"), 10);
                        var item = this.getItem(index);
                        var context = this._dataContextMap[item.id];
                        var isExpanded = (context.descendantCount > (item.htmlLines ? item.htmlLines.length - 1 : 0));
                        switch(event.keyCode) {
                            case Common.KeyCodes.MINUS:
                            case Common.KeyCodes.ARROW_LEFT:
                                if(this._hasIndent) {
                                    if(isExpanded) {
                                        this.toggleRow(this._selectedRow);
                                    } else {
                                        var parent = context.parentContext;
                                        if(parent && parent.item && this.getIndex(parent.item) >= 0) {
                                            this.selectItem(parent.item);
                                        }
                                    }
                                }
                                break;
                            case Common.KeyCodes.ARROW_UP:
                                this.moveSelectionUp();
                                break;
                            case Common.KeyCodes.PLUS:
                            case Common.KeyCodes.ARROW_RIGHT:
                                if(!isExpanded) {
                                    this.toggleRow(this._selectedRow);
                                }
                                break;
                            case Common.KeyCodes.ARROW_DOWN:
                                this.moveSelectionDown();
                                break;
                        }
                    }
                    e.preventDefault();
                    return false;
                } else if(e.keyCode === Common.KeyCodes.A && e.ctrlKey) {
                    e.preventDefault();
                    return false;
                } else if(e.keyCode === Common.KeyCodes.SPACE) {
                    e.preventDefault();
                    return false;
                } else if(e.keyCode === Common.KeyCodes.TAB) {
                    this._isTabbingOut = true;
                    this._rootElement.focus();
                }
            };
            ObjectTreeView.prototype.onFocus = function (e) {
                var _this = this;
                this._rootElement.classList.add("listview-grid-focus-within");
                if(e.target === this._rootElement && this._selectedRow && !this._isTabbingOut) {
                    if(!this._delayedFocusCookie) {
                        this._delayedFocusCookie = window.setTimeout(function () {
                            var scrollLeftPosition = _this._rootElement.scrollLeft;
                            var scrollTop = _this._rootElement.scrollTop;
                            if(_this._selectedRow) {
                                _this._selectedRow.focus();
                            }
                            _this._rootElement.scrollLeft = scrollLeftPosition;
                            _this._rootElement.scrollTop = scrollTop;
                            clearTimeout(_this._delayedFocusCookie);
                            _this._delayedFocusCookie = null;
                        }, ObjectTreeView._delayedRenderInterval);
                    }
                }
                this._isTabbingOut = false;
            };
            ObjectTreeView.prototype.onBlur = function (e) {
                this._rootElement.classList.remove("listview-grid-focus-within");
            };
            ObjectTreeView.prototype.onResize = function (e) {
                this.requestRender(this._isInitialResize);
                this._isInitialResize = false;
                this._rootElement.scrollTop = this._scrollBottom - this._rootElement.clientHeight;
            };
            ObjectTreeView.prototype.onScroll = function (e) {
                if(!this._ignoreScroll) {
                    if(this._onBeforeScroll) {
                        this._onBeforeScroll();
                    }
                    var newScrollBottom = this._rootElement.clientHeight + this._rootElement.scrollTop;
                    if(this._filteredList.length > 0 && newScrollBottom > (this._filteredList.length - 1) * this._measurements.rowHeight) {
                        newScrollBottom = this._filteredList.length * this._measurements.rowHeight;
                    }
                    if(newScrollBottom < this._scrollBottom) {
                        this._autoScrollEnabled = false;
                    } else if(!this._autoScrollEnabled) {
                        this._autoScrollEnabled = newScrollBottom >= this._measurements.rowHeight * this._filteredList.length;
                    }
                    if(newScrollBottom !== this._scrollBottom) {
                        this._scrollBottom = newScrollBottom;
                        this.requestRender();
                    }
                    if(this._onScrollCompleted) {
                        this._onScrollCompleted();
                    }
                }
            };
            ObjectTreeView.prototype.onCopy = function (e) {
                var selectedText = toolwindowHelpers.getSelectedText();
                if(selectedText) {
                    var compactText = selectedText.replace(/[\r\n]+/g, "\r\n");
                    clipboardData.setData("Text", compactText);
                }
                e.preventDefault();
                e.stopImmediatePropagation();
                return false;
            };
            ObjectTreeView.prototype.expandDescendants = function (item, filter) {
                if(filter && filter(item)) {
                    if(this.isItemExpanded(item)) {
                        this.toggleRowAt(this.getIndexOfItem(this._filteredList, item));
                    }
                    return;
                }
                if(!this.isItemExpanded(item)) {
                    this._toggleCallback(item);
                }
                if(item.hasChildren) {
                    var children = this.getItemChildren(item);
                    for(var i = 0; i < children.length; i++) {
                        this.expandDescendants(children[i], filter);
                    }
                }
            };
            ObjectTreeView.prototype.resize = function () {
                this.onResize(null);
            };
            ObjectTreeView.prototype.addItems = function (items, linkedTo, linkAsSiblings, preventScrollToItem) {
                var _this = this;
                var parentContext = null;
                var linkedContext = null;
                var scrollInfo = null;
                var unfilteredIndexStart = 0;
                var filteredIndexStart = 0;
                var unfilteredItems = [];
                var filteredItems = [];
                for(var i = 0; i < items.length; i++) {
                    if(items[i].additionalClass === "consoleItemInput") {
                        this._autoScrollEnabled = true;
                    }
                    var isIncluded = (!this._filter || this._filter(items[i]));
                    var id = items[i].id;
                    if(items[i].htmlLines && items[i].htmlLines.length > 0) {
                        for(var j = 0; j < items[i].htmlLines.length; j++) {
                            unfilteredItems.push(id + "::" + j);
                            if(isIncluded) {
                                filteredItems.push(id + "::" + j);
                            }
                        }
                    } else {
                        unfilteredItems.push(id);
                        if(isIncluded) {
                            filteredItems.push(id);
                        }
                    }
                }
                if(linkedTo) {
                    parentContext = this._dataContextMap[linkedTo.id];
                    linkedContext = parentContext;
                    if(linkAsSiblings) {
                        parentContext = linkedContext.parentContext;
                    }
                }
                if(parentContext || linkedContext) {
                    var attachTo = linkedContext.item;
                    unfilteredIndexStart = this.getIndexOfItem(this._unfilteredList, attachTo) + 1;
                    filteredIndexStart = this.getIndexOfItem(this._filteredList, attachTo) + 1;
                    if(!linkAsSiblings) {
                        unfilteredIndexStart += (parentContext ? parentContext.descendantCount : 0);
                        filteredIndexStart += (parentContext ? parentContext.expandedCount : 0);
                    }
                    if(parentContext) {
                        parentContext.children = (parentContext.children || []).concat(items);
                        this.updateContextCounts(parentContext, unfilteredItems.length, filteredItems.length);
                    }
                    var index = filteredIndexStart - 1;
                    if(index + filteredItems.length >= this._currentViewport.last - this._scrollPadding - 1) {
                        if(filteredItems.length + 1 < this._currentViewport.unboundLast - this._currentViewport.unboundFirst - this._scrollPadding * 2) {
                            scrollInfo = {
                                index: index + filteredItems.length,
                                top: false
                            };
                        } else {
                            scrollInfo = {
                                index: index,
                                top: true
                            };
                        }
                    }
                } else {
                    unfilteredIndexStart = this._unfilteredList.length;
                    filteredIndexStart = this._filteredList.length;
                }
                for(var i = 0; i < items.length; i++) {
                    var htmlLinesCount = items[i].htmlLines && items[i].htmlLines.length > 0 ? items[i].htmlLines.length - 1 : 0;
                    this._dataContextMap[items[i].id] = {
                        item: items[i],
                        children: [],
                        parentContext: parentContext,
                        descendantCount: htmlLinesCount,
                        expandedCount: htmlLinesCount
                    };
                }
                if(this._unfilteredList.length === 0 || unfilteredIndexStart === this._unfilteredList.length) {
                    this._unfilteredList = this._unfilteredList.concat(unfilteredItems);
                } else {
                    this.spliceArray(this._unfilteredList, unfilteredItems, unfilteredIndexStart);
                }
                if(this._filteredList.length === 0 || filteredIndexStart === this._filteredList.length) {
                    this._filteredList = this._filteredList.concat(filteredItems);
                } else {
                    this.spliceArray(this._filteredList, filteredItems, filteredIndexStart);
                }
                this.requestRender(true);
                if(!preventScrollToItem && scrollInfo) {
                    this._delayedScrollFunction = function () {
                        _this.scrollIndexIntoView(scrollInfo.index, scrollInfo.top);
                    };
                }
            };
            ObjectTreeView.prototype.updateItemLines = function (item, oldLineCount) {
                var id = item.id;
                var unfilteredIndexStart = this.getIndexOfItem(this._unfilteredList, item);
                var filteredIndexStart = this.getIndexOfItem(this._filteredList, item);
                if(unfilteredIndexStart >= 0) {
                    var unfilteredItems = [];
                    var filteredItems = [];
                    for(var i = 0; i < item.htmlLines.length; i++) {
                        unfilteredItems.push(id + "::" + i);
                        if(filteredIndexStart >= 0) {
                            filteredItems.push(id + "::" + i);
                        }
                    }
                    var args = [
                        unfilteredIndexStart, 
                        oldLineCount
                    ].concat(unfilteredItems);
                    Array.prototype.splice.apply(this._unfilteredList, args);
                    if(filteredIndexStart >= 0) {
                        args = [
                            filteredIndexStart, 
                            oldLineCount
                        ].concat(filteredItems);
                        Array.prototype.splice.apply(this._filteredList, args);
                    }
                    this.updateContextCounts(this._dataContextMap[item.id], unfilteredItems.length - oldLineCount, filteredItems.length - oldLineCount);
                }
                this.requestRender(true);
            };
            ObjectTreeView.prototype.selectItem = function (item, forceFocus) {
                if (typeof forceFocus === "undefined") { forceFocus = true; }
                var _this = this;
                if(this._delayedRenderCookie) {
                    this._delayedSelectFunction = function () {
                        return _this.selectItem(item, forceFocus);
                    };
                    return false;
                }
                var rows = this._gridElement.querySelectorAll(".listview-grid-row");
                for(var i = 0; i < rows.length; i++) {
                    var row = rows.item(i);
                    var index = parseInt(row.getAttribute("data-index"), 10);
                    if(this.getItem(index) === item && (!item.htmlLines || this.getLineIndex(this._filteredList[index]) === 0)) {
                        this.selectRow(row, forceFocus, false);
                        return true;
                    }
                }
                var index = this.getIndexOfItem(this._filteredList, item, false);
                if(index > -1) {
                    this.scrollIndexIntoView(index, true);
                    var row = document.getElementById("row_" + index);
                    if(row) {
                        this.selectRow(row, forceFocus, false);
                        return true;
                    }
                }
                return false;
            };
            ObjectTreeView.prototype.selectRow = function (row, forceFocus, selectItem) {
                if (typeof selectItem === "undefined") { selectItem = true; }
                var _this = this;
                if(row && row.classList.contains("listview-grid-row")) {
                    var newIndex = parseInt(row.getAttribute("data-index"), 10);
                    if(newIndex !== this._selectedIndex || forceFocus) {
                        this._selectedIndex = newIndex;
                        this._selectedRow = row;
                        var lineIndex = this.getLineIndex(this._filteredList[this._selectedIndex]);
                        if(lineIndex >= 1 && selectItem) {
                            var newIndex = this._selectedIndex - lineIndex;
                            this.selectItem(this.getItem(newIndex));
                            return;
                        }
                        if(this._delayedSelectCookie) {
                            window.clearTimeout(this._delayedSelectCookie);
                        }
                        this._delayedSelectCookie = window.setTimeout(function () {
                            if(_this._selectedRow) {
                                var rows = _this._gridElement.querySelectorAll(".listview-grid-row-selected");
                                for(var i = 0; i < rows.length; i++) {
                                    (rows.item(i)).classList.remove("listview-grid-row-selected");
                                }
                                var item = _this.getItem(_this._selectedIndex);
                                if(!item) {
                                    _this._delayedSelectCookie = null;
                                    return;
                                }
                                var row = _this._selectedRow;
                                var lineCount = 0;
                                while(lineCount < (item.htmlLines ? item.htmlLines.length : 1) && row) {
                                    row.classList.add("listview-grid-row-selected");
                                    row = row.nextSibling;
                                    lineCount++;
                                }
                                if(forceFocus || _this.isFocusWithin()) {
                                    _this._selectedRow.focus();
                                } else {
                                    _this.scrollIndexIntoView(_this._selectedIndex);
                                }
                                _this.updateGroupLine();
                                if(_this._selectCallback) {
                                    _this._selectCallback(item);
                                }
                            }
                            _this._delayedSelectCookie = null;
                        }, 10);
                    }
                }
            };
            ObjectTreeView.prototype.toggleRow = function (row) {
                var index = parseInt(row.getAttribute("data-index"), 10);
                if(!isNaN(index)) {
                    var treeIcon = row.querySelector(".listview-icon-tree");
                    if(treeIcon) {
                        this.toggleRowAt(index);
                    }
                }
            };
            ObjectTreeView.prototype.setRowState = function (index, newState) {
                var item = this.getItem(index);
                if(!item) {
                    return;
                }
                var context = this._dataContextMap[item.id];
                var isCollapsed = context.descendantCount <= (item.htmlLines ? item.htmlLines.length - 1 : 0);
                if((newState === ObjectTreeView.EXPAND_ROW && isCollapsed) || (newState === ObjectTreeView.COLLAPSE_ROW && !isCollapsed)) {
                    this.toggleRowAt(index);
                }
            };
            ObjectTreeView.prototype.toggleRowAt = function (index) {
                var _this = this;
                var item = this.getItem(index);
                if(!item) {
                    return;
                }
                if(this._onBeforeItemToggle) {
                    this._onBeforeItemToggle();
                }
                var context = this._dataContextMap[item.id];
                if(context.descendantCount <= (item.htmlLines ? item.htmlLines.length - 1 : 0)) {
                    if(this._toggleCallback) {
                        this._toggleCallback(context.item);
                    }
                } else {
                    var lineCount = (item.htmlLines ? item.htmlLines.length - 1 : 0);
                    var unfilteredRemoveCount = (context.descendantCount - lineCount);
                    var filteredRemoveCount = (context.expandedCount - lineCount);
                    var start = this.getIndexOfItem(this._unfilteredList, item);
                    var removed = this._unfilteredList.splice(start + 1 + lineCount, unfilteredRemoveCount);
                    for(var i = 0; i < removed.length; i++) {
                        var id = this.getItemId(removed[i]);
                        this._dataContextMap[id] = null;
                    }
                    this._filteredList.splice(index + 1 + lineCount, filteredRemoveCount);
                    this.updateContextCounts(context, -unfilteredRemoveCount, -filteredRemoveCount);
                    this.requestRender(true, index);
                    if(this._onUpdated) {
                        this._onUpdated([
                            item
                        ]);
                    }
                }
                setTimeout(function () {
                    if(_this._notifyToggleCallback) {
                        _this._notifyToggleCallback();
                    }
                });
                if(this._onItemToggled) {
                    this._onItemToggled();
                }
            };
            ObjectTreeView.prototype.setFilter = function (filter) {
                this._filter = filter;
                var map = {
                };
                for(var i = 0; i < this._filteredList.length; i++) {
                    map[this._filteredList[i]] = true;
                }
                var newList = [];
                for(var i = 0; i < this._unfilteredList.length; i++) {
                    var fullId = this._unfilteredList[i];
                    var context = this._dataContextMap[this.getItemId(fullId)];
                    var expandChange = 0;
                    var wasInOldView = !!map[fullId];
                    if(filter(context.item)) {
                        newList.push(fullId);
                        if(!wasInOldView) {
                            expandChange = 1;
                        }
                    } else if(wasInOldView) {
                        expandChange = -1;
                    }
                    if(expandChange) {
                        var currentContext = context.parentContext;
                        if(currentContext) {
                            while(currentContext) {
                                currentContext.expandedCount += expandChange;
                                currentContext = currentContext.parentContext;
                            }
                        }
                    }
                }
                var selectedItem = this.getSelectedItem();
                if(!selectedItem) {
                    selectedItem = this._previousSelectedItem;
                }
                this._filteredList = newList;
                this.requestRender(true);
                if(selectedItem) {
                    if(!this.selectItem(selectedItem, false)) {
                        this._previousSelectedItem = selectedItem;
                    }
                }
            };
            ObjectTreeView.prototype.sortFilteredList = function (getSortString) {
                var _this = this;
                this._filteredList.sort(function (a, b) {
                    var a = getSortString(_this._dataContextMap[_this.getItemId(a)].item);
                    var b = getSortString(_this._dataContextMap[_this.getItemId(b)].item);
                    var result = toolwindowHelpers.naturalSort(a.toLowerCase(), b.toLowerCase());
                    if(result === 0) {
                        return toolwindowHelpers.naturalSort(b, a);
                    } else {
                        return result;
                    }
                });
            };
            ObjectTreeView.prototype.getItemCount = function () {
                return this._filteredList.length;
            };
            ObjectTreeView.prototype.getUnfilteredItemCount = function () {
                return this._unfilteredList.length;
            };
            ObjectTreeView.prototype.getItemAt = function (index) {
                if(index >= 0 && index < this._filteredList.length) {
                    return this.getItem(index);
                }
                return null;
            };
            ObjectTreeView.prototype.getSelectedItem = function () {
                if(this._selectedIndex >= 0 && this._selectedIndex < this._filteredList.length) {
                    return this.getItem(this._selectedIndex);
                }
                return null;
            };
            ObjectTreeView.prototype.getSelectedRow = function () {
                if(this._selectedRow) {
                    return this._selectedRow;
                } else if(this._selectedIndex >= 0 && this._selectedIndex < this._filteredList.length) {
                    this.scrollIndexIntoView(this._selectedIndex);
                    return document.getElementById("row_" + this._selectedIndex);
                }
                return null;
            };
            ObjectTreeView.prototype.getItemChildren = function (item) {
                if(this._dataContextMap[item.id]) {
                    return this._dataContextMap[item.id].children;
                }
                return null;
            };
            ObjectTreeView.prototype.isItemExpanded = function (item) {
                return (this._dataContextMap[item.id] && this._dataContextMap[item.id].descendantCount > (item.htmlLines ? item.htmlLines.length - 1 : 0));
            };
            ObjectTreeView.prototype.isItemCollapsed = function (item) {
                return (this._dataContextMap[item.id] && this._dataContextMap[item.id].descendantCount <= (item.htmlLines ? item.htmlLines.length - 1 : 0));
            };
            ObjectTreeView.prototype.removeItem = function (item, preventRedraw) {
                if(!item) {
                    return;
                }
                var context = this._dataContextMap[item.id];
                if(context) {
                    var index = this.getIndexOfItem(this._filteredList, item);
                    if(index !== -1) {
                        this._filteredList.splice(index, context.expandedCount + 1);
                    }
                    var removed = this._unfilteredList.splice(index, context.descendantCount + 1);
                    for(var i = 0; i < removed.length; i++) {
                        var id = this.getItemId(removed[i]);
                        this._dataContextMap[id] = null;
                    }
                    var currentContext = context.parentContext;
                    if(currentContext && currentContext.children) {
                        var i = currentContext.children.indexOf(item);
                        if(i > -1) {
                            currentContext.children.splice(i, 1);
                        }
                        this.updateContextCounts(context, -(context.descendantCount + 1), -(context.expandedCount + 1));
                    }
                    var itemToSelect;
                    if(this._selectedIndex === index) {
                        itemToSelect = this.getItem(Math.min(index, this._filteredList.length - 1));
                    } else if(this._selectedIndex > index) {
                        itemToSelect = this.getItem(Math.min(this._selectedIndex - context.expandedCount, this._filteredList.length - 1));
                    }
                    if(itemToSelect) {
                        this.selectItem(itemToSelect);
                    }
                    this.requestRender(!preventRedraw);
                }
            };
            ObjectTreeView.prototype.scrollToBottom = function () {
                var _this = this;
                if(!this._delayedRenderCookie) {
                    this._rootElement.scrollTop = this._rootElement.scrollHeight;
                } else {
                    this._delayedScrollFunction = function () {
                        _this.scrollToBottom();
                    };
                }
            };
            ObjectTreeView.prototype.remeasure = function () {
                this._measurements.update();
                this.requestRender(true);
            };
            ObjectTreeView.prototype.refresh = function () {
                this.requestRender(true);
            };
            ObjectTreeView.prototype.clear = function () {
                if(this._delayedSelectCookie) {
                    clearTimeout(this._delayedSelectCookie);
                    this._delayedSelectCookie = null;
                }
                if(this._delayedFocusCookie) {
                    clearTimeout(this._delayedFocusCookie);
                    this._delayedFocusCookie = null;
                }
                this._dataContextMap = {
                };
                this._filteredList = [];
                this._unfilteredList = [];
                this._selectedIndex = -1;
                this._selectedRow = null;
                this._groupLineElement.style.display = "none";
                if(this._onUpdated) {
                    this._onUpdated(null);
                }
                this.executePendingRenderRequest(true);
            };
            ObjectTreeView.prototype.expandAllItems = function (rootIndex, filter) {
                var item = this.getItem(rootIndex);
                if(!item) {
                    return;
                }
                var rootContext = this._dataContextMap[item.id];
                if(rootContext) {
                    this.expandDescendants(rootContext.item, filter);
                }
            };
            ObjectTreeView.prototype.collapseAllItems = function (rootIndex) {
                var item = this.getItem(rootIndex);
                if(!item) {
                    return;
                }
                var rootContext = this._dataContextMap[item.id];
                if(rootContext) {
                    var item = rootContext.item;
                    if(this.isItemExpanded(item)) {
                        this.toggleRowAt(this.getIndexOfItem(this._filteredList, item));
                    }
                }
            };
            ObjectTreeView.prototype.getTreeViewItemIndent = function (index) {
                var indent = (-1);
                var item = this.getItem(index);
                if(item) {
                    indent = 0;
                    if(this._dataContextMap) {
                        var context = this._dataContextMap[item.id];
                        if(context) {
                            indent = this.getIndent(context);
                        }
                    }
                }
                return indent;
            };
            ObjectTreeView.prototype.getIndex = function (item) {
                return this.getIndexOfItem(this._filteredList, item);
            };
            ObjectTreeView.prototype.isAutoScrollToItemEnabled = function (item) {
                var isLastItem = false;
                var htmlLinesCount = 1;
                if(item && item.htmlLines) {
                    htmlLinesCount = item.htmlLines.length;
                }
                isLastItem = this.getIndex(item) === (this.getItemCount() - htmlLinesCount);
                if(this._scrollBottom >= this._measurements.rowHeight * Math.max(0, this._filteredList.length - htmlLinesCount)) {
                    this._autoScrollEnabled = true;
                }
                return this._autoScrollEnabled && isLastItem;
            };
            ObjectTreeView.prototype.onDOMAttrModified = function (evt) {
                if(evt.attrName === "aria-expanded") {
                    var element = evt.target;
                    var toExpand = evt.newValue === "true";
                    var currentExpanded = element.classList.contains("listview-grid-row-expanded");
                    var currentCollapsed = element.classList.contains("listview-grid-row-collapsed");
                    if((toExpand && currentCollapsed) || (!toExpand && currentExpanded)) {
                        this.toggleRow(element);
                    }
                }
            };
            ObjectTreeView.prototype.addDOMAttrModifiedHandler = function (e) {
                e.addEventListener("DOMAttrModified", this.onDOMAttrModified.bind(this));
            };
            return ObjectTreeView;
        })();
        ObjectView.ObjectTreeView = ObjectTreeView;        
    })(Common.ObjectView || (Common.ObjectView = {}));
    var ObjectView = Common.ObjectView;
})(Common || (Common = {}));
//@ sourceMappingURL=objectTreeView.js.map

// treeViewUtilities.ts
var Common;
(function (Common) {
    (function (ObjectView) {
        "use strict";
        var TreeViewUtils = (function () {
            function TreeViewUtils() { }
            TreeViewUtils.jsonIndentCount = 12;
            TreeViewUtils.consoleNotifyType = {
                assert: "consoleItemError",
                error: "consoleItemError",
                info: "consoleItemInfo",
                log: "consoleItemLog",
                warn: "consoleItemWarn",
                internalMessage: "internalMessage"
            };
            TreeViewUtils.consoleInternalMessage = {
                startGroup: "startGroup",
                startGroupCollapsed: "startGroupCollapsed",
                endGroup: "endGroup",
                displayTraceStyles: "displayTraceStyles"
            };
            TreeViewUtils.consoleUITypeStrings = {
                functionName: "[function]",
                objectName: "[object]",
                arrayName: "[array]",
                emptyArray: " [ ]",
                emptyObject: " { }",
                expandableArray: " [...]",
                expandableObject: " {...}"
            };
            TreeViewUtils.consoleFilterId = {
                all: -1,
                error: 0,
                warning: 1,
                message: 2,
                log: 3
            };
            TreeViewUtils.getDetailedTypeOf = function getDetailedTypeOf(value, constructors) {
                if(value === undefined) {
                    return "undefined";
                }
                var type = (typeof value);
                if(type === "object" && constructors) {
                    if(value) {
                        for(var i = 0; i < constructors.length; i++) {
                            var arrayCon = (constructors[i] && constructors[i].array ? constructors[i].array : (new Array()).constructor);
                            var dateCon = (constructors[i] && constructors[i].date ? constructors[i].date : (new Date()).constructor);
                            var regexCon = (constructors[i] && constructors[i].regex ? constructors[i].regex : (new RegExp("")).constructor);
                            try  {
                                if(value.constructor === arrayCon) {
                                    return "array";
                                } else if(value.constructor === dateCon) {
                                    return "date";
                                } else if(value.constructor === regexCon) {
                                    return "regex";
                                }
                            } catch (e) {
                            }
                        }
                    } else {
                        return "null";
                    }
                    return "object";
                }
                return type;
            };
            TreeViewUtils.wrapInQuotes = function wrapInQuotes(stringToWrap) {
                return "\"" + stringToWrap.replace(/\\"/g, "\"") + "\"";
            };
            TreeViewUtils.getVisibleHtmlElementText = function getVisibleHtmlElementText(element) {
                if($m(element).is(":visible")) {
                    if(element.nodeType === 3) {
                        return element.nodeValue;
                    }
                    var visibleText = "", i = 0;
                    while(element.childNodes[i]) {
                        visibleText += TreeViewUtils.getVisibleHtmlElementText(element.childNodes[i]);
                        i++;
                    }
                    return visibleText;
                }
                return "";
            };
            TreeViewUtils.createPadding = function createPadding(levels, singleLevelPadding) {
                if(levels === 0) {
                    return "";
                }
                var padding = "";
                for(var i = 0; i < levels; i++) {
                    padding += singleLevelPadding;
                }
                return padding;
            };
            TreeViewUtils.getIndentedObjectString = function getIndentedObjectString(obj, detailedType, stringPadding, indentString, newLineString, useEncodeHtml, useTrim) {
                var text = "";
                var objectString = "" + obj;
                if((/\S/).test(objectString)) {
                    var indentCount = 0;
                    var finalLines = [];
                    if(detailedType === "string") {
                        if(useEncodeHtml) {
                            objectString = toolwindowHelpers.htmlEscape(objectString);
                        }
                        text = objectString.replace(/(\r\n|\n\r|\r|\n)/g, newLineString);
                    } else {
                        var lines = objectString.replace(/^\s+|\s+$/g, "").split(/[\r\n]+/);
                        for(var lineIndex = 0; lineIndex < lines.length; lineIndex++) {
                            if(lines[lineIndex] !== "") {
                                var indent = "";
                                var lineText = lines[lineIndex];
                                if(useEncodeHtml) {
                                    lineText = toolwindowHelpers.htmlEscape(lineText);
                                }
                                lineText = lineText.replace(/^\s+|\s+$/g, "");
                                if(detailedType === "function") {
                                    if((/^\}/).test(lineText)) {
                                        indentCount--;
                                    }
                                    for(var i = 0; i < indentCount; i++) {
                                        indent += indentString;
                                    }
                                    if((/\{$/).test(lineText)) {
                                        indentCount++;
                                    }
                                }
                                finalLines.push(indent + lineText);
                            }
                        }
                        var lineBreaks = newLineString;
                        if(detailedType === "function" && finalLines.length === 3) {
                            finalLines[1] = finalLines[1].replace(/^(&nbsp;)+/, "").replace(/^\s+|\s+$/g, "");
                            finalLines[2] = finalLines[2].replace(/^\s+|\s+$/g, "");
                            lineBreaks = " ";
                        }
                        text = finalLines.join(lineBreaks);
                    }
                }
                return text;
            };
            TreeViewUtils.propertyNameCompare = function propertyNameCompare(a, b) {
                var aValue;
                var bValue;
                if(!isNaN(aValue = parseInt(a, 10)) && !isNaN(bValue = parseInt(b, 10))) {
                    return aValue - bValue;
                } else {
                    var al = a.toLowerCase();
                    var bl = b.toLowerCase();
                    if(al === bl) {
                        return TreeViewUtils.stringValueCompare(a, b);
                    } else {
                        return TreeViewUtils.stringValueCompare(al, bl);
                    }
                }
            };
            TreeViewUtils.stringValueCompare = function stringValueCompare(a, b) {
                if(a < b) {
                    return -1;
                } else if(a > b) {
                    return 1;
                } else {
                    return 0;
                }
            };
            return TreeViewUtils;
        })();
        ObjectView.TreeViewUtils = TreeViewUtils;        
        var TreeViewValueStringBuilder = (function () {
            function TreeViewValueStringBuilder() { }
            TreeViewValueStringBuilder.createValueString = function createValueString(properties, detailedType, incomplete) {
                if (typeof incomplete === "undefined") { incomplete = false; }
                if(!properties || typeof (properties) !== "object") {
                    return;
                }
                var valueString;
                var isFirstProperty = true;
                var headToken = "<span>";
                var appendPropertyName;
                var tailToken = "</span>";
                switch(detailedType) {
                    case "object":
                        headToken = headToken + "{";
                        appendPropertyName = true;
                        tailToken = "}" + tailToken;
                        break;
                    case "array":
                        headToken = headToken + "[";
                        appendPropertyName = false;
                        tailToken = "]" + tailToken;
                        properties = properties.filter(function (element, index, array) {
                            return !isNaN(parseInt(element.propertyName, 10));
                        });
                        break;
                    default:
                        return;
                }
                valueString = headToken;
                for(var i = 0; i < properties.length; i++) {
                    if(properties[i].propertyName.substr(0, 2) === "__" || properties[i].propertyName === "[functions]") {
                        continue;
                    }
                    if(!isFirstProperty) {
                        valueString += ", ";
                    }
                    isFirstProperty = false;
                    if(appendPropertyName) {
                        valueString += TreeViewValueStringBuilder.createPropertyNameToken(properties[i]);
                        valueString += ": ";
                    }
                    valueString += TreeViewValueStringBuilder.createPropertyValueToken(properties[i]);
                    if(i > 20) {
                        incomplete = true;
                        break;
                    }
                }
                if(incomplete) {
                    tailToken = " ..." + tailToken;
                }
                valueString = valueString + tailToken;
                return valueString;
            };
            TreeViewValueStringBuilder.createPropertyValueToken = function createPropertyValueToken(property) {
                var className;
                switch(property.propertyValue.detailedType) {
                    case "undefined":
                        className = "valueStringToken-Undefined";
                        break;
                    case "null":
                        className = "valueStringToken-Null";
                        break;
                    case "boolean":
                        className = "valueStringToken-Bool";
                        break;
                    case "number":
                        className = "valueStringToken-Number";
                        break;
                    case "string":
                        className = "valueStringToken-String";
                        break;
                    case "function":
                        className = "valueStringToken-Function";
                        break;
                    case "array":
                        className = "valueStringToken-Array";
                        break;
                    case "object":
                        className = "valueStringToken-Object";
                        break;
                    default:
                        className = "valueStringToken-Default";
                }
                return "<span class ='" + className + "'>" + property.propertyValue.valueString + "</span>";
            };
            TreeViewValueStringBuilder.createPropertyNameToken = function createPropertyNameToken(property) {
                var className = "valueStringToken-PropertyName";
                var escapedPropertyName = Common.RemoteHelpers.htmlEscapeRemote(property.propertyName);
                return "<span class ='" + className + "'>" + escapedPropertyName + "</span>";
            };
            TreeViewValueStringBuilder.createPropertyValueString = function createPropertyValueString(propertyValue, obj) {
                try  {
                    switch(propertyValue.detailedType) {
                        case "array":
                            var delimiterIndex = (propertyValue.value).indexOf(":");
                            if(delimiterIndex !== -1) {
                                return "Array[" + obj.length + "]";
                                break;
                            }
                        case "object":
                            var delimiterIndex = propertyValue.name.indexOf(" ");
                            if(delimiterIndex !== -1) {
                                return (propertyValue.name.substr(delimiterIndex + 1, propertyValue.name.length - delimiterIndex - 2)) + " {...}";
                                break;
                            }
                    }
                } catch (ex) {
                }
                return propertyValue.detailedType;
            };
            TreeViewValueStringBuilder.formatPropertyValueString = function formatPropertyValueString(valueString) {
                if(valueString && typeof (valueString) === "string") {
                    var newValueString = valueString.length > 15 ? valueString.substr(0, 12) + "...\"" : valueString;
                    newValueString = String.prototype.replace.call(newValueString, /(\r\n|\n\r|\r|\n)/g, "  ");
                    newValueString = Common.RemoteHelpers.htmlEscapeRemote(newValueString);
                    return newValueString;
                }
                return valueString;
            };
            return TreeViewValueStringBuilder;
        })();
        ObjectView.TreeViewValueStringBuilder = TreeViewValueStringBuilder;        
    })(Common.ObjectView || (Common.ObjectView = {}));
    var ObjectView = Common.ObjectView;
})(Common || (Common = {}));
//@ sourceMappingURL=treeViewUtilities.js.map

// treeViewItems.ts
var __extends = this.__extends || function (d, b) {
    function __() { this.constructor = d; }
    __.prototype = b.prototype;
    d.prototype = new __();
};
var Common;
(function (Common) {
    (function (ObjectView) {
        "use strict";
        (function (TreeViewNotifyType) {
            TreeViewNotifyType._map = [];
            TreeViewNotifyType._map[0] = "assert";
            TreeViewNotifyType.assert = 0;
            TreeViewNotifyType._map[1] = "error";
            TreeViewNotifyType.error = 1;
            TreeViewNotifyType._map[2] = "info";
            TreeViewNotifyType.info = 2;
            TreeViewNotifyType._map[3] = "log";
            TreeViewNotifyType.log = 3;
            TreeViewNotifyType._map[4] = "warn";
            TreeViewNotifyType.warn = 4;
        })(ObjectView.TreeViewNotifyType || (ObjectView.TreeViewNotifyType = {}));
        var TreeViewNotifyType = ObjectView.TreeViewNotifyType;
        (function (ViewableTypeFlags) {
            ViewableTypeFlags._map = [];
            ViewableTypeFlags.object = 1;
            ViewableTypeFlags.html = 2;
        })(ObjectView.ViewableTypeFlags || (ObjectView.ViewableTypeFlags = {}));
        var ViewableTypeFlags = ObjectView.ViewableTypeFlags;
        var TreeViewItem = (function () {
            function TreeViewItem(value, hasChildren, hasIcon, hasSeparator, name, additionalClass, htmlLines, fullHtmlLines) {
                this._id = TreeViewItem.idCounter++;
                this._name = name;
                this._value = value;
                this._hasChildren = hasChildren;
                this._hasIcon = hasIcon;
                this._hasSeparator = hasSeparator;
                this._additionalClass = additionalClass;
                this._htmlLines = htmlLines;
                this._fullHtmlLines = fullHtmlLines;
            }
            TreeViewItem.idCounter = -1;
            Object.defineProperty(TreeViewItem.prototype, "id", {
                get: function () {
                    return "" + this._id;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(TreeViewItem.prototype, "name", {
                get: function () {
                    return this._name;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(TreeViewItem.prototype, "value", {
                get: function () {
                    return this._value;
                },
                set: function (val) {
                    this._value = val;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(TreeViewItem.prototype, "hasChildren", {
                get: function () {
                    return this._hasChildren;
                },
                set: function (value) {
                    this._hasChildren = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(TreeViewItem.prototype, "hasIcon", {
                get: function () {
                    return this._hasIcon;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(TreeViewItem.prototype, "hasSeparator", {
                get: function () {
                    return this._hasSeparator;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(TreeViewItem.prototype, "additionalClass", {
                get: function () {
                    return this._additionalClass;
                },
                set: function (value) {
                    this._additionalClass = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(TreeViewItem.prototype, "htmlLines", {
                get: function () {
                    return this._htmlLines;
                },
                set: function (lines) {
                    if(this._htmlLines) {
                        if(this._htmlLines.length !== lines.length) {
                            throw new Error("The number of lines cannot be changed for a TreeView item after initialization");
                        }
                    }
                    this._htmlLines = lines;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(TreeViewItem.prototype, "consoleItemId", {
                get: function () {
                    return this._id;
                },
                enumerable: true,
                configurable: true
            });
            TreeViewItem.prototype.getCopyText = function (indent) {
                if (typeof indent === "undefined") { indent = ""; }
                return this._value;
            };
            TreeViewItem.prototype.getWatchExpression = function () {
                return undefined;
            };
            TreeViewItem.prototype.expandLines = function () {
                if(this._fullHtmlLines && this._fullHtmlLines.length > 0) {
                    this._htmlLines = this._fullHtmlLines.slice(1);
                    return true;
                }
                return false;
            };
            TreeViewItem.encodeValueForListItem = function encodeValueForListItem(value, detailedType, isExpandable, limitToSingleLine, appendEllipses) {
                if (typeof appendEllipses === "undefined") { appendEllipses = true; }
                var text = "";
                var htmlLines = null;
                if(!detailedType) {
                    detailedType = Common.ObjectView.TreeViewUtils.getDetailedTypeOf(value);
                }
                switch(detailedType) {
                    case "array":
                        text = (value || Common.ObjectView.TreeViewUtils.consoleUITypeStrings.arrayName);
                        if(appendEllipses) {
                            text += (isExpandable ? Common.ObjectView.TreeViewUtils.consoleUITypeStrings.expandableArray : Common.ObjectView.TreeViewUtils.consoleUITypeStrings.emptyArray);
                        }
                        break;
                    case "object":
                        text = (value || Common.ObjectView.TreeViewUtils.consoleUITypeStrings.objectName);
                        if(appendEllipses) {
                            text += (isExpandable ? Common.ObjectView.TreeViewUtils.consoleUITypeStrings.expandableObject : Common.ObjectView.TreeViewUtils.consoleUITypeStrings.emptyObject);
                        }
                        break;
                    case "null":
                        text = "null";
                        break;
                    case "undefined":
                        text = "undefined";
                        break;
                    default:
                        text = "" + value;
                        htmlLines = TreeViewItem.getHtmlTextLines(text, detailedType);
                        if(detailedType !== "string" && htmlLines.length === 1) {
                            text = htmlLines[0].replace(/&amp;/g, "&").replace(/&gt;/g, ">").replace(/&lt;/g, "<").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
                            htmlLines = null;
                        } else if(limitToSingleLine && htmlLines.length > 1) {
                            text = TreeViewItem.getFirstLine(value);
                            htmlLines.splice(0, 0, "<span class ='Console-ExpandableString listview-grid-cell-clicksection'>" + htmlLines[0].replace("<pre>", "").replace("</pre>", "") + "<span class='Console-ExpandableLines listview-grid-cell-clicksection'> ...</span></span>");
                            text += " ...";
                        }
                        break;
                }
                return {
                    value: text,
                    htmlLines: htmlLines
                };
            };
            TreeViewItem.getHtmlTextLines = function getHtmlTextLines(objectString, detailedType) {
                var finalLines = null;
                if(typeof objectString === "string") {
                    objectString = objectString.replace(/(\r\n|\n\r|\r|\n)/g, "\r\n");
                    var lines = objectString.split('\r\n');
                    if(lines.length > 0) {
                        var indentCount = 0;
                        finalLines = [];
                        for(var lineIndex = 0; lineIndex < lines.length; lineIndex++) {
                            if(detailedType === "string" || lines[lineIndex] !== "") {
                                var indent = "";
                                var lineText = lines[lineIndex];
                                lineText = toolwindowHelpers.htmlEscape(lineText);
                                if(detailedType === "string") {
                                    lineText = "<pre>" + lineText + "</pre>";
                                } else {
                                    lineText = lineText.replace(/^\s+|\s+$/g, "");
                                }
                                if(detailedType === "function") {
                                    if((/^\}/).test(lineText)) {
                                        indentCount--;
                                    }
                                    for(var i = 0; i < indentCount; i++) {
                                        indent += "&nbsp;&nbsp;&nbsp;";
                                    }
                                    if((/\{$/).test(lineText)) {
                                        indentCount++;
                                    }
                                }
                                finalLines.push(indent + lineText);
                            }
                        }
                        if(detailedType === "function" && finalLines.length === 3) {
                            finalLines[1] = finalLines[1].replace(/^(&nbsp;)+/, "");
                            finalLines[2] = finalLines[2];
                            finalLines = [
                                finalLines.join(" ")
                            ];
                        }
                    }
                }
                return finalLines;
            };
            TreeViewItem.getHtmlTreeLines = function getHtmlTreeLines(elementObject, nodeIndex) {
                var id = elementObject.uid;
                var tag = elementObject.tag;
                var safeTag = toolwindowHelpers.htmlEscape(tag);
                var text = elementObject.text;
                var isExpandable = elementObject.hasChildren;
                var attributes = elementObject.attributes;
                var rootTagToShow = elementObject.rootTagToShow;
                var header, headerText = "", rowHeader = "";
                var footer, footerText = "", rowFooter = "";
                if(tag === "#document") {
                    var rootHeader = "";
                    var rootFooter = "";
                    if(rootTagToShow) {
                        var safeRootTag = toolwindowHelpers.htmlEscape(rootTagToShow);
                        rootHeader = "<span class='Console-Html'>&lt;</span><span class='Console-Html-Tag'>" + safeRootTag + "</span><span class='Console-Html'>&gt;</span>";
                        rootFooter = "<span class='Console-Html'>&lt;/</span><span class='Console-Html-Tag'>" + safeRootTag + "</span><span class='Console-Html'>&gt;</span>";
                        headerText = "<" + safeRootTag + ">";
                        footerText = "</" + safeRootTag + ">";
                    }
                    header = "<span class='Console-Html-Document'>" + rootHeader + "</span>";
                    footer = "<span class='Console-Html-Document'>" + rootFooter + "</span>";
                } else if(tag === "#doctype") {
                    header = "<span class='Console-Html-DocType'></span>";
                    footer = "<span class='Console-Html-DocType'></span>";
                } else if(tag === "#comment") {
                    header = "<span class='Console-Html-Comment'>&lt;!--</span>";
                    footer = "<span class='Console-Html-Comment'>--&gt;</span>";
                    headerText = "<!--";
                    footerText = "-->";
                    rowHeader = "<span class='Console-Html-Comment'></span>";
                    rowFooter = "<span class='Console-Html-Comment'></span>";
                } else if(tag === null || tag === undefined) {
                    header = "<span class='Console-Html-Text'></span>";
                    footer = "<span class='Console-Html-Text'></span>";
                } else {
                    var attributesHtml = "";
                    var attributesText = "";
                    if(attributes && attributes.length > 0) {
                        for(var j = 0; j < attributes.length; j++) {
                            attributesHtml += "<span class='Console-Html-Attribute-Section'> <span class='Console-Html-Attribute'>" + toolwindowHelpers.htmlEscape(attributes[j].name) + "</span><span class='Console-Html-Operator'>=</span>\"" + "<span class='Console-Html-Value' data-attrName='" + toolwindowHelpers.htmlEscape(attributes[j].name) + "'>" + toolwindowHelpers.htmlEscape(attributes[j].value) + "</span>\"</span>";
                            attributesText += " " + toolwindowHelpers.htmlEscape(attributes[j].name) + "=\"" + toolwindowHelpers.htmlEscape(attributes[j].value) + "\"";
                        }
                    }
                    header = "<span class='Console-Html'>&lt;</span><span class='Console-Html-Tag'>" + safeTag + "</span>" + attributesHtml + "<span class='Console-Html'>&gt;</span>";
                    headerText = "<" + safeTag + attributesText + ">";
                    footer = "<span class='Console-Html'>&lt;/</span><span class='Console-Html-Tag'>" + safeTag + "</span><span class='Console-Html'>&gt;</span>";
                    footerText = "</" + safeTag + ">";
                }
                var elipsis = (isExpandable ? "<span class='Console-Html-Ellipses'>...</span>" : "");
                var collapsedFooter = (isExpandable ? "<span class='Console-Html-CollapsedFooter'>" + elipsis + footer + "</span>" : footer);
                var nodeNumber = "";
                if(nodeIndex !== null && !isNaN(nodeIndex)) {
                    nodeNumber = "<span class='Console-Html Console-Html-Text Console-Html-Numbering'>" + nodeIndex + "</span>";
                }
                var containerStart = "<span class='Console-HtmlItem'>";
                var containerEnd = "</span>";
                var lines = [];
                if(!text) {
                    lines.push(containerStart + nodeNumber + header + collapsedFooter + containerEnd);
                } else {
                    var textLines = TreeViewItem.getHtmlTextLines(text, "string");
                    if(textLines.length <= 1) {
                        headerText += text;
                        var inlineText = "<span class='Console-Html-Text'>" + textLines[0] + "</span>";
                        lines.push(containerStart + nodeNumber + header + inlineText + collapsedFooter + containerEnd);
                    } else {
                        headerText += text;
                        footerText = "";
                        lines.push(containerStart + header + "<span class='Console-Html-Text'>" + textLines[0] + "</span>" + rowFooter + containerEnd);
                        for(var i = 1; i < textLines.length - 1; i++) {
                            lines.push(containerStart + rowHeader + "<span class='Console-Html-Text'>" + textLines[i] + "</span>" + rowFooter + containerEnd);
                        }
                        lines.push(containerStart + rowHeader + "<span class='Console-Html-Text'>" + textLines[textLines.length - 1] + "</span>" + collapsedFooter + containerEnd);
                    }
                }
                if(isExpandable) {
                    lines.push(containerStart + "<span class='Console-Html-Footer'>" + footer + "</span>" + containerEnd);
                }
                return {
                    headerText: headerText,
                    footerText: footerText,
                    htmlLines: lines
                };
            };
            TreeViewItem.getFirstLine = function getFirstLine(value) {
                var firstLine = value;
                if(firstLine) {
                    var fullText = firstLine.replace(/(\r\n|\n\r|\r|\n)/g, "\r\n");
                    var lines = fullText.split('\r\n');
                    if(lines.length > 0) {
                        for(var lineIndex = 0; lineIndex < lines.length; lineIndex++) {
                            var lineText = lines[lineIndex].replace(/^\s+|\s+$/g, "");
                            if(lineText.length > 0) {
                                firstLine = lineText;
                                break;
                            }
                        }
                    }
                }
                return firstLine;
            };
            return TreeViewItem;
        })();
        ObjectView.TreeViewItem = TreeViewItem;        
        var TreeViewInputItem = (function (_super) {
            __extends(TreeViewInputItem, _super);
            function TreeViewInputItem(command, onCompleteCallback) {
                var listValue = TreeViewItem.encodeValueForListItem(command, "string");
                        _super.call(this, listValue.value, false, true, true, null, "consoleItemInput", listValue.htmlLines);
                this._inputCommand = command;
                this._onCompleteCallback = onCompleteCallback;
                this._outputItem = null;
            }
            TreeViewInputItem.prototype.getCopyText = function (indent) {
                if (typeof indent === "undefined") { indent = ""; }
                return indent + this._inputCommand;
            };
            TreeViewInputItem.prototype.getWatchExpression = function () {
                return this._inputCommand;
            };
            TreeViewInputItem.prototype.executeCallback = function (outputItem) {
                if(this._onCompleteCallback) {
                    this._onCompleteCallback(this.consoleItemId, outputItem.consoleItemId, (outputItem.additionalClass || ""), (outputItem.value || ""));
                }
            };
            return TreeViewInputItem;
        })(TreeViewItem);
        ObjectView.TreeViewInputItem = TreeViewInputItem;        
        var TreeViewOutputItem = (function (_super) {
            __extends(TreeViewOutputItem, _super);
            function TreeViewOutputItem(inputId, value, hasChildren, hasIcon, hasSeparator, name, additionalClass, htmlLines, fullHtmlLines) {
                if(!inputId || parseInt(inputId, 10) === -1) {
                    additionalClass = (additionalClass || "") + " consoleItemOutput-Async";
                }
                        _super.call(this, value, hasChildren, hasIcon, hasSeparator, name, additionalClass, htmlLines, fullHtmlLines);
                this._matchingInputId = (typeof inputId !== "undefined" && typeof inputId !== "null" ? inputId : "-1");
            }
            Object.defineProperty(TreeViewOutputItem.prototype, "matchingInputId", {
                get: function () {
                    return this._matchingInputId;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(TreeViewOutputItem.prototype, "viewableTypeFlags", {
                get: function () {
                    return 0;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(TreeViewOutputItem.prototype, "typeEvaluationId", {
                get: function () {
                    return null;
                },
                enumerable: true,
                configurable: true
            });
            TreeViewOutputItem.prototype.evaluateAsType = function (proxy, viewType, onOutput) {
                if((this.viewableTypeFlags & viewType) === viewType) {
                    switch(viewType) {
                        case ViewableTypeFlags.html:
                            proxy.callRemote("getObjectItemAsHtml", [
                                this.typeEvaluationId
                            ], onOutput);
                            break;
                        case ViewableTypeFlags.object:
                            proxy.callRemote("getHtmlItemAsObject", [
                                this.typeEvaluationId
                            ], onOutput);
                            break;
                        default:
                            return false;
                    }
                    return true;
                }
                return false;
            };
            return TreeViewOutputItem;
        })(TreeViewItem);
        ObjectView.TreeViewOutputItem = TreeViewOutputItem;        
        var TreeViewObjectItem = (function (_super) {
            __extends(TreeViewObjectItem, _super);
            function TreeViewObjectItem(outputObject, nameOverride, watchExpression) {
                if(watchExpression) {
                    this._watchExpression = watchExpression;
                }
                var className = "consoleItemOutput";
                var useValueString = false;
                switch(outputObject.detailedType) {
                    case "exception":
                        className += " consoleItemOutput-Exception";
                        break;
                    case "undefined":
                        className += " consoleItemOutput-Undefined";
                        break;
                    case "null":
                        className += " consoleItemOutput-Null";
                        break;
                    case "boolean":
                        className += " consoleItemOutput-Bool";
                        break;
                    case "number":
                        className += " consoleItemOutput-Number";
                        break;
                    case "string":
                        className += " consoleItemOutput-String";
                        break;
                    case "function":
                        className += " consoleItemOutput-Function";
                        break;
                    case "array":
                        className += " consoleItemOutput-Array";
                        useValueString = true;
                        break;
                    case "object":
                        className += " consoleItemOutput-Object";
                        useValueString = true;
                        break;
                    case "internal":
                        className += " consoleItemOutput-Internal";
                        break;
                }
                var isChild = (!!nameOverride);
                useValueString = useValueString && !isChild;
                var hasIcon = (!isChild);
                var limitToSingleLine = (isChild || (outputObject.detailedType === "function" && outputObject.isExpandable));
                var listValue = TreeViewItem.encodeValueForListItem(outputObject.value, outputObject.detailedType, outputObject.isExpandable, limitToSingleLine);
                var fullHtmlLines = null;
                if(limitToSingleLine && listValue.htmlLines && listValue.htmlLines.length > 1) {
                    fullHtmlLines = listValue.htmlLines.slice(0);
                    listValue.htmlLines = [
                        listValue.htmlLines.shift()
                    ];
                }
                var name = TreeViewItem.getFirstLine(nameOverride || outputObject.name);
                if(outputObject.isExpandable) {
                    var displayValue;
                    if(useValueString) {
                        var valueString = outputObject.valueString;
                        displayValue = valueString || outputObject.name;
                    } else {
                        displayValue = outputObject.name;
                    }
                    var listValue = TreeViewItem.encodeValueForListItem(displayValue, outputObject.detailedType, true, true, !useValueString);
                    if((!listValue.htmlLines) && useValueString) {
                        listValue.htmlLines = [
                            listValue.value
                        ];
                    }
                    if(limitToSingleLine && listValue.htmlLines && listValue.htmlLines.length > 1) {
                        fullHtmlLines = listValue.htmlLines.slice(0);
                        listValue.htmlLines = [
                            listValue.htmlLines.shift()
                        ];
                    }
                    switch(outputObject.detailedType) {
                        case "function":
                            if(!isChild) {
                                name = null;
                            } else {
                                name = (name || Common.ObjectView.TreeViewUtils.consoleUITypeStrings.functionName);
                            }
                            break;
                        case "array":
                            name = (name || Common.ObjectView.TreeViewUtils.consoleUITypeStrings.arrayName);
                            break;
                        default:
                            name = (name || Common.ObjectView.TreeViewUtils.consoleUITypeStrings.objectName);
                            break;
                    }
                }
                        _super.call(this, outputObject.inputId, listValue.value, outputObject.isExpandable, hasIcon, !isChild, name, className, listValue.htmlLines, fullHtmlLines);
                this._originalObject = outputObject;
                if(Array.isArray(outputObject.value)) {
                    this._children = this.createChildren();
                    this._hasLoadedChildren = true;
                } else {
                    this._remoteExpansionId = outputObject.value;
                    this._hasLoadedChildren = false;
                }
            }
            TreeViewObjectItem.prototype.getWatchExpression = function () {
                if(this.name === "[functions]" || !this.name || this.name.indexOf("...") >= 0) {
                    return undefined;
                }
                return this._watchExpression;
            };
            TreeViewObjectItem.prototype.buildWatchExpressionForChild = function (childConsoleItemName, parentWatchExpression) {
                var watchExpression;
                if(!parentWatchExpression) {
                } else if(childConsoleItemName === "[functions]" || childConsoleItemName.indexOf("...") >= 0) {
                    watchExpression = parentWatchExpression;
                } else if(!isNaN(parseInt(childConsoleItemName))) {
                    watchExpression = parentWatchExpression + "[" + childConsoleItemName + "]";
                } else {
                    watchExpression = parentWatchExpression + "." + childConsoleItemName;
                }
                return watchExpression;
            };
            TreeViewObjectItem.prototype.createChildren = function () {
                var obj = this._originalObject;
                if(!this._sortedPropertyNames) {
                    this._sortedPropertyNames = toolwindowHelpers.getSortedArrayProperties(obj.value, "propertyName");
                }
                var functions, prototype;
                var children = [];
                for(var i = 0; i < this._sortedPropertyNames.length; i++) {
                    var propIndex = this._sortedPropertyNames[i];
                    var propName = obj.value[propIndex].propertyName;
                    var childObject = obj.value[propIndex].propertyValue;
                    var childWatchExpression = this.buildWatchExpressionForChild(propName, this._watchExpression);
                    if(propName === "[functions]" && childObject.isInternalProperty === true) {
                        functions = new TreeViewObjectItem(childObject, propName, childWatchExpression);
                    } else {
                        var child = new TreeViewObjectItem(childObject, propName, childWatchExpression);
                        children.push(child);
                    }
                }
                if(functions) {
                    children.unshift(functions);
                }
                return children;
            };
            TreeViewObjectItem.prototype.loadChildren = function (proxy, onExpansionComplete) {
                var _this = this;
                proxy.callRemote("getObjectChildren", [
                    this._remoteExpansionId
                ], function (expandedObj) {
                    if(!expandedObj) {
                        _this._originalObject.value = [
                            {
                                propertyName: "undefined",
                                propertyValue: {
                                    detailedType: "undefined"
                                }
                            }
                        ];
                    } else if(!expandedObj.isExpandable) {
                        _this._originalObject.value = [
                            {
                                propertyName: "undefined",
                                propertyValue: {
                                    detailedType: "undefined"
                                }
                            }
                        ];
                    } else {
                        _this._originalObject.value = expandedObj.value;
                    }
                    _this._children = _this.createChildren();
                    _this._hasLoadedChildren = true;
                    onExpansionComplete();
                });
            };
            TreeViewObjectItem.prototype.createOnExpansionCompleteWrapper = function (onComplete) {
                var _this = this;
                return function () {
                    onComplete(_this._children);
                    toolwindowHelpers.codeMarker(toolwindowHelpers.codeMarkers.perfBrowserTools_DiagnosticsToolWindowsExpandConsoleObjectEnd);
                };
            };
            Object.defineProperty(TreeViewObjectItem.prototype, "viewableTypeFlags", {
                get: function () {
                    return (this._originalObject.isHtmlViewableType ? ViewableTypeFlags.html : 0);
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(TreeViewObjectItem.prototype, "typeEvaluationId", {
                get: function () {
                    return (this._remoteExpansionId || this._originalObject.uid);
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(TreeViewObjectItem.prototype, "isExpandable", {
                get: function () {
                    return this._originalObject.isExpandable;
                },
                enumerable: true,
                configurable: true
            });
            TreeViewObjectItem.prototype.getChildren = function (proxy, onComplete) {
                if(this.isExpandable) {
                    toolwindowHelpers.codeMarker(toolwindowHelpers.codeMarkers.perfBrowserTools_DiagnosticsToolWindowsExpandConsoleObjectBegin);
                    var onExpansionComplete = this.createOnExpansionCompleteWrapper(onComplete);
                    if(this._hasLoadedChildren) {
                        onExpansionComplete();
                    } else {
                        this.loadChildren(proxy, onExpansionComplete);
                    }
                }
            };
            TreeViewObjectItem.prototype.getCopyText = function (indent) {
                if (typeof indent === "undefined") { indent = ""; }
                var text = indent;
                switch(this._originalObject.detailedType) {
                    case "array":
                    case "object":
                        var openSymbol = "{";
                        var closeSymbol = "}";
                        if(this._originalObject.detailedType === "array") {
                            openSymbol = "[";
                            closeSymbol = "]";
                        }
                        if(!this._children || this._children.length === 0) {
                            text += openSymbol + " " + closeSymbol;
                        } else {
                            text += openSymbol + "\r\n";
                            var nextIndent = indent + (indent || "   ");
                            for(var i = 0; i < this._children.length; i++) {
                                var child = this._children[i];
                                if(i !== 0) {
                                    text += ",\r\n";
                                }
                                text += nextIndent + child.name + ": " + child.getCopyText(nextIndent).trim();
                            }
                            text += "\r\n" + indent + closeSymbol;
                        }
                        break;
                    case "string":
                        if(this._originalObject && this._originalObject.value) {
                            text += this._originalObject.value;
                        } else {
                            text += this.value;
                        }
                        break;
                    default:
                        text += this.value;
                        break;
                }
                return text;
            };
            return TreeViewObjectItem;
        })(TreeViewOutputItem);
        ObjectView.TreeViewObjectItem = TreeViewObjectItem;        
        var TreeViewHtmlItem = (function (_super) {
            __extends(TreeViewHtmlItem, _super);
            function TreeViewHtmlItem(outputObject, htmlValue, nodeIndex) {
                var inputId;
                var remoteId;
                var isExpandable;
                var value;
                var hasSeparator;
                if(htmlValue && htmlValue.localizeId) {
                    try  {
                        htmlValue.text = toolwindowHelpers.loadString(htmlValue.localizeId);
                    } catch (e) {
                    }
                }
                if(outputObject) {
                    inputId = outputObject.inputId;
                    remoteId = outputObject.value.uid;
                    isExpandable = outputObject.value.hasChildren;
                    value = outputObject.value;
                    hasSeparator = true;
                } else {
                    inputId = "-1";
                    remoteId = htmlValue.uid;
                    isExpandable = htmlValue.hasChildren;
                    value = htmlValue;
                    hasSeparator = false;
                }
                var listValue = TreeViewItem.getHtmlTreeLines(value, nodeIndex);
                if(isExpandable) {
                    this._footerLine = listValue.htmlLines.pop();
                }
                this._headerText = listValue.headerText;
                this._footerText = listValue.footerText;
                        _super.call(this, inputId, listValue.headerText + listValue.footerText, isExpandable, hasSeparator, hasSeparator, null, "consoleItemOutput", listValue.htmlLines);
                this._originalObject = (outputObject || htmlValue);
                this._remoteExpansionId = remoteId;
                this._isExpandable = isExpandable;
            }
            TreeViewHtmlItem.prototype.createChildren = function (childValues) {
                var htmlItem = (this._originalObject.value ? this._originalObject.value : this._originalObject);
                var useNodeNumbers = (htmlItem.tag === "NodeList" || htmlItem.tag === "HtmlCollection");
                var children = [];
                for(var i = 0; i < childValues.length; i++) {
                    var htmlValue = childValues[i];
                    if(!htmlValue.tag && (!htmlValue.text || !(/\S/).test(htmlValue.text))) {
                        continue;
                    }
                    var child = new TreeViewHtmlItem(null, htmlValue, (useNodeNumbers ? i : undefined));
                    children.push(child);
                }
                var footer = new TreeViewItem(this._footerText, false, false, false, null, "consoleItemOutput", [
                    this._footerLine
                ]);
                children.push(footer);
                return children;
            };
            TreeViewHtmlItem.prototype.loadChildren = function (proxy, onExpansionComplete) {
                var _this = this;
                proxy.callRemote("getHtmlChildren", [
                    this._remoteExpansionId
                ], function (childValues) {
                    if(!childValues) {
                        childValues = [];
                    }
                    _this._children = _this.createChildren(childValues);
                    _this._hasLoadedChildren = true;
                    onExpansionComplete();
                });
            };
            TreeViewHtmlItem.prototype.createOnExpansionCompleteWrapper = function (onComplete) {
                var _this = this;
                return function () {
                    onComplete(_this._children);
                    toolwindowHelpers.codeMarker(toolwindowHelpers.codeMarkers.perfBrowserTools_DiagnosticsToolWindowsExpandConsoleObjectEnd);
                };
            };
            Object.defineProperty(TreeViewHtmlItem.prototype, "viewableTypeFlags", {
                get: function () {
                    return ViewableTypeFlags.object;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(TreeViewHtmlItem.prototype, "typeEvaluationId", {
                get: function () {
                    return (this._originalObject.value ? this._originalObject.value.uid : this._originalObject.uid);
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(TreeViewHtmlItem.prototype, "isExpandable", {
                get: function () {
                    return this._isExpandable;
                },
                enumerable: true,
                configurable: true
            });
            TreeViewHtmlItem.prototype.getChildren = function (proxy, onComplete) {
                if(this.isExpandable) {
                    toolwindowHelpers.codeMarker(toolwindowHelpers.codeMarkers.perfBrowserTools_DiagnosticsToolWindowsExpandConsoleObjectBegin);
                    var onExpansionComplete = this.createOnExpansionCompleteWrapper(onComplete);
                    if(this._hasLoadedChildren) {
                        onExpansionComplete();
                    } else {
                        this.loadChildren(proxy, onExpansionComplete);
                    }
                }
            };
            TreeViewHtmlItem.prototype.getCopyText = function (indent) {
                if (typeof indent === "undefined") { indent = ""; }
                var text = indent;
                text += this._headerText;
                if(!this._children || this._children.length === 0) {
                    text += this._footerText;
                } else {
                    var nextIndent = indent + (indent || "   ");
                    for(var i = 0; i < this._children.length; i++) {
                        var child = this._children[i];
                        text += "\r\n" + nextIndent + child.getCopyText(nextIndent);
                    }
                    text += "\r\n" + indent + this._footerText;
                }
                return text;
            };
            return TreeViewHtmlItem;
        })(TreeViewOutputItem);
        ObjectView.TreeViewHtmlItem = TreeViewHtmlItem;        
        var TreeViewTraceStylesItem = (function (_super) {
            __extends(TreeViewTraceStylesItem, _super);
            function TreeViewTraceStylesItem(outputObject) {
                this._originalObject = outputObject;
                var styleRows = {
                };
                var styleGroups = {
                    inherited: {
                    },
                    declared: {
                    }
                };
                var allStyles = outputObject.value;
                var allStylesLength = allStyles.length;
                for(var index = 0; index < allStylesLength; index++) {
                    var currentStyle = allStyles[index];
                    var currentStrikeKey = currentStyle.strikeKey = TreeViewTraceStylesItem.getStrikeKey(currentStyle);
                    if(!styleRows[currentStrikeKey]) {
                        styleRows[currentStrikeKey] = [];
                        styleRows[currentStrikeKey].activeUid = null;
                    }
                    styleRows[currentStrikeKey].push({
                        index: index,
                        uid: currentStyle.uid,
                        style: currentStyle
                    });
                }
                for(var property in styleRows) {
                    styleRows[property] = styleRows[property].sort(function (a, b) {
                        return a.index > b.index;
                    });
                    var styleRowsLength = styleRows[property].length;
                    for(var index = 0; index < styleRowsLength; index++) {
                        var group = styleRows[property];
                        if(group[index].style.enabled) {
                            group.activeUid = group[0].uid;
                            break;
                        }
                    }
                }
                var styleKeys = [];
                for(var styleNames in styleRows) {
                    styleKeys.push({
                        key: styleNames
                    });
                }
                var sortedStyleKeys = toolwindowHelpers.getSortedArrayProperties(styleKeys, "key");
                var children = [];
                var sortedStyleKeysLength = sortedStyleKeys.length;
                for(var keyIndex = 0; keyIndex < sortedStyleKeysLength; keyIndex++) {
                    var styleName = styleKeys[sortedStyleKeys[keyIndex]].key;
                    var styleRules = styleRows[styleName];
                    var activeUid = styleRules.activeUid;
                    var rules = [];
                    var activeStyleHtml;
                    var activeStyleValue;
                    var styleRulesLength = styleRules.length;
                    for(var index = 0; index < styleRulesLength; index++) {
                        var cssRuleApplied = styleRules[index];
                        if(cssRuleApplied && cssRuleApplied.style) {
                            var style = cssRuleApplied.style;
                            var rule = new TreeViewStyleItem(style, activeUid === style.uid);
                            if(activeUid === style.uid) {
                                activeStyleHtml = rule.getHtmlContent();
                                activeStyleValue = style.value;
                            }
                            rules.push(rule);
                        }
                    }
                    var propGroup = new TreeViewCssStyleGroup(styleName, activeStyleHtml, activeStyleValue, false);
                    var rulesLength = rules.length;
                    for(var i = 0; i < rulesLength; i++) {
                        propGroup.addChild(rules[i]);
                    }
                    children.push(propGroup);
                }
                this._children = children;
                var groupName = toolwindowHelpers.loadString("CSSTraceStyles");
                        _super.call(this, outputObject.inputId, groupName, outputObject.isExpandable, false);
            }
            TreeViewTraceStylesItem.prototype.getChildren = function (proxy, onComplete) {
                onComplete(this._children);
            };
            Object.defineProperty(TreeViewTraceStylesItem.prototype, "isExpandable", {
                get: function () {
                    return this._originalObject.isExpandable;
                },
                enumerable: true,
                configurable: true
            });
            TreeViewTraceStylesItem.prototype.getCopyText = function (indent) {
                if (typeof indent === "undefined") { indent = ""; }
                var text = indent;
                var nextIndent = indent + (indent || "   ");
                for(var i = 0; i < this._children.length; i++) {
                    var child = this._children[i];
                    text += "\r\n" + child.getCopyText(nextIndent);
                }
                text += "\r\n";
                return text;
            };
            TreeViewTraceStylesItem.getStrikeKey = function getStrikeKey(style) {
                if(style.selector && style.selector.indexOf("::") >= 0) {
                    var pseudoElement = style.selector.match(/::[\w\-]+/);
                    if(pseudoElement && pseudoElement.length === 1) {
                        return pseudoElement[0] + " " + style.property;
                    }
                }
                return style.property;
            };
            TreeViewTraceStylesItem.isColorProperty = function isColorProperty(propertyName) {
                if(!propertyName || propertyName.indexOf("color") === -1) {
                    return false;
                }
                switch(propertyName.toLowerCase()) {
                    case "background-color":
                    case "border-bottom-color":
                    case "border-left-color":
                    case "border-right-color":
                    case "border-top-color":
                    case "color":
                    case "column-rule-color":
                    case "layout-border-bottom-color":
                    case "layout-border-left-color":
                    case "layout-border-right-color":
                    case "layout-border-top-color":
                    case "outline-color":
                    case "stop-color":
                    case "flood-color":
                    case "lighting-color":
                    case "scrollbar-3dlight-color":
                    case "scrollbar-arrow-color":
                    case "scrollbar-base-color":
                    case "scrollbar-darkshadow-color":
                    case "scrollbar-face-color":
                    case "scrollbar-highlight-color":
                    case "scrollbar-shadow-color":
                    case "scrollbar-track-color":
                        return true;
                }
                return false;
            };
            return TreeViewTraceStylesItem;
        })(TreeViewOutputItem);
        ObjectView.TreeViewTraceStylesItem = TreeViewTraceStylesItem;        
        var TreeViewNotifyItem = (function (_super) {
            __extends(TreeViewNotifyItem, _super);
            function TreeViewNotifyItem(notifyObject) {
                var type = notifyObject.notifyType;
                var messageObj;
                if(typeof notifyObject.message === "object") {
                    messageObj = notifyObject.message;
                } else {
                    var messageString = "undefined";
                    if(notifyObject.message && notifyObject.message.toString) {
                        messageString = notifyObject.message.toString();
                    }
                    messageObj = {
                        message: messageString
                    };
                }
                if(notifyObject.notifyType === "consoleItemCDContext") {
                    type = TreeViewNotifyItem.getNotifyTypeString(TreeViewNotifyType.info);
                    try  {
                        messageObj.message = toolwindowHelpers.loadString("CDContextChanged", notifyObject.message);
                    } catch (ex) {
                    }
                }
                if(notifyObject.message && notifyObject.message.localizeId) {
                    try  {
                        messageObj.message = toolwindowHelpers.loadString(notifyObject.message.localizeId, notifyObject.message.args || undefined);
                    } catch (e) {
                    }
                }
                var listValue = TreeViewItem.encodeValueForListItem(messageObj.message, "string");
                var fileInfo = "";
                if(typeof notifyObject.message === "object" && (messageObj.messageId || messageObj.fileUrl || messageObj.lineNumber || messageObj.columnNumber)) {
                    listValue.htmlLines = [];
                    if(messageObj.messageId) {
                        var messageId = messageObj.messageId;
                        var startText = messageObj.message.substring(0, messageId.length);
                        if(startText === messageId) {
                            var helpLink = "<span class='BPT-HelpLink' data-linkKeyword='" + messageId + "'>" + messageId + "</span>";
                            listValue.htmlLines.push(helpLink + toolwindowHelpers.htmlEscape(messageObj.message.substring(messageId.length)));
                        }
                    }
                    if(messageObj.fileUrl) {
                        var url = Common.ObjectView.TreeViewUtils.wrapInQuotes(toolwindowHelpers.htmlEscape(messageObj.fileUrl));
                        var line = "";
                        var col = "";
                        var useLineAndColumn = false;
                        if(messageObj.lineNumber !== null && !isNaN(messageObj.lineNumber)) {
                            if(messageObj.columnNumber === null || isNaN(messageObj.columnNumber)) {
                                messageObj.columnNumber = 1;
                            }
                            line = " data-linkLine='" + messageObj.lineNumber + "'";
                            col = " data-linkCol='" + messageObj.columnNumber + "'";
                            useLineAndColumn = true;
                        }
                        var shortUrl = toolwindowHelpers.createShortenedUrlText(messageObj.fileUrl);
                        var tooltip = Common.ObjectView.TreeViewUtils.wrapInQuotes(toolwindowHelpers.htmlEscape(messageObj.fileUrl));
                        var fileLabel;
                        if(useLineAndColumn) {
                            fileLabel = toolwindowHelpers.htmlEscape(toolwindowHelpers.loadString("EventFullScriptPositionText", [
                                shortUrl, 
                                messageObj.lineNumber, 
                                messageObj.columnNumber
                            ]));
                        } else {
                            fileLabel = toolwindowHelpers.htmlEscape(toolwindowHelpers.loadString("ScriptErrorFile", shortUrl));
                        }
                        listValue.htmlLines.push("<span class='BPT-FileLink' role='link' data-linkUrl=" + url + line + col + " title=" + tooltip + ">" + fileLabel + "</span>");
                        fileInfo = fileLabel;
                    } else {
                        var useLine = false;
                        var useColumn = false;
                        if(messageObj.lineNumber !== null && !isNaN(messageObj.lineNumber)) {
                            useLine = true;
                            if(messageObj.columnNumber !== null && !isNaN(messageObj.columnNumber)) {
                                useColumn = true;
                            }
                        }
                        var lineLabel = null;
                        if(useLine && useColumn) {
                            lineLabel = toolwindowHelpers.htmlEscape(toolwindowHelpers.loadString("EventScriptPositionText", [
                                messageObj.lineNumber, 
                                messageObj.columnNumber
                            ]));
                        } else if(useLine) {
                            lineLabel = toolwindowHelpers.htmlEscape(toolwindowHelpers.loadString("ScriptErrorLine", messageObj.lineNumber));
                        }
                        if(lineLabel) {
                            listValue.htmlLines[0] += " " + lineLabel;
                            fileInfo = lineLabel;
                        }
                    }
                }
                        _super.call(this, notifyObject.inputId, listValue.value, false, true, true, null, type, listValue.htmlLines);
                this._originalObject = notifyObject;
                this._notifyType = TreeViewNotifyItem.parseNotifyTypeString(notifyObject.notifyType);
                this._message = listValue.value;
                this._fileInfo = fileInfo;
            }
            Object.defineProperty(TreeViewNotifyItem.prototype, "notifyType", {
                get: function () {
                    return this._notifyType;
                },
                enumerable: true,
                configurable: true
            });
            TreeViewNotifyItem.prototype.getCopyText = function (indent) {
                if (typeof indent === "undefined") { indent = ""; }
                var text = indent;
                text += this._message;
                if(this._fileInfo) {
                    text += "\r\n" + indent + this._fileInfo;
                }
                return text;
            };
            TreeViewNotifyItem.getNotifyTypeString = function getNotifyTypeString(notifyType) {
                switch(notifyType) {
                    case TreeViewNotifyType.assert:
                        return "consoleItemError";
                    case TreeViewNotifyType.error:
                        return "consoleItemError";
                    case TreeViewNotifyType.info:
                        return "consoleItemInfo";
                    case TreeViewNotifyType.log:
                        return "consoleItemLog";
                    case TreeViewNotifyType.warn:
                        return "consoleItemWarn";
                    default:
                        return null;
                }
            };
            TreeViewNotifyItem.parseNotifyTypeString = function parseNotifyTypeString(notifyType) {
                switch(notifyType) {
                    case "consoleItemError":
                        return TreeViewNotifyType.error;
                    case "consoleItemInfo":
                        return TreeViewNotifyType.info;
                    case "consoleItemLog":
                        return TreeViewNotifyType.log;
                    case "consoleItemWarn":
                        return TreeViewNotifyType.warn;
                    default:
                        return null;
                }
            };
            return TreeViewNotifyItem;
        })(TreeViewOutputItem);
        ObjectView.TreeViewNotifyItem = TreeViewNotifyItem;        
        var TreeViewGroupItem = (function (_super) {
            __extends(TreeViewGroupItem, _super);
            function TreeViewGroupItem(title, isCollapsed, name, html) {
                if (typeof title === "undefined") { title = ""; }
                if (typeof name === "undefined") { name = null; }
                var listValue = TreeViewItem.encodeValueForListItem(title, "string", false, true);
                var listName = name ? TreeViewItem.encodeValueForListItem(name, "string", false, true).value : null;
                        _super.call(this, listValue.value, true, false, true, listName, "consoleOutputInput", html || listValue.htmlLines);
                this._title = title;
                this._isInitialCollapsed = !!isCollapsed;
                this._children = [];
            }
            Object.defineProperty(TreeViewGroupItem.prototype, "isExpandable", {
                get: function () {
                    return true;
                },
                enumerable: true,
                configurable: true
            });
            TreeViewGroupItem.prototype.getChildren = function (proxy, onComplete) {
                onComplete(this._children);
            };
            TreeViewGroupItem.prototype.addChild = function (item, afterSibling) {
                if(!afterSibling) {
                    this._children.push(item);
                } else {
                    var index = this._children.indexOf(afterSibling);
                    if(index > -1) {
                        this._children.splice(index + 1, 0, item);
                    } else {
                        this._children.push(item);
                    }
                }
            };
            TreeViewGroupItem.prototype.getCopyText = function (indent, filter) {
                if (typeof indent === "undefined") { indent = ""; }
                var text = indent;
                var nextIndent = indent + (indent || "   ");
                for(var i = 0; i < this._children.length; i++) {
                    var child = this._children[i];
                    if(!filter) {
                        filter = function (item) {
                            return true;
                        };
                    }
                    if(filter(child)) {
                        text += "\r\n" + child.getCopyText(nextIndent);
                    }
                }
                text += "\r\n";
                return text;
            };
            TreeViewGroupItem.prototype.isItemInGroup = function (item) {
                return (this._children.indexOf(item) > -1);
            };
            TreeViewGroupItem.prototype.isFirstUIChildNeeded = function () {
                return (this._children.length === 0 && !this._isInitialCollapsed);
            };
            return TreeViewGroupItem;
        })(TreeViewItem);
        ObjectView.TreeViewGroupItem = TreeViewGroupItem;        
        var TreeViewCssStyleGroup = (function (_super) {
            __extends(TreeViewCssStyleGroup, _super);
            function TreeViewCssStyleGroup(propertyName, propertyValueHtml, propertyValue, isCollapsed) {
                        _super.call(this, null, isCollapsed, propertyName, propertyValueHtml);
                this._propertyName = propertyName;
                this._propertyValueHtml = propertyValueHtml.length > 0 ? propertyValueHtml[0] : "";
                this._propertyValue = propertyValue;
            }
            TreeViewCssStyleGroup.prototype.getCopyText = function (indent) {
                if (typeof indent === "undefined") { indent = ""; }
                return indent + this._propertyName + ": " + this._propertyValue + ";\r\n";
            };
            return TreeViewCssStyleGroup;
        })(TreeViewGroupItem);
        ObjectView.TreeViewCssStyleGroup = TreeViewCssStyleGroup;        
        var TreeViewStyleItem = (function (_super) {
            __extends(TreeViewStyleItem, _super);
            function TreeViewStyleItem(style, isActive) {
                var colorThumbnail = (TreeViewTraceStylesItem.isColorProperty(style.property) ? "<span class='Console-ColorThumbnail' style='background-color: " + style.value + "' title='" + style.value + "'></span>" : "");
                var nameColumn = (style.inherited ? "<" + style.inherited.toLowerCase() + "> " : "") + style.selector;
                var html = [
                    colorThumbnail + "<span class='Console-StyleItem-Value Console-Html-CSS-Value' >" + style.value + "</span>"
                ];
                var additionalClass = (isActive ? "" : " Console-Style-Disabled ") + "Console-Html-CSS-Selector";
                        _super.call(this, null, false, false, false, nameColumn, additionalClass, html);
                this._html = html;
                this._styleObject = style;
            }
            TreeViewStyleItem.prototype.getHtmlContent = function () {
                return this._html;
            };
            TreeViewStyleItem.prototype.getCopyText = function (indent) {
                if (typeof indent === "undefined") { indent = ""; }
                return indent + this._styleObject.selector + " {\r\n" + "   " + this._styleObject.property.toLowerCase() + ": " + this._styleObject.value + "\r\n" + "}\r\n";
            };
            return TreeViewStyleItem;
        })(TreeViewItem);
        ObjectView.TreeViewStyleItem = TreeViewStyleItem;        
        var TreeViewCountItem = (function (_super) {
            __extends(TreeViewCountItem, _super);
            function TreeViewCountItem(notifyObject) {
                var name = notifyObject.message.name;
                if(name === undefined || name === null) {
                    name = "";
                }
                        _super.call(this, notifyObject.inputId, notifyObject.message.message, false, false, false, name + ":", null, null);
            }
            return TreeViewCountItem;
        })(TreeViewOutputItem);
        ObjectView.TreeViewCountItem = TreeViewCountItem;        
    })(Common.ObjectView || (Common.ObjectView = {}));
    var ObjectView = Common.ObjectView;
})(Common || (Common = {}));
//@ sourceMappingURL=treeViewItems.js.map

// button.ts
var __extends = this.__extends || function (d, b) {
    function __() { this.constructor = d; }
    __.prototype = b.prototype;
    d.prototype = new __();
};
var Common;
(function (Common) {
    (function (Controls) {
        var Button = (function (_super) {
            __extends(Button, _super);
            function Button(element) {
                var _this = this;
                        _super.call(this, element);
                this.rootElement.addEventListener("click", function (e) {
                    return _this.onClick(e);
                });
                this.rootElement.addEventListener("keydown", function (e) {
                    return _this.onKeydown(e);
                });
                this.rootElement.addEventListener("mousedown", function (e) {
                    return _this.onMouseDown(e);
                });
                this.rootElement.addEventListener("mouseup", function (e) {
                    return _this.onMouseUpLeave(e);
                });
                this.rootElement.addEventListener("mouseleave", function (e) {
                    return _this.onMouseUpLeave(e);
                });
            }
            Button.prototype.onMouseDown = function (ev) {
                if(!this.disabled) {
                    this.rootElement.classList.add("BPT-ToolbarButton-MouseDown");
                }
            };
            Button.prototype.onMouseUpLeave = function (ev) {
                this.rootElement.classList.remove("BPT-ToolbarButton-MouseDown");
            };
            Object.defineProperty(Button.prototype, "click", {
                get: function () {
                    return this._onClick;
                },
                set: function (value) {
                    this._onClick = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(Button.prototype, "content", {
                get: function () {
                    return this.rootElement.innerHTML;
                },
                set: function (value) {
                    this.rootElement.innerHTML = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(Button.prototype, "tooltip", {
                get: function () {
                    return this.rootElement.getAttribute("title");
                },
                set: function (value) {
                    this.rootElement.setAttribute("title", value);
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(Button.prototype, "disabled", {
                get: function () {
                    return this.rootElement.disabled;
                },
                set: function (value) {
                    this.rootElement.disabled = value;
                },
                enumerable: true,
                configurable: true
            });
            Button.prototype.onClick = function (ev) {
                this.rootElement.focus();
                if(this._onClick) {
                    this._onClick();
                }
            };
            Button.prototype.onKeydown = function (ev) {
                if(ev.keyCode === Common.KeyCodes.SPACE || ev.keyCode === Common.KeyCodes.ENTER) {
                    if(this._onClick) {
                        this._onClick();
                    }
                    ev.preventDefault();
                }
            };
            return Button;
        })(Controls.Control);
        Controls.Button = Button;        
    })(Common.Controls || (Common.Controls = {}));
    var Controls = Common.Controls;
})(Common || (Common = {}));
//@ sourceMappingURL=button.js.map

// radioButton.ts
var __extends = this.__extends || function (d, b) {
    function __() { this.constructor = d; }
    __.prototype = b.prototype;
    d.prototype = new __();
};
var Common;
(function (Common) {
    (function (Controls) {
        var RadioButton = (function (_super) {
            __extends(RadioButton, _super);
            function RadioButton(element) {
                var _this = this;
                        _super.call(this, element);
                this._radioButtonElement = this.rootElement;
                RadioButton._radioButtons.push(this);
                this.rootElement.addEventListener("click", function (e) {
                    return _this.onCheck(e);
                });
                this.updateAriaProperties();
            }
            RadioButton._radioButtons = [];
            Object.defineProperty(RadioButton.prototype, "check", {
                get: function () {
                    return this._onCheck;
                },
                set: function (value) {
                    this._onCheck = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(RadioButton.prototype, "checked", {
                get: function () {
                    return this._radioButtonElement.checked;
                },
                set: function (value) {
                    this._radioButtonElement.checked = value;
                    this.updateAriaProperties();
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(RadioButton.prototype, "disabled", {
                get: function () {
                    return this.rootElement.disabled;
                },
                set: function (value) {
                    this.rootElement.disabled = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(RadioButton.prototype, "groupName", {
                get: function () {
                    return this._radioButtonElement.name;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(RadioButton.prototype, "focusableElement", {
                get: function () {
                    return this._radioButtonElement;
                },
                enumerable: true,
                configurable: true
            });
            RadioButton.prototype.onCheck = function (ev) {
                if(this.checked) {
                    this.rootElement.focus();
                    if(this._onCheck) {
                        this._onCheck();
                    }
                    for(var i = 0; i < RadioButton._radioButtons.length; ++i) {
                        var otherButton = RadioButton._radioButtons[i];
                        if(otherButton !== this && otherButton.groupName === this.groupName) {
                            otherButton.updateAriaProperties();
                        }
                    }
                }
                this.updateAriaProperties();
            };
            RadioButton.prototype.updateAriaProperties = function () {
                this.rootElement.setAttribute("aria-checked", "" + this.checked);
            };
            return RadioButton;
        })(Controls.Control);
        Controls.RadioButton = RadioButton;        
    })(Common.Controls || (Common.Controls = {}));
    var Controls = Common.Controls;
})(Common || (Common = {}));
//@ sourceMappingURL=radioButton.js.map

// toggleButton.ts
var __extends = this.__extends || function (d, b) {
    function __() { this.constructor = d; }
    __.prototype = b.prototype;
    d.prototype = new __();
};
var Common;
(function (Common) {
    (function (Controls) {
        var ToggleButton = (function (_super) {
            __extends(ToggleButton, _super);
            function ToggleButton(element) {
                var _this = this;
                        _super.call(this, element);
                F12.Tools.Utility.Assert.AreEqual(this.rootElement.getAttribute("role"), "button", "Missing button role");
                this.rootElement.addEventListener("DOMAttrModified", function (evt) {
                    if(evt.attrName === "aria-pressed") {
                        var isSelected = evt.newValue === "true";
                        _this.rootElement.setAttribute("selected", "" + isSelected);
                        if(_this._onSelectChanged && evt.newValue != evt.prevValue) {
                            _this._onSelectChanged(isSelected);
                        }
                    }
                });
                this.selected = this.selected;
            }
            Object.defineProperty(ToggleButton.prototype, "selectedChanged", {
                get: function () {
                    return this._onSelectChanged;
                },
                set: function (value) {
                    this._onSelectChanged = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(ToggleButton.prototype, "selected", {
                get: function () {
                    return this.rootElement.getAttribute("aria-pressed") === "true";
                },
                set: function (value) {
                    this.rootElement.setAttribute("aria-pressed", "" + value);
                },
                enumerable: true,
                configurable: true
            });
            ToggleButton.prototype.onClick = function (ev) {
                _super.prototype.onClick.call(this, ev);
                this.selected = !this.selected;
            };
            ToggleButton.prototype.onKeydown = function (ev) {
                if(ev.keyCode === Common.KeyCodes.SPACE || ev.keyCode === Common.KeyCodes.ENTER) {
                    _super.prototype.onKeydown.call(this, ev);
                    this.selected = !this.selected;
                    ev.preventDefault();
                }
            };
            return ToggleButton;
        })(Controls.Button);
        Controls.ToggleButton = ToggleButton;        
    })(Common.Controls || (Common.Controls = {}));
    var Controls = Common.Controls;
})(Common || (Common = {}));
//@ sourceMappingURL=toggleButton.js.map

// toolbar.ts
var __extends = this.__extends || function (d, b) {
    function __() { this.constructor = d; }
    __.prototype = b.prototype;
    d.prototype = new __();
};
var Common;
(function (Common) {
    (function (Controls) {
        var Toolbar = (function (_super) {
            __extends(Toolbar, _super);
            function Toolbar(root, container) {
                if(typeof root === "undefined") {
                    root = document.createElement("div");
                }
                        _super.call(this, root);
                this.rootElement.className = "toolbar";
                this._toolbarContainer = container;
                if(typeof this._toolbarContainer === "undefined") {
                    this._toolbarContainer = new ToolbarContainer();
                }
                this.appendChild(this._toolbarContainer);
                this._toolbarChildren = new Array();
            }
            Toolbar.prototype.appendToolbarControl = function (control) {
                this._toolbarContainer.appendChild(control);
                this._toolbarChildren.push(control);
            };
            return Toolbar;
        })(Controls.Control);
        Controls.Toolbar = Toolbar;        
        var ToolbarContainer = (function (_super) {
            __extends(ToolbarContainer, _super);
            function ToolbarContainer(root) {
                if(typeof root === "undefined") {
                    root = document.createElement("div");
                }
                        _super.call(this, root);
                this.rootElement.className = "toolbarContainer";
            }
            return ToolbarContainer;
        })(Controls.Control);
        Controls.ToolbarContainer = ToolbarContainer;        
        var ToolbarSeparator = (function (_super) {
            __extends(ToolbarSeparator, _super);
            function ToolbarSeparator(root) {
                if(typeof root === "undefined") {
                    root = document.createElement("div");
                }
                        _super.call(this, root);
                this.rootElement.innerHTML = "<div>&nbsp;</div>";
                this.rootElement.className = "separator";
            }
            return ToolbarSeparator;
        })(Controls.Control);
        Controls.ToolbarSeparator = ToolbarSeparator;        
    })(Common.Controls || (Common.Controls = {}));
    var Controls = Common.Controls;
})(Common || (Common = {}));
//@ sourceMappingURL=toolbar.js.map

// comboBox.ts
var __extends = this.__extends || function (d, b) {
    function __() { this.constructor = d; }
    __.prototype = b.prototype;
    d.prototype = new __();
};
var Common;
(function (Common) {
    (function (Controls) {
        var ComboBox = (function (_super) {
            __extends(ComboBox, _super);
            function ComboBox(root) {
                var _this = this;
                        _super.call(this, root);
                this._selectElement = document.createElement("select");
                this._selectElement.addEventListener("change", function (ev) {
                    return _this.onChanged(ev);
                });
                this._optionElements = null;
                this.rootElement.appendChild(this._selectElement);
            }
            Object.defineProperty(ComboBox.prototype, "disabled", {
                get: function () {
                    return this._selectElement.disabled;
                },
                set: function (value) {
                    this._selectElement.disabled = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(ComboBox.prototype, "items", {
                set: function (value) {
                    this.clearItems();
                    this._optionElements = [];
                    for(var i = 0; i < value.length; ++i) {
                        var option = document.createElement("option");
                        option.value = value[i].value;
                        option.text = value[i].text;
                        this._optionElements.push(option);
                        this._selectElement.appendChild(option);
                    }
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(ComboBox.prototype, "value", {
                get: function () {
                    return this._selectElement.value;
                },
                set: function (value) {
                    var fireEvent = this._selectElement.value !== value;
                    this._selectElement.value = value;
                    if(fireEvent) {
                        this.fireValueChangedEvent();
                    }
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(ComboBox.prototype, "valueChanged", {
                get: function () {
                    return this._valueChanged;
                },
                set: function (handler) {
                    this._valueChanged = handler;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(ComboBox.prototype, "focusableElement", {
                get: function () {
                    return this._selectElement;
                },
                enumerable: true,
                configurable: true
            });
            ComboBox.prototype.clearItems = function () {
                if(this._optionElements) {
                    for(var i = 0; i < this._optionElements.length; ++i) {
                        this._selectElement.removeChild(this._optionElements[i]);
                    }
                    this._optionElements = null;
                }
            };
            ComboBox.prototype.onChanged = function (ev) {
                this.fireValueChangedEvent();
            };
            ComboBox.prototype.fireValueChangedEvent = function () {
                if(this.valueChanged) {
                    this.valueChanged(this.value);
                }
            };
            return ComboBox;
        })(Controls.Control);
        Controls.ComboBox = ComboBox;        
    })(Common.Controls || (Common.Controls = {}));
    var Controls = Common.Controls;
})(Common || (Common = {}));
//@ sourceMappingURL=comboBox.js.map

// dataListTextBox.ts
var __extends = this.__extends || function (d, b) {
    function __() { this.constructor = d; }
    __.prototype = b.prototype;
    d.prototype = new __();
};
var Common;
(function (Common) {
    (function (Controls) {
        var DataListTextBox = (function (_super) {
            __extends(DataListTextBox, _super);
            function DataListTextBox(root) {
                var _this = this;
                        _super.call(this, root);
                this._idPostfix = DataListTextBox._globalIdPostfix++;
                var dataListId = "textBoxDataList" + this._idPostfix;
                this._inputElement = document.createElement("input");
                this._inputElement.type = "text";
                this._inputElement.setAttribute("list", dataListId);
                this._inputElement.addEventListener("input", function (ev) {
                    return _this.onInput(ev);
                });
                this._inputElement.addEventListener("keydown", function (ev) {
                    return _this.onKeydown(ev);
                });
                this._inputElement.addEventListener("change", function (ev) {
                    return _this.onChange(ev);
                });
                this._dataListElement = document.createElement("datalist");
                this._dataListElement.id = dataListId;
                this._optionElements = null;
                this.rootElement.appendChild(this._inputElement);
                this.rootElement.appendChild(this._dataListElement);
            }
            DataListTextBox._globalIdPostfix = 1;
            Object.defineProperty(DataListTextBox.prototype, "items", {
                set: function (value) {
                    this.clearItems();
                    this._optionElements = [];
                    for(var i = 0; i < value.length; ++i) {
                        var option = document.createElement("option");
                        option.text = value[i].text;
                        this._optionElements.push(option);
                        this._dataListElement.appendChild(option);
                    }
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(DataListTextBox.prototype, "text", {
                get: function () {
                    return this._inputElement.value;
                },
                set: function (value) {
                    this._inputElement.value = value;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(DataListTextBox.prototype, "textChanged", {
                get: function () {
                    return this._valueChanged;
                },
                set: function (handler) {
                    this._valueChanged = handler;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(DataListTextBox.prototype, "textCommitted", {
                get: function () {
                    return this._valueCommitted;
                },
                set: function (handler) {
                    this._valueCommitted = handler;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(DataListTextBox.prototype, "focusableElement", {
                get: function () {
                    return this._inputElement;
                },
                enumerable: true,
                configurable: true
            });
            DataListTextBox.prototype.clearItems = function () {
                if(this._optionElements) {
                    for(var i = 0; i < this._optionElements.length; ++i) {
                        this._dataListElement.removeChild(this._optionElements[i]);
                    }
                    this._optionElements = null;
                }
            };
            DataListTextBox.prototype.onInput = function (ev) {
                if(this.textChanged) {
                    this.textChanged(this.text);
                }
            };
            DataListTextBox.prototype.onKeydown = function (ev) {
                var _this = this;
                if(ev.keyCode === Common.KeyCodes.ENTER) {
                    window.setImmediate(function () {
                        if(_this.textCommitted) {
                            _this.textCommitted(_this.text);
                        }
                    });
                }
            };
            DataListTextBox.prototype.onChange = function (ev) {
                if(this.textCommitted) {
                    this.textCommitted(this.text);
                }
            };
            return DataListTextBox;
        })(Controls.Control);
        Controls.DataListTextBox = DataListTextBox;        
    })(Common.Controls || (Common.Controls = {}));
    var Controls = Common.Controls;
})(Common || (Common = {}));
//@ sourceMappingURL=dataListTextBox.js.map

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
// SIG // MIIapwYJKoZIhvcNAQcCoIIamDCCGpQCAQExCzAJBgUr
// SIG // DgMCGgUAMGcGCisGAQQBgjcCAQSgWTBXMDIGCisGAQQB
// SIG // gjcCAR4wJAIBAQQQEODJBs441BGiowAQS9NQkAIBAAIB
// SIG // AAIBAAIBAAIBADAhMAkGBSsOAwIaBQAEFO2gREGIF5Og
// SIG // WxJ9Zd4F9KZ9OyezoIIVgjCCBMMwggOroAMCAQICEzMA
// SIG // AAA0JDFAyaDBeY0AAAAAADQwDQYJKoZIhvcNAQEFBQAw
// SIG // dzELMAkGA1UEBhMCVVMxEzARBgNVBAgTCldhc2hpbmd0
// SIG // b24xEDAOBgNVBAcTB1JlZG1vbmQxHjAcBgNVBAoTFU1p
// SIG // Y3Jvc29mdCBDb3Jwb3JhdGlvbjEhMB8GA1UEAxMYTWlj
// SIG // cm9zb2Z0IFRpbWUtU3RhbXAgUENBMB4XDTEzMDMyNzIw
// SIG // MDgyNVoXDTE0MDYyNzIwMDgyNVowgbMxCzAJBgNVBAYT
// SIG // AlVTMRMwEQYDVQQIEwpXYXNoaW5ndG9uMRAwDgYDVQQH
// SIG // EwdSZWRtb25kMR4wHAYDVQQKExVNaWNyb3NvZnQgQ29y
// SIG // cG9yYXRpb24xDTALBgNVBAsTBE1PUFIxJzAlBgNVBAsT
// SIG // Hm5DaXBoZXIgRFNFIEVTTjpCOEVDLTMwQTQtNzE0NDEl
// SIG // MCMGA1UEAxMcTWljcm9zb2Z0IFRpbWUtU3RhbXAgU2Vy
// SIG // dmljZTCCASIwDQYJKoZIhvcNAQEBBQADggEPADCCAQoC
// SIG // ggEBAOUaB60KlizUtjRkyzQg8rwEWIKLtQncUtRwn+Jc
// SIG // LOf1aqT1ti6xgYZZAexJbCkEHvU4i1cY9cAyDe00kOzG
// SIG // ReW7igolqu+he4fY8XBnSs1q3OavBZE97QVw60HPq7El
// SIG // ZrurorcY+XgTeHXNizNcfe1nxO0D/SisWGDBe72AjTOT
// SIG // YWIIsY9REmWPQX7E1SXpLWZB00M0+peB+PyHoe05Uh/4
// SIG // 6T7/XoDJBjYH29u5asc3z4a1GktK1CXyx8iNr2FnitpT
// SIG // L/NMHoMsY8qgEFIRuoFYc0KE4zSy7uqTvkyC0H2WC09/
// SIG // L88QXRpFZqsC8V8kAEbBwVXSg3JCIoY6pL6TUAECAwEA
// SIG // AaOCAQkwggEFMB0GA1UdDgQWBBRfS0LeDLk4oNRmNo1W
// SIG // +3RZSWaBKzAfBgNVHSMEGDAWgBQjNPjZUkZwCu1A+3b7
// SIG // syuwwzWzDzBUBgNVHR8ETTBLMEmgR6BFhkNodHRwOi8v
// SIG // Y3JsLm1pY3Jvc29mdC5jb20vcGtpL2NybC9wcm9kdWN0
// SIG // cy9NaWNyb3NvZnRUaW1lU3RhbXBQQ0EuY3JsMFgGCCsG
// SIG // AQUFBwEBBEwwSjBIBggrBgEFBQcwAoY8aHR0cDovL3d3
// SIG // dy5taWNyb3NvZnQuY29tL3BraS9jZXJ0cy9NaWNyb3Nv
// SIG // ZnRUaW1lU3RhbXBQQ0EuY3J0MBMGA1UdJQQMMAoGCCsG
// SIG // AQUFBwMIMA0GCSqGSIb3DQEBBQUAA4IBAQAPQlCg1R6t
// SIG // Fz8fCqYrN4pnWC2xME8778JXaexl00zFUHLycyX25IQC
// SIG // xXUccVhDq/HJqo7fym9YPInnL816Nexm19Veuo6fV4aU
// SIG // EKDrUTetV/YneyNPGdjgbXYEJTBhEq2ljqMmtkjlU/JF
// SIG // TsW4iScQnanjzyPpeWyuk2g6GvMTxBS2ejqeQdqZVp7Q
// SIG // 0+AWlpByTK8B9yQG+xkrmLJVzHqf6JI6azF7gPMOnleL
// SIG // t+YFtjklmpeCKTaLOK6uixqs7ufsLr9LLqUHNYHzEyDq
// SIG // tEqTnr+cg1Z/rRUvXClxC5RnOPwwv2Xn9Tne6iLth4yr
// SIG // sju1AcKt4PyOJRUMIr6fDO0dMIIE7DCCA9SgAwIBAgIT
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
// SIG // L54/LlUWa8kTo/0xggSRMIIEjQIBATCBkDB5MQswCQYD
// SIG // VQQGEwJVUzETMBEGA1UECBMKV2FzaGluZ3RvbjEQMA4G
// SIG // A1UEBxMHUmVkbW9uZDEeMBwGA1UEChMVTWljcm9zb2Z0
// SIG // IENvcnBvcmF0aW9uMSMwIQYDVQQDExpNaWNyb3NvZnQg
// SIG // Q29kZSBTaWduaW5nIFBDQQITMwAAALARrwqL0Duf3QAB
// SIG // AAAAsDAJBgUrDgMCGgUAoIGqMBkGCSqGSIb3DQEJAzEM
// SIG // BgorBgEEAYI3AgEEMBwGCisGAQQBgjcCAQsxDjAMBgor
// SIG // BgEEAYI3AgEVMCMGCSqGSIb3DQEJBDEWBBTGzbKUHzPZ
// SIG // 6mb86UKuVSwmgjCMaTBKBgorBgEEAYI3AgEMMTwwOqAg
// SIG // gB4AQwBvAG0AbQBvAG4ATQBlAHIAZwBlAGQALgBqAHOh
// SIG // FoAUaHR0cDovL21pY3Jvc29mdC5jb20wDQYJKoZIhvcN
// SIG // AQEBBQAEggEAid6fYutscIdcQHh3Y+4+sLl9DCsUdapp
// SIG // uYozqi5U5/6kTnXa+3Ty//ikip65RgJiWQv+jYUxFzMO
// SIG // Gu+1uBvzigK3I5VU8oTNFTIiEFYQ4MZkdx+sex5YQ5jq
// SIG // m2qN4bQiQ2EChGJWjPtINfNDVW3tafzQi2vud3bl/jov
// SIG // S6s/8Dq/tnUpDfXBoGplk5qLsGdxCiPMROSrv8UkczfZ
// SIG // 6j+xIQtEVWXizg1Sc2zEXhVJCQtnHa59s2bLs9E/A4OP
// SIG // pBhd1XdmlGK9CzkyU0ufzsiKNprwrCmv0/WfK0nNfXM6
// SIG // QNS6JIAH7UroP0TS7SMqGMr9OlNW9zjwnAO7mKA+sMKh
// SIG // jKGCAigwggIkBgkqhkiG9w0BCQYxggIVMIICEQIBATCB
// SIG // jjB3MQswCQYDVQQGEwJVUzETMBEGA1UECBMKV2FzaGlu
// SIG // Z3RvbjEQMA4GA1UEBxMHUmVkbW9uZDEeMBwGA1UEChMV
// SIG // TWljcm9zb2Z0IENvcnBvcmF0aW9uMSEwHwYDVQQDExhN
// SIG // aWNyb3NvZnQgVGltZS1TdGFtcCBQQ0ECEzMAAAA0JDFA
// SIG // yaDBeY0AAAAAADQwCQYFKw4DAhoFAKBdMBgGCSqGSIb3
// SIG // DQEJAzELBgkqhkiG9w0BBwEwHAYJKoZIhvcNAQkFMQ8X
// SIG // DTEzMTAwNTA4NTEzMVowIwYJKoZIhvcNAQkEMRYEFBtQ
// SIG // 5UBPhS3AAZKVqS8a08DAoS+kMA0GCSqGSIb3DQEBBQUA
// SIG // BIIBAGWP77EMxcks1uy6KAzEWYG+f0oeS5mYBmVPmz7B
// SIG // bfPzoHX1cq1Ka3Lg2aPFyx4kQL6p1CCUhkg1+5xI+NbO
// SIG // QcJ41p0lIG5I3WOCcVMgZXMNH0vS5ISmJPBXAnkXRqot
// SIG // wny2qSHsXv+v/XPXDrQOp4mAwCRBGXPqpUTLUo/zfums
// SIG // LRgVfvOthDsG1Zjdn+UpOK23tlo3uXCqIDgs9KUjfSj9
// SIG // 1Kbzi5Ekff7KQI7mcV794wx4syLklTZ6w+LMoBBDAxHn
// SIG // ekT6cAc9/Erjh9s/FhnPSDk7IL/8Q2wkVByWw+CF5U11
// SIG // 7S0yDeJblM6l8QGPUrTtp8oR6slzhfWp8EY/ax4=
// SIG // End signature block
