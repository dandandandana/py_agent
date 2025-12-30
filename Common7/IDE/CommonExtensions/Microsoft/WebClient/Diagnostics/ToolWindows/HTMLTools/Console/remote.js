var F12;
(function (F12) {
    "use strict";
    (function (Tools) {
        (function (Console) {
            var RemoteCode = (function () {
                function RemoteCode() {
                    this.maxItemTraverseCount = 500;
                    this.defaultTimerName = "default";
                    this.consoleNotificationQueue = [];
                    this.currentWindowContext = null;
                    this.resultMap = {
                    };
                    this.consoleTimers = {
                    };
                    this.consoleCounters = {
                    };
                    this.consoleDefaultCounter = 0;
                }
                RemoteCode.prototype.initialize = function () {
                    if(typeof browser !== 'undefined') {
                        Common.RemoteHelpers.addListener(browser, 'beforeScriptExecute', remoteCode.onBeforeScriptExecute);
                        Common.RemoteHelpers.addListener(browser, "consoleMessage", function (e) {
                            remoteCode.onConsoleMessage(e.source, e.level, e.messageId, e.messageText, e.fileUrl, e.line, e.column);
                        });
                    }
                    remoteHelpers.initialize("ConsolePort", remoteCode.initializePage, "__BROWSERTOOLS_CONSOLE_BREAKMODE_FUNC");
                    this.initializeWebWorkers();
                };
                RemoteCode.prototype.addNodeRemovedEventListener = function (documentWindow) {
                    if(Common.RemoteHelpers.getDocumentMode() > 8) {
                        if(!remoteCode.onMainWindowNodeRemovedSafeEventListener) {
                            var safeRemover = Common.RemoteHelpers.addSafeListener(documentWindow, documentWindow.document, "DOMNodeRemoved", remoteCode.onDomNodeRemoved);
                            remoteCode.onMainWindowNodeRemovedSafeEventListener = safeRemover;
                        } else {
                            Common.RemoteHelpers.addListener(documentWindow.document, "DOMNodeRemoved", remoteCode.onMainWindowNodeRemovedSafeEventListener);
                        }
                    }
                };
                RemoteCode.prototype.removeNodeRemovedEventListener = function (unsafeWindow) {
                    if(unsafeWindow) {
                        Common.RemoteHelpers.removeListener(unsafeWindow.document, "DOMNodeRemoved", remoteCode.onMainWindowNodeRemovedSafeEventListener);
                        if(unsafeWindow.frames) {
                            for(var i = 0, len = unsafeWindow.frames.length; i < len; i++) {
                                var frame = unsafeWindow.frames[i];
                                if(frame && Common.RemoteHelpers.isWindow(frame)) {
                                    var iframe = dom.getCrossSiteWindow(unsafeWindow, frame);
                                    if(iframe) {
                                        this.removeNodeRemovedEventListener(iframe);
                                    }
                                }
                            }
                        }
                    } else if(remoteCode.onMainWindowNodeRemovedSafeEventListener) {
                        this.removeNodeRemovedEventListener(browser.document.parentWindow);
                        remoteCode.onMainWindowNodeRemovedSafeEventListener = null;
                    }
                };
                RemoteCode.prototype.onDomNodeRemoved = function (e) {
                    if(remoteCode.currentWindowContext !== browser.document.parentWindow) {
                        var searchTargets = (e.target.nodeName === "IFRAME") ? [
                            e.target
                        ] : e.target.getElementsByTagName("IFRAME");
                        for(var i = 0, n = searchTargets.length; i < n; i++) {
                            var iframe = searchTargets[i].contentWindow;
                            if(Common.RemoteHelpers.isCrossSiteWindow(browser.document.parentWindow, iframe)) {
                                iframe = dom.getCrossSiteWindow(browser.document.parentWindow, iframe);
                            }
                            if(iframe && remoteCode.anyIFrames(iframe, function (unsafeWindow) {
                                return unsafeWindow === remoteCode.currentWindowContext;
                            })) {
                                remoteCode.onConsoleFunc("cd", {
                                    argsCount: 0
                                }, true);
                                break;
                            }
                        }
                    }
                    remoteCode.constructors = null;
                };
                RemoteCode.prototype.anyIFrames = function (unsafeWindow, func) {
                    var current = func(unsafeWindow);
                    if(current) {
                        return true;
                    }
                    if(unsafeWindow.frames) {
                        for(var i = 0, len = unsafeWindow.frames.length; i < len; i++) {
                            var frame = unsafeWindow.frames[i];
                            if(frame && Common.RemoteHelpers.isWindow(frame)) {
                                var iframe = dom.getCrossSiteWindow(unsafeWindow, frame);
                                if(iframe && this.anyIFrames(iframe, func)) {
                                    return true;
                                }
                            }
                        }
                    }
                    return false;
                };
                RemoteCode.getInstance = function getInstance() {
                    return remoteCode;
                };
                Object.defineProperty(RemoteCode.prototype, "suppressPostCode", {
                    get: function () {
                        return "suppressOutput-{9724EC8B-E0A8-4B3B-94CB-AB1F31CB47DB}";
                    },
                    enumerable: true,
                    configurable: true
                });
                RemoteCode.prototype.initializePage = function () {
                    var defaultView = remoteCode.currentWindowContext = Common.RemoteHelpers.getDefaultView(mainBrowser.document);
                    try  {
                        browser.executeScript("(function () { })();", defaultView);
                    } catch (e) {
                        remoteCode.onDocumentNotReady();
                        return;
                    }
                    try  {
                        remoteCode.initializeConsoles(defaultView);
                        var connectionInfo = {
                            docMode: Common.RemoteHelpers.getDocumentMode(),
                            contextInfo: defaultView.location.href
                        };
                        remoteHelpers.port.postMessage("Handshake:" + JSON.stringify(connectionInfo));
                        remoteHelpers.initializeDocumentTries = 0;
                        remoteCode.consoleCounters = {
                        };
                        remoteCode.consoleDefaultCounter = 0;
                    } catch (e) {
                    }
                };
                RemoteCode.prototype.onDocumentNotReady = function () {
                    try  {
                        setTimeout(function () {
                            remoteHelpers.port.postMessage("DocumentNotYetReady");
                            remoteHelpers.initializeDocumentTries = Math.min(100, remoteHelpers.initializeDocumentTries + 1);
                        }, remoteHelpers.initializeDocumentMaxTries * 100);
                    } catch (e) {
                    }
                };
                RemoteCode.prototype.initializeConsoles = function (realWindow) {
                    try  {
                        remoteCode.initializeConsole(realWindow);
                    } catch (e) {
                    }
                    if(realWindow === browser.document.parentWindow) {
                        remoteCode.removeNodeRemovedEventListener();
                    }
                    remoteCode.addNodeRemovedEventListener(realWindow);
                    if(realWindow.frames) {
                        for(var i = 0, len = realWindow.frames.length; i < len; i++) {
                            var frame = realWindow.frames[i];
                            if(frame && Common.RemoteHelpers.isWindow(frame)) {
                                var iframe = dom.getCrossSiteWindow(realWindow, frame);
                                if(iframe) {
                                    remoteCode.initializeConsoles(iframe);
                                }
                            }
                        }
                    }
                };
                RemoteCode.prototype.defineInjectedConsoleObjFunction = function (injectedConsole, consoleObj, realWindow, functionName, func) {
                    consoleObj[functionName] = remoteHelpers.createSafeFunction(realWindow, func);
                    injectedConsole[functionName] = consoleObj[functionName];
                };
                RemoteCode.prototype.initializeConsole = function (realWindow) {
                    var consoleObj = realWindow.console;
                    var injectedConsole = {
                    };
                    var unloadHandler = function () {
                        Common.RemoteHelpers.removeListener(toolUI, "detach", detachHandler);
                    };
                    var detachHandler = function () {
                        remoteCode.onDetach(realWindow, injectedConsole);
                        Common.RemoteHelpers.removeListener(toolUI, "detach", detachHandler);
                    };
                    Common.RemoteHelpers.addListener(toolUI, "detach", detachHandler);
                    if(!remoteCode.unloadSafe) {
                        remoteCode.unloadSafe = Common.RemoteHelpers.addSafeListener(realWindow, realWindow, "unload", unloadHandler);
                    }
                    realWindow.__BROWSERTOOLS_CONSOLE_BREAKMODE_FUNC = remoteHelpers.createSafeFunction(realWindow, function (id, data) {
                        remoteCode.onBreakModeFunc(id, data);
                    });
                    var $func = function () {
                        return window.document.getElementById.apply(window.document, arguments);
                    };
                    var $$func = function () {
                        return window.document.querySelectorAll.apply(window.document, arguments);
                    };
                    var scriptFor$ = "window.__BROWSERTOOLS_CONSOLE = {};" + "window.__BROWSERTOOLS_CONSOLE.$ = " + $func.toString() + ";" + "window.__BROWSERTOOLS_CONSOLE.$$ = " + $$func.toString() + ";";
                    scriptFor$ = JSON.stringify(scriptFor$).slice(1, -1);
                    browser.executeScript(scriptFor$, realWindow);
                    realWindow.__BROWSERTOOLS_CONSOLE.performBreakmodeIntellisense = browser.createSafeFunction(realWindow, function (id, expression, windowContext) {
                        remoteCode.performBreakmodeIntellisense(id, expression, windowContext);
                    });
                    if(!consoleObj && typeof (console) !== "undefined") {
                        consoleObj = realWindow.console = console;
                    } else if((!realWindow.console) && (typeof (console) === "undefined")) {
                        if(realWindow["eval"]) {
                            realWindow["eval"]("{ document.parentWindow['console'] = {};}");
                        } else {
                            realWindow["execScript"]("{ document.parentWindow['console'] = {};}");
                        }
                        consoleObj = realWindow.console;
                    }
                    if(consoleObj.log === undefined) {
                        this.defineInjectedConsoleObjFunction(injectedConsole, consoleObj, realWindow, "log", function (msg) {
                            remoteCode.onConsoleFunc(Common.ObjectView.TreeViewUtils.consoleNotifyType.log, msg);
                        });
                    }
                    if(consoleObj.info === undefined) {
                        this.defineInjectedConsoleObjFunction(injectedConsole, consoleObj, realWindow, "info", function (msg) {
                            remoteCode.onConsoleFunc(Common.ObjectView.TreeViewUtils.consoleNotifyType.info, msg);
                        });
                    }
                    if(consoleObj.warn === undefined) {
                        this.defineInjectedConsoleObjFunction(injectedConsole, consoleObj, realWindow, "warn", function (msg) {
                            remoteCode.onConsoleFunc(Common.ObjectView.TreeViewUtils.consoleNotifyType.warn, msg);
                        });
                    }
                    if(consoleObj.error === undefined) {
                        this.defineInjectedConsoleObjFunction(injectedConsole, consoleObj, realWindow, "error", function (msg) {
                            remoteCode.onConsoleFunc(Common.ObjectView.TreeViewUtils.consoleNotifyType.error, msg);
                        });
                    }
                    if(consoleObj.assert === undefined) {
                        this.defineInjectedConsoleObjFunction(injectedConsole, consoleObj, realWindow, "assert", function (test, msg) {
                            if(!test) {
                                remoteCode.onConsoleFunc(Common.ObjectView.TreeViewUtils.consoleNotifyType.assert, msg);
                            }
                        });
                    }
                    this.defineInjectedConsoleObjFunction(injectedConsole, consoleObj, realWindow, "time", function (name) {
                        remoteCode.createConsoleTimer(name);
                    });
                    this.defineInjectedConsoleObjFunction(injectedConsole, consoleObj, realWindow, "timeEnd", function (name) {
                        remoteCode.endConsoleTimer(name);
                    });
                    this.defineInjectedConsoleObjFunction(injectedConsole, consoleObj, realWindow, "group", function (name) {
                        remoteCode.startGroup(name, false);
                    });
                    this.defineInjectedConsoleObjFunction(injectedConsole, consoleObj, realWindow, "groupCollapsed", function (name) {
                        remoteCode.startGroup(name, true);
                    });
                    this.defineInjectedConsoleObjFunction(injectedConsole, consoleObj, realWindow, "groupEnd", function () {
                        remoteCode.endGroup();
                    });
                    if(Common.RemoteHelpers.getDocumentMode() >= 10) {
                        var trace = function () {
                            var stackTrace = (function () {
                                try  {
                                    throw new Error("");
                                } catch (ex) {
                                    return ex.stack;
                                }
                            })();
                            var messages = stackTrace ? stackTrace.split("\n") : "";
                            messages.splice(0, 3);
                            console.log("console.trace()\n" + messages.join("\n"));
                        };
                        var scriptForTrace = "console.trace = " + trace.toString();
                        scriptForTrace = JSON.stringify(scriptForTrace).slice(1, -1);
                        browser.executeScript(scriptForTrace, realWindow);
                        injectedConsole["trace"] = consoleObj["trace"];
                    } else {
                        this.defineInjectedConsoleObjFunction(injectedConsole, consoleObj, realWindow, "trace", function () {
                            remoteCode.onConsoleFunc(Common.ObjectView.TreeViewUtils.consoleNotifyType.warn, {
                                localizeId: "ConsoleUnsupportedDocumentModeAPIError",
                                args: [
                                    String(Common.RemoteHelpers.getDocumentMode()), 
                                    String("console.trace")
                                ]
                            });
                        });
                    }
                    this.defineInjectedConsoleObjFunction(injectedConsole, consoleObj, realWindow, "clear", function () {
                        remoteCode.onConsoleFunc("clear");
                        return remoteCode.suppressPostCode;
                    });
                    this.defineInjectedConsoleObjFunction(injectedConsole, consoleObj, realWindow, "dir", function (obj) {
                        remoteCode.onConsoleFunc("dir", obj);
                    });
                    this.defineInjectedConsoleObjFunction(injectedConsole, consoleObj, realWindow, "dirxml", function (obj) {
                        remoteCode.onConsoleFunc("dirxml", obj);
                    });
                    this.defineInjectedConsoleObjFunction(injectedConsole, consoleObj, realWindow, "debug", function (msg) {
                        try  {
                            remoteCode.onConsoleFunc(Common.ObjectView.TreeViewUtils.consoleNotifyType.log, msg.toString());
                        } catch (e) {
                            remoteCode.onConsoleFunc(Common.ObjectView.TreeViewUtils.consoleNotifyType.error, e);
                        }
                    });
                    this.defineInjectedConsoleObjFunction(injectedConsole, consoleObj, realWindow, "count", function (obj) {
                        remoteCode.count(obj);
                    });
                    this.defineInjectedConsoleObjFunction(injectedConsole, consoleObj, realWindow, "countReset", function (obj) {
                        remoteCode.countReset(obj);
                    });
                    this.defineInjectedConsoleObjFunction(injectedConsole, consoleObj, realWindow, "cd", function (obj) {
                        remoteCode.onConsoleFunc("cd", {
                            obj: obj,
                            argsCount: arguments.length
                        });
                    });
                    if(consoleObj.select === undefined || (consoleObj.select && consoleObj.select.toString && consoleObj.select.toString() === "\nfunction select() {\n    [native code]\n}\n")) {
                        this.defineInjectedConsoleObjFunction(injectedConsole, consoleObj, realWindow, "select", function (obj) {
                            remoteCode.consoleSelectNotInitialized();
                        });
                    }
                };
                RemoteCode.prototype.initializeWebWorkers = function () {
                    Common.RemoteHelpers.addListener(browser, "webWorkerCreated", remoteCode.onWebWorkerCreated);
                    var workerBreakmodeFunc = function (id, data) {
                        try  {
                            if(!data.isError) {
                                if(data.result) {
                                    if(typeof data.result === 'object') {
                                        data.result = data.result.toString();
                                    } else {
                                        data.result = data.result;
                                    }
                                }
                            }
                            (diagnostics).postMessage('breakmode_func', JSON.stringify({
                                id: id,
                                data: data
                            }));
                        } catch (e) {
                            (diagnostics).postMessage('breakmode_func', JSON.stringify({
                                id: id,
                                data: {
                                    isError: true,
                                    result: e
                                }
                            }));
                        }
                    };
                    var breakModeFunction = "worker.worker.__BROWSERTOOLS_CONSOLE_BREAKMODE_FUNC = worker.createSafeFunction(worker.worker, " + workerBreakmodeFunc.toString() + ");";
                    browser.workerStartupScript = breakModeFunction;
                    var workers = browser.workers;
                    for(var id in workers) {
                        workers[id].addEventListener("message", this.onWorkerMessage);
                        workers[id].executeScriptAsync(breakModeFunction, "breakmode_func");
                    }
                };
                RemoteCode.prototype.onWorkerMessage = function (e) {
                    if(e.type && e.type === "breakmode_func" && e.message) {
                        var message = JSON.parse(e.message);
                        remoteCode.onBreakModeFunc(message.id, message.data);
                    }
                };
                RemoteCode.prototype.onWebWorkerCreated = function (e) {
                    var workers = browser.workers;
                    if(e.id && workers[e.id]) {
                        workers[e.id].addEventListener("message", remoteCode.onWorkerMessage);
                    }
                };
                RemoteCode.prototype.onBeforeScriptExecute = function (dispatchWindow) {
                    if(dispatchWindow && dispatchWindow.browserOrWindow) {
                        dispatchWindow = dispatchWindow.browserOrWindow;
                    }
                    var realWindow;
                    try  {
                        realWindow = dispatchWindow.document.parentWindow;
                    } catch (ex) {
                        return;
                    }
                    if(realWindow === mainBrowser.document.parentWindow) {
                        remoteCode.currentWindowContext = realWindow;
                        if(remoteHelpers.port) {
                            remoteHelpers.postAllMessages();
                            remoteCode.initializePage();
                        }
                    } else {
                        try  {
                            var currentWindow = remoteCode.currentWindowContext.document.parentWindow;
                        } catch (e) {
                            remoteCode.currentWindowContext = realWindow;
                        }
                        remoteCode.initializeConsoles(realWindow);
                    }
                    remoteCode.ensureConstructorsAreAvailable(true);
                };
                RemoteCode.prototype.onDetach = function (realWindow, injectedConsole) {
                    remoteHelpers.initializeDocumentTries = 0;
                    Common.RemoteHelpers.removeListener(browser, 'beforeScriptExecute', remoteCode.onBeforeScriptExecute);
                    remoteCode.removeNodeRemovedEventListener();
                    try  {
                        if(realWindow.console) {
                            var functionsNotRemoved = 0;
                            for(var prop in injectedConsole) {
                                if(realWindow.console[prop] === injectedConsole[prop]) {
                                    if(Common.RemoteHelpers.getDocumentMode() < 9) {
                                        realWindow.console[prop] = null;
                                    } else {
                                        delete realWindow.console[prop];
                                    }
                                } else {
                                    functionsNotRemoved++;
                                }
                            }
                            if(functionsNotRemoved === 0) {
                                var deleteConsole = true;
                                for(var i in realWindow.console) {
                                    if(realWindow.console[i]) {
                                        deleteConsole = false;
                                        break;
                                    }
                                }
                                if(deleteConsole) {
                                    delete realWindow.console;
                                }
                            }
                        }
                        if(realWindow.__BROWSERTOOLS_CONSOLE_BREAKMODE_FUNC) {
                            delete realWindow.__BROWSERTOOLS_CONSOLE_BREAKMODE_FUNC;
                        }
                        if(remoteCode.unloadSafe) {
                            Common.RemoteHelpers.removeListener(realWindow, "unload", remoteCode.unloadSafe);
                            remoteCode.unloadSafe = null;
                        }
                    } catch (ex) {
                    }
                    injectedConsole = null;
                };
                RemoteCode.prototype.callInvoker = function (win, input) {
                    if(!win.execScript) {
                        var evalString = win.eval.toString();
                        if(evalString !== "\nfunction eval() {\n    [native code]\n}\n" && remoteCode.notifyCallback) {
                            remoteCode.onConsoleFunc(Common.ObjectView.TreeViewUtils.consoleNotifyType.error, {
                                localizeId: "ModifiedEvalFunction"
                            });
                            remoteHelpers.isEvalModified = true;
                        }
                    }
                    var returnValue = {
                        result: undefined,
                        isError: false
                    };
                    var inlineConsole = [];
                    try  {
                        if((typeof win.cd) === 'undefined') {
                            win.cd = win.console.cd;
                            inlineConsole.push({
                                name: 'cd',
                                func: win.console.cd
                            });
                        }
                        if((typeof win.dir) === 'undefined') {
                            win.dir = win.console.dir;
                            inlineConsole.push({
                                name: 'dir',
                                func: win.console.dir
                            });
                        }
                        if((typeof win.select) === 'undefined') {
                            win.select = win.console.select;
                            inlineConsole.push({
                                name: 'select',
                                func: win.console.select
                            });
                        }
                        if((typeof win.$) === 'undefined') {
                            win.$ = win.__BROWSERTOOLS_CONSOLE.$;
                            inlineConsole.push({
                                name: '$',
                                func: win.$
                            });
                        }
                        if((typeof win.$$) === 'undefined') {
                            win.$$ = win.__BROWSERTOOLS_CONSOLE.$$;
                            inlineConsole.push({
                                name: '$$',
                                func: win.$$
                            });
                        }
                        if(win.__BROWSERTOOLS_DOMEXPLORER_STORED_ELEMENTS) {
                            for(var i = 0; i <= 4; i++) {
                                if((typeof win["$" + i]) === 'undefined') {
                                    win["$" + i] = win.__BROWSERTOOLS_DOMEXPLORER_STORED_ELEMENTS[i];
                                    inlineConsole.push({
                                        name: "$" + i,
                                        func: win["$" + i]
                                    });
                                }
                            }
                        }
                        var escapedInput = JSON.stringify(input).slice(1, -1);
                        try  {
                            returnValue.result = browser.executeScript(escapedInput, win);
                        } catch (e) {
                            returnValue.result = win.document.__IE_DEVTOOLBAR_CONSOLE_EVAL_RESULT;
                            returnValue.isError = true;
                        }
                    } catch (invokerEx) {
                        returnValue = {
                            result: undefined,
                            isError: false
                        };
                    }
                    for(var i = 0; i < inlineConsole.length; i++) {
                        if(win[inlineConsole[i].name] === inlineConsole[i].func) {
                            if(Common.RemoteHelpers.getDocumentMode() < 9) {
                                win[inlineConsole[i].name] = undefined;
                            } else {
                                delete win[inlineConsole[i].name];
                            }
                        }
                    }
                    return returnValue;
                };
                RemoteCode.prototype.onConsoleMessage = function (source, level, messageId, messageText, fileUrl, lineNumber, columnNumber) {
                    if(source === "HTML" && messageId === 1300) {
                        if(remoteCode.clearCallback) {
                            remoteCode.reset();
                            remoteCode.clearCallback();
                        }
                    }
                    if(source === "CONSOLE") {
                        switch(messageId) {
                            case 6000:
                                remoteCode.onConsoleFunc(Common.ObjectView.TreeViewUtils.consoleNotifyType.log, messageText, true);
                                return;
                            case 6001:
                                remoteCode.onConsoleFunc(Common.ObjectView.TreeViewUtils.consoleNotifyType.warn, messageText, true);
                                return;
                            case 6002:
                                if(messageText === "ConsoleSelectError") {
                                    remoteCode.onConsoleFunc(Common.ObjectView.TreeViewUtils.consoleNotifyType.error, {
                                        localizeId: messageText
                                    });
                                } else {
                                    remoteCode.onConsoleFunc(Common.ObjectView.TreeViewUtils.consoleNotifyType.error, messageText, true);
                                }
                                return;
                            case 6003:
                                remoteCode.onConsoleFunc(Common.ObjectView.TreeViewUtils.consoleNotifyType.assert, messageText, true);
                                return;
                            case 6004:
                                remoteCode.onConsoleFunc(Common.ObjectView.TreeViewUtils.consoleNotifyType.info, messageText, true);
                                return;
                        }
                    }
                    var messageIdentifier = source + messageId;
                    var data = {
                        messageId: messageIdentifier,
                        message: messageIdentifier + ": " + messageText,
                        fileUrl: fileUrl,
                        lineNumber: lineNumber,
                        columnNumber: columnNumber
                    };
                    switch(level) {
                        case 0:
                            remoteCode.onConsoleFunc(Common.ObjectView.TreeViewUtils.consoleNotifyType.info, data);
                            break;
                        case 1:
                            remoteCode.onConsoleFunc(Common.ObjectView.TreeViewUtils.consoleNotifyType.warn, data);
                            break;
                        case 2:
                            remoteCode.onConsoleFunc(Common.ObjectView.TreeViewUtils.consoleNotifyType.error, data);
                            break;
                    }
                };
                RemoteCode.prototype.onConsoleFunc = function (functionId, data, postMessageImmediately) {
                    switch(functionId) {
                        case "cd":
                            if(remoteCode.notifyCallback) {
                                try  {
                                    var iframe;
                                    if(data.argsCount === 0) {
                                        iframe = mainBrowser.document.parentWindow;
                                    } else {
                                        iframe = dom.getCrossSiteWindow(remoteCode.currentWindowContext, data.obj);
                                    }
                                    remoteCode.currentWindowContext = iframe;
                                    var newWindowContext = iframe.location.href;
                                    var newWindowText = iframe.location.hostname + iframe.location.pathname;
                                    newWindowText = String.prototype.replace.call(newWindowText, /\/$/, "");
                                    remoteCode.notifyCallback({
                                        notifyType: "consoleItemCDContext",
                                        message: newWindowText,
                                        contextInfo: newWindowContext
                                    });
                                } catch (e) {
                                    remoteCode.notifyCallback({
                                        notifyType: Common.ObjectView.TreeViewUtils.consoleNotifyType.error,
                                        message: (e.message || e.description)
                                    });
                                }
                            }
                            break;
                        case "clear":
                            if(remoteCode.clearCallback) {
                                remoteCode.reset();
                                remoteCode.clearCallback();
                            }
                            break;
                        case "dir":
                            if(remoteCode.outputCallback) {
                                var returnObj = remoteCode.createOutputObject(-1, data);
                                if(returnObj.detailedType !== "undefined") {
                                    remoteCode.outputCallback(returnObj);
                                }
                            }
                            break;
                        case "dirxml":
                            if(remoteCode.outputCallback) {
                                var htmlTypeName = remoteCode.getHtmlViewableTypeName(data);
                                if(htmlTypeName !== null) {
                                    var returnObj = remoteCode.createOutputHtmlElement(-1, data, htmlTypeName);
                                } else {
                                    var returnObj = remoteCode.createOutputObject(-1, data);
                                }
                                if(returnObj.detailedType !== "undefined") {
                                    remoteCode.outputCallback(returnObj);
                                }
                            }
                            break;
                        default:
                            if(!remoteCode.notifyCallback) {
                                remoteCode.consoleNotificationQueue.push({
                                    functionId: functionId,
                                    data: data
                                });
                            } else {
                                remoteCode.notifyCallback({
                                    notifyType: functionId,
                                    message: data
                                }, null, postMessageImmediately);
                            }
                            break;
                    }
                };
                RemoteCode.prototype.onBreakModeFunc = function (id, data) {
                    if(id === "") {
                        remoteHelpers.processMessages({
                            data: data
                        });
                    } else {
                        var parts = id.split(":");
                        if(parts.length === 3) {
                            var funcName = parts[0];
                            var inputId = parseInt(parts[1], 10);
                            var uid = parts[2];
                            var returnValue;
                            if(funcName === "processInput") {
                                returnValue = remoteCode.createConsoleResult(inputId, data);
                            }
                            if(returnValue && returnValue.suppressPostObject) {
                                return;
                            }
                            if(returnValue !== undefined) {
                                remoteHelpers.postObject({
                                    uid: uid,
                                    args: [
                                        returnValue
                                    ]
                                });
                            }
                        }
                    }
                };
                RemoteCode.prototype.ensureConstructorsAreAvailable = function (forceCreate) {
                    if(!remoteCode.constructors || forceCreate) {
                        var mainWindow = Common.RemoteHelpers.getDefaultView(browser.document);
                        remoteCode.constructors = remoteCode.getAllConstructors(mainWindow);
                    }
                };
                RemoteCode.prototype.getAllConstructors = function (root) {
                    var constructors = [];
                    constructors.push(remoteCode.getWindowConstructors(root));
                    if(root.frames && root.frames.length > 0) {
                        for(var i = 0; i < root.frames.length; i++) {
                            if(Common.RemoteHelpers.isWindow(root.frames[i])) {
                                constructors = constructors.concat(remoteCode.getAllConstructors(dom.getCrossSiteWindow(root, root.frames[i])));
                            }
                        }
                    }
                    return constructors;
                };
                RemoteCode.prototype.getWindowConstructors = function (win) {
                    var windowConstructors = {
                    };
                    try  {
                        windowConstructors.array = (new win.Array()).constructor;
                        windowConstructors.date = (new win.Date()).constructor;
                        windowConstructors.regex = (new win.RegExp()).constructor;
                        windowConstructors.htmlElement = win.HTMLElement;
                        windowConstructors.htmlNode = win.Node;
                        windowConstructors.nodeList = win.NodeList;
                        windowConstructors.htmlCollection = win.HTMLCollection;
                    } catch (e) {
                    }
                    return windowConstructors;
                };
                RemoteCode.prototype.getHtmlViewableTypeName = function (obj) {
                    remoteCode.ensureConstructorsAreAvailable();
                    if(remoteCode.constructors && Common.RemoteHelpers.getDocumentMode() >= 9) {
                        for(var i = 0; i < remoteCode.constructors.length; i++) {
                            if(remoteCode.constructors[i].htmlElement && (obj instanceof remoteCode.constructors[i].htmlElement)) {
                                return "HtmlElement";
                            } else if(remoteCode.constructors[i].htmlNode && (obj instanceof remoteCode.constructors[i].htmlNode)) {
                                var nodeType;
                                try  {
                                    nodeType = obj.nodeType;
                                } catch (e) {
                                    return null;
                                }
                                if(nodeType === obj.DOCUMENT_NODE) {
                                    return "DocumentNode";
                                } else if(nodeType === obj.ATTRIBUTE_NODE) {
                                    return "AttributeNode";
                                } else {
                                    return "HtmlNode";
                                }
                            } else if(remoteCode.constructors[i].nodeList && (obj instanceof remoteCode.constructors[i].nodeList)) {
                                return "NodeList";
                            } else if(remoteCode.constructors[i].htmlCollection && (obj instanceof remoteCode.constructors[i].htmlCollection)) {
                                return "HtmlCollection";
                            }
                        }
                    }
                    return null;
                };
                RemoteCode.prototype.createConsoleResult = function (inputId, evaluatedReturnValue) {
                    var consoleObject;
                    if(evaluatedReturnValue.isError) {
                        if(remoteCode.notifyCallback) {
                            consoleObject = {
                                inputId: inputId,
                                notifyType: Common.ObjectView.TreeViewUtils.consoleNotifyType.error
                            };
                            if(evaluatedReturnValue.result) {
                                if(evaluatedReturnValue.result.message && evaluatedReturnValue.result.name) {
                                    consoleObject.message = {
                                        message: evaluatedReturnValue.result.message,
                                        localizeId: evaluatedReturnValue.result.name
                                    };
                                } else {
                                    consoleObject.message = evaluatedReturnValue.result.message || evaluatedReturnValue.result.description || evaluatedReturnValue.result.toString();
                                }
                                remoteCode.notifyCallback(consoleObject);
                            } else {
                                consoleObject["suppressPostObject"] = true;
                            }
                        }
                    } else {
                        mainBrowser.document.parentWindow.msWriteProfilerMark("ConsoleRemote:BeginCreateResultObject");
                        var htmlTypeName = remoteCode.getHtmlViewableTypeName(evaluatedReturnValue.result);
                        if(htmlTypeName !== null && htmlTypeName !== "DocumentNode") {
                            consoleObject = remoteCode.createOutputHtmlElement(inputId, evaluatedReturnValue.result, htmlTypeName);
                        } else {
                            consoleObject = remoteCode.createOutputObject(inputId, evaluatedReturnValue.result);
                            if(htmlTypeName === "DocumentNode") {
                                consoleObject.isHtmlViewableType = true;
                            }
                        }
                        mainBrowser.document.parentWindow.msWriteProfilerMark("ConsoleRemote:EndCreateResultObject");
                    }
                    if(evaluatedReturnValue && (evaluatedReturnValue.isError || evaluatedReturnValue.result === remoteCode.suppressPostCode)) {
                        consoleObject["suppressPostObject"] = true;
                    }
                    return consoleObject;
                };
                RemoteCode.prototype.createOutputHtmlElement = function (inputId, element, htmlTypeName) {
                    var name;
                    try  {
                        name = Object.prototype.toString.call(element);
                    } catch (e) {
                        name = null;
                    }
                    var value = htmlTreeHelpers.createMappedNode(element, true);
                    if(htmlTypeName === "NodeList" || htmlTypeName === "HtmlCollection") {
                        value.tag = htmlTypeName;
                        htmlTreeHelpers.mapping[value.uid].listType = htmlTypeName;
                        value.attributes = [
                            {
                                name: "length",
                                value: element.length
                            }
                        ];
                    }
                    return {
                        inputId: inputId,
                        consoleType: "consoleItemOutput",
                        detailedType: "htmlElement",
                        isExpandable: true,
                        isHtmlViewableType: true,
                        name: name,
                        value: value,
                        uid: 0
                    };
                };
                RemoteCode.prototype.createOutputObject = function (inputID, obj, propertyName, isInternal) {
                    var treeViewObjectExplorer;
                    if(Common.RemoteHelpers.getDocumentMode() >= 9) {
                        treeViewObjectExplorer = new Common.ObjectView.TreeViewRemoteObjectExplorer(this);
                    } else {
                        treeViewObjectExplorer = new Common.ObjectView.TreeViewDirectObjectExplorer();
                    }
                    var treeViewRemoteHelper = new Common.ObjectView.TreeViewRemoteHelpers(this, treeViewObjectExplorer);
                    remoteCode.ensureConstructorsAreAvailable();
                    return treeViewRemoteHelper.createOutputObject(inputID, obj, propertyName, isInternal);
                };
                RemoteCode.prototype.getTimeStamp = function () {
                    var timeStamp;
                    if(mainBrowser.document.parentWindow.performance.now) {
                        timeStamp = mainBrowser.document.parentWindow.performance.now();
                    } else {
                        timeStamp = new Date();
                    }
                    return timeStamp;
                };
                RemoteCode.prototype.createConsoleTimer = function (name) {
                    if(!name) {
                        name = remoteCode.defaultTimerName;
                    }
                    if(remoteCode.consoleTimers.hasOwnProperty(name) && remoteCode.consoleTimers[name]) {
                        remoteCode.onConsoleFunc(Common.ObjectView.TreeViewUtils.consoleNotifyType.warn, {
                            localizeId: "ConsoleTimerWarning",
                            args: [
                                String(name)
                            ]
                        });
                    } else {
                        remoteCode.consoleTimers[name] = this.getTimeStamp();
                    }
                };
                RemoteCode.prototype.endConsoleTimer = function (name) {
                    var time = this.getTimeStamp();
                    if(!name) {
                        name = remoteCode.defaultTimerName;
                    }
                    if(remoteCode.consoleTimers.hasOwnProperty(name) && remoteCode.consoleTimers[name]) {
                        time = time - remoteCode.consoleTimers[name];
                        delete remoteCode.consoleTimers[name];
                        remoteCode.onConsoleFunc(Common.ObjectView.TreeViewUtils.consoleNotifyType.log, {
                            localizeId: "ConsoleTimerDisplay",
                            args: [
                                String(name), 
                                time.toFixed(4)
                            ]
                        });
                    } else {
                        remoteCode.onConsoleFunc(Common.ObjectView.TreeViewUtils.consoleNotifyType.warn, {
                            localizeId: "NonExistentConsoleTimerWarning",
                            args: [
                                String(name)
                            ]
                        });
                    }
                };
                RemoteCode.prototype.count = function (name) {
                    if(name === undefined || name === null) {
                        remoteCode.consoleDefaultCounter = remoteCode.consoleDefaultCounter + 1;
                        remoteCode.onConsoleFunc("count", {
                            name: null,
                            message: remoteCode.consoleDefaultCounter.toString()
                        });
                    } else {
                        var newCount = 1;
                        if(remoteCode.consoleCounters.hasOwnProperty(name) && remoteCode.consoleCounters[name] !== null) {
                            newCount = remoteCode.consoleCounters[name] + 1;
                        }
                        remoteCode.consoleCounters[name] = newCount;
                        remoteCode.onConsoleFunc("count", {
                            name: String(name),
                            message: newCount.toString()
                        });
                    }
                };
                RemoteCode.prototype.countReset = function (name) {
                    if(name === undefined || name === null) {
                        remoteCode.consoleDefaultCounter = 0;
                        remoteCode.onConsoleFunc("count", {
                            name: null,
                            message: remoteCode.consoleDefaultCounter.toString()
                        });
                    } else {
                        remoteCode.consoleCounters[name] = 0;
                        remoteCode.onConsoleFunc("count", {
                            name: String(name),
                            message: remoteCode.consoleCounters[name].toString()
                        });
                    }
                };
                RemoteCode.prototype.endGroup = function () {
                    remoteCode.onConsoleFunc(Common.ObjectView.TreeViewUtils.consoleNotifyType.internalMessage, {
                        key: Common.ObjectView.TreeViewUtils.consoleInternalMessage.endGroup
                    });
                };
                RemoteCode.prototype.startGroup = function (groupName, isCollapsed) {
                    groupName = groupName ? String(groupName) : "";
                    var groupType = isCollapsed ? Common.ObjectView.TreeViewUtils.consoleInternalMessage.startGroupCollapsed : Common.ObjectView.TreeViewUtils.consoleInternalMessage.startGroup;
                    remoteCode.onConsoleFunc(Common.ObjectView.TreeViewUtils.consoleNotifyType.internalMessage, {
                        key: groupType,
                        name: groupName
                    });
                };
                RemoteCode.prototype.consoleSelectNotInitialized = function () {
                    remoteCode.onConsoleFunc(Common.ObjectView.TreeViewUtils.consoleNotifyType.error, {
                        localizeId: "ConsoleSelectNotInitializedError"
                    });
                };
                RemoteCode.prototype.reset = function () {
                    remoteHelpers.uid = 0;
                    remoteCode.resultMap = {
                    };
                    htmlTreeHelpers.reset();
                };
                RemoteCode.prototype.performBreakmodeIntellisense = function (id, expression, windowContext) {
                    if(typeof id !== "string" || typeof expression !== "string") {
                        return;
                    }
                    var parts = id.split(":");
                    if(parts.length === 3) {
                        var funcName = parts[0];
                        var inputId = parseInt(parts[1], 10);
                        var uid = parts[2];
                        var results = remoteCode.getIntellisenseItemsForExpression(expression, windowContext);
                        remoteHelpers.postObject({
                            uid: uid,
                            args: [
                                results
                            ]
                        });
                    }
                };
                RemoteCode.prototype.getIntellisenseItemsForExpression = function (expression, windowContext) {
                    var intellisenseSupported = (Common.RemoteHelpers.getDocumentMode() >= 9);
                    if(intellisenseSupported) {
                        var intellisenseRemoteHelper = new Common.Intellisense.IntellisenseRemoteHelpers(remoteCode);
                        var result;
                        if(windowContext) {
                            result = intellisenseRemoteHelper.getIntellisenseItemsForExpressionUsingWindowContext(expression, windowContext);
                        } else {
                            result = intellisenseRemoteHelper.getIntellisenseItemsForExpression(expression);
                        }
                        return result;
                    } else {
                        return {
                            choices: []
                        };
                    }
                };
                return RemoteCode;
            })();
            Console.RemoteCode = RemoteCode;            
            var StyleUtilities = (function () {
                function StyleUtilities() {
                    this.styleMapping = {
                    };
                }
                StyleUtilities.prototype.getAppliedStyles = function (element) {
                    if(element.msGetRulesApplied) {
                        return element.msGetRulesApplied();
                    }
                    var ret;
                    if(remoteHelpers.isDiagnosticsOM()) {
                        ret = remoteHelpers.getAppliedStyles(element);
                        return remoteHelpers.getAppliedStyles(element);
                    } else {
                        ret = styleHelper.GetAppliedStyles(element);
                    }
                    return ret;
                };
                StyleUtilities.prototype.getPropertyEnabled = function (curStyle, property) {
                    if(curStyle.msGetPropertyEnabled) {
                        return curStyle.msGetPropertyEnabled(property);
                    }
                    if(remoteHelpers.isDiagnosticsOM()) {
                        return true;
                    }
                    return styleHelper.GetPropertyEnabled(curStyle, property);
                };
                StyleUtilities.prototype.setPropertyEnabled = function (curStyle, propertyName, enable) {
                    if(curStyle.msPutPropertyEnabled) {
                        curStyle.msPutPropertyEnabled(propertyName, enable);
                    } else {
                        if(remoteHelpers.isDiagnosticsOM()) {
                        } else {
                            styleHelper.SetPropertyEnabled(curStyle, propertyName, enable);
                        }
                    }
                };
                return StyleUtilities;
            })();
            Console.StyleUtilities = StyleUtilities;            
            var MessageHandlers = (function () {
                function MessageHandlers() { }
                MessageHandlers.prototype.clearConsoleData = function () {
                    remoteCode.reset();
                };
                MessageHandlers.prototype.registerConsoleCallbacks = function (outputCallback, notifyCallback, clearCallback) {
                    remoteCode.outputCallback = outputCallback;
                    remoteCode.notifyCallback = notifyCallback;
                    remoteCode.clearCallback = clearCallback;
                    for(var i = 0; i < remoteCode.consoleNotificationQueue.length; i++) {
                        var notification = remoteCode.consoleNotificationQueue[i];
                        remoteCode.onConsoleFunc(notification.functionId, notification.data);
                    }
                };
                MessageHandlers.prototype.processInput = function (inputId, input) {
                    if(!remoteCode.currentWindowContext) {
                        return;
                    }
                    try  {
                        mainBrowser.document.parentWindow.msWriteProfilerMark("ConsoleRemote:BeginConsoleInvoke");
                    } catch (ex) {
                        return;
                    }
                    var returnValue = remoteCode.callInvoker(remoteCode.currentWindowContext, input);
                    mainBrowser.document.parentWindow.msWriteProfilerMark("ConsoleRemote:EndConsoleInvoke");
                    return remoteCode.createConsoleResult(inputId, returnValue);
                };
                MessageHandlers.prototype.getObjectChildren = function (identifier) {
                    var delimiterIndex = identifier.indexOf(":");
                    if(delimiterIndex !== -1) {
                        var parts = [];
                        parts.push(identifier.substr(0, delimiterIndex));
                        parts.push(identifier.substr(delimiterIndex + 1));
                        var uid = parts[0].split("#");
                        var mappedResult = remoteCode.resultMap[uid[0]];
                        if(mappedResult) {
                            return remoteCode.createOutputObject(-1, mappedResult, parts[1], uid.length === 2);
                        }
                    }
                    return null;
                };
                MessageHandlers.prototype.getHtmlChildren = function (uid) {
                    var mappedNode = htmlTreeHelpers.mapping[uid];
                    if(!mappedNode || !htmlTreeHelpers.isElementAccessible(mappedNode.ele)) {
                        return;
                    }
                    var htmlTypeName = remoteCode.getHtmlViewableTypeName(mappedNode.ele);
                    var showEmptyTextNodes = (htmlTypeName === "NodeList");
                    return htmlTreeHelpers.getChildrenForMappedNode(uid, showEmptyTextNodes);
                };
                MessageHandlers.prototype.getHtmlAttributes = function (uid) {
                    var mappedNode = htmlTreeHelpers.mapping[uid];
                    if(!mappedNode || !htmlTreeHelpers.isElementAccessible(mappedNode.ele)) {
                        return;
                    }
                    var allAttributes = [];
                    var element = mappedNode.ele;
                    if(element.attributes) {
                        for(var i = 0; i < element.attributes.length; i++) {
                            allAttributes.push({
                                name: element.attributes[i].name,
                                value: element.attributes[i].value
                            });
                        }
                    }
                    return allAttributes;
                };
                MessageHandlers.prototype.getObjectItemAsHtml = function (identifier) {
                    var mappedItem = null;
                    var parts = identifier.split(":", 2);
                    if(parts.length === 2) {
                        var mappedParent = remoteCode.resultMap[parts[0]];
                        if(mappedParent) {
                            mappedItem = mappedParent[parts[1]];
                        }
                    } else if(parts.length === 1) {
                        mappedItem = remoteCode.resultMap[identifier];
                    }
                    if(mappedItem) {
                        return remoteCode.createOutputHtmlElement(-1, mappedItem, remoteCode.getHtmlViewableTypeName(mappedItem));
                    }
                    return null;
                };
                MessageHandlers.prototype.getHtmlItemAsObject = function (uid) {
                    var mappedNode = htmlTreeHelpers.mapping[uid];
                    if(!mappedNode || !htmlTreeHelpers.isElementAccessible(mappedNode.ele)) {
                        return null;
                    }
                    return remoteCode.createOutputObject(-1, mappedNode.ele);
                };
                MessageHandlers.prototype.getIntellisenseItemsForExpression = function (expression) {
                    return remoteCode.getIntellisenseItemsForExpression(expression);
                };
                return MessageHandlers;
            })();
            Console.MessageHandlers = MessageHandlers;            
            var styleUtilities = new StyleUtilities();
        })(Tools.Console || (Tools.Console = {}));
        var Console = Tools.Console;
    })(F12.Tools || (F12.Tools = {}));
    var Tools = F12.Tools;
})(F12 || (F12 = {}));
//@ sourceMappingURL=remote.js.map

// SIG // Begin signature block
// SIG // MIIamwYJKoZIhvcNAQcCoIIajDCCGogCAQExCzAJBgUr
// SIG // DgMCGgUAMGcGCisGAQQBgjcCAQSgWTBXMDIGCisGAQQB
// SIG // gjcCAR4wJAIBAQQQEODJBs441BGiowAQS9NQkAIBAAIB
// SIG // AAIBAAIBAAIBADAhMAkGBSsOAwIaBQAEFLj0+B2ayO9U
// SIG // Q55yu12q1n/P9RGhoIIVgjCCBMMwggOroAMCAQICEzMA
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
// SIG // L54/LlUWa8kTo/0xggSFMIIEgQIBATCBkDB5MQswCQYD
// SIG // VQQGEwJVUzETMBEGA1UECBMKV2FzaGluZ3RvbjEQMA4G
// SIG // A1UEBxMHUmVkbW9uZDEeMBwGA1UEChMVTWljcm9zb2Z0
// SIG // IENvcnBvcmF0aW9uMSMwIQYDVQQDExpNaWNyb3NvZnQg
// SIG // Q29kZSBTaWduaW5nIFBDQQITMwAAALARrwqL0Duf3QAB
// SIG // AAAAsDAJBgUrDgMCGgUAoIGeMBkGCSqGSIb3DQEJAzEM
// SIG // BgorBgEEAYI3AgEEMBwGCisGAQQBgjcCAQsxDjAMBgor
// SIG // BgEEAYI3AgEVMCMGCSqGSIb3DQEJBDEWBBQOEZ8A6D1p
// SIG // HhnUChGOcPj6TzPIajA+BgorBgEEAYI3AgEMMTAwLqAU
// SIG // gBIAcgBlAG0AbwB0AGUALgBqAHOhFoAUaHR0cDovL21p
// SIG // Y3Jvc29mdC5jb20wDQYJKoZIhvcNAQEBBQAEggEAwjMw
// SIG // qTNnnJyi6usbxUpIIVaGQnfxq2mmc9o1wTzrXz016IYD
// SIG // bQLuLefRrcTAc6Mdf4gFYuohiOw7tp8XibFLwjiQ5YuT
// SIG // LJn/i69OprzZWafIGYUZL/mLS6M75Y5AMeO+p4AHW9GY
// SIG // Yv1pdtj5xuoXh0FYlep9M7g97A3XqrHk+S6RPVMA+iCT
// SIG // t5qSFdCCjy6MpeZAff6W94GnxKwjNC25nzCMkKlw/DxP
// SIG // Pofvd8D10CNtbOHLqiT4BQgmYWBRlvdcHAHzwbrJwEdt
// SIG // ZrU556cPFUYAYwgrgV6/b77312M8cjMPdlxSR3ZDdcLV
// SIG // WTIw6o/c4dMsDUpw5OQKTAnyNx3sh6GCAigwggIkBgkq
// SIG // hkiG9w0BCQYxggIVMIICEQIBATCBjjB3MQswCQYDVQQG
// SIG // EwJVUzETMBEGA1UECBMKV2FzaGluZ3RvbjEQMA4GA1UE
// SIG // BxMHUmVkbW9uZDEeMBwGA1UEChMVTWljcm9zb2Z0IENv
// SIG // cnBvcmF0aW9uMSEwHwYDVQQDExhNaWNyb3NvZnQgVGlt
// SIG // ZS1TdGFtcCBQQ0ECEzMAAAA0JDFAyaDBeY0AAAAAADQw
// SIG // CQYFKw4DAhoFAKBdMBgGCSqGSIb3DQEJAzELBgkqhkiG
// SIG // 9w0BBwEwHAYJKoZIhvcNAQkFMQ8XDTEzMTAwNTA4NTEx
// SIG // MVowIwYJKoZIhvcNAQkEMRYEFFh1a5mNX702fOQ0p8YC
// SIG // g5QzOF8oMA0GCSqGSIb3DQEBBQUABIIBAEE9pXO2eJ+7
// SIG // HSeskeKThCOJMmUMw4CKBeyM42mjW4tLjH1/mhv0qxJ6
// SIG // y2ZPyBFMoV2WKFiB9EuesbqBKuekqp5J3VcOdmDpWoyL
// SIG // xBH4xbrIVmY+tmWeuEjths9MjpU8XyMvFdUPb/XU2T/w
// SIG // vfck64LR7BHvkB8i1MGdkxVPLsezqd/Ty27D90737KXd
// SIG // xkiwpW2zQHxRegKGrJpE0r/5vArHUGpOwhpBH0fEQ4t6
// SIG // ciWD30XeUb6ob9QaaAr4CZ5iXCI7oJgn/7FS07X4QFSE
// SIG // L/eFmNE+sY4IqTjkF4XAveMqk/WRjCEZiyqZvwiZSk6J
// SIG // 2spBsewnkQIkTpJn1iv4588=
// SIG // End signature block
