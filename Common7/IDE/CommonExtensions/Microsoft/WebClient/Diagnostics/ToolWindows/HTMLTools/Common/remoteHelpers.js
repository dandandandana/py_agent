var errorHandler;
var Common;
(function (Common) {
    var RemoteHelpers = (function () {
        function RemoteHelpers(_messageHandlers) {
            this._messageHandlers = _messageHandlers;
            this.pendingMessages = [];
            this.pendingMessagesMap = {
            };
            this.pendingTimeout = false;
            this.port = null;
            this.portId = 0;
            this.portReady = false;
            this.onDetachCallback = null;
            this.initializeDocumentMaxTries = 15;
            this.initializeDocumentTries = 0;
            this.childrenElementLimit = 200;
            this.uid = 0;
            this.isEvalModified = false;
            this.isExecScriptModified = false;
        }
        RemoteHelpers.failedEventAddCount = 0;
        RemoteHelpers.failedEvents = {
        };
        RemoteHelpers.eventsWhereWeWantToProcessOnCapture = {
        };
        RemoteHelpers.computedPropertiesInIE8 = [
            'accelerator', 
            'animation', 
            'animationDelay', 
            'animationDirection', 
            'animationDuration', 
            'animationFillMode', 
            'animationIterationCount', 
            'animationName', 
            'animationPlayState', 
            'animationTimingFunction', 
            'backfaceVisibility', 
            'background', 
            'backgroundAttachment', 
            'backgroundClip', 
            'backgroundColor', 
            'backgroundImage', 
            'backgroundOrigin', 
            'backgroundPosition', 
            'backgroundPositionX', 
            'backgroundPositionY', 
            'backgroundRepeat', 
            'backgroundSize', 
            'baselineShift', 
            'behavior', 
            'blockDirection', 
            'border', 
            'borderBottom', 
            'borderBottomColor', 
            'borderBottomLeftRadius', 
            'borderBottomRightRadius', 
            'borderBottomStyle', 
            'borderBottomWidth', 
            'borderCollapse', 
            'borderColor', 
            'borderLeft', 
            'borderLeftColor', 
            'borderLeftStyle', 
            'borderLeftWidth', 
            'borderRadius', 
            'borderRight', 
            'borderRightColor', 
            'borderRightStyle', 
            'borderRightWidth', 
            'borderSpacing', 
            'borderStyle', 
            'borderTop', 
            'borderTopColor', 
            'borderTopLeftRadius', 
            'borderTopRightRadius', 
            'borderTopStyle', 
            'borderTopWidth', 
            'borderWidth', 
            'bottom', 
            'boxShadow', 
            'boxSizing', 
            'breakAfter', 
            'breakBefore', 
            'breakInside', 
            'captionSide', 
            'clear', 
            'clip', 
            'clipBottom', 
            'clipLeft', 
            'clipPath', 
            'clipRight', 
            'clipTop', 
            'color', 
            'columnCount', 
            'columnFill', 
            'columnGap', 
            'columnRule', 
            'columnRuleColor', 
            'columnRuleStyle', 
            'columnRuleWidth', 
            'columnSpan', 
            'columnWidth', 
            'constructor', 
            'content', 
            'counterIncrement', 
            'counterReset', 
            'cssFloat', 
            'cssText', 
            'cursor', 
            'direction', 
            'display', 
            'dominantBaseline', 
            'emptyCells', 
            'fill', 
            'fillOpacity', 
            'fillRule', 
            'filter', 
            'font', 
            'fontFamily', 
            'fontSize', 
            'fontSizeAdjust', 
            'fontStretch', 
            'fontStyle', 
            'fontVariant', 
            'fontWeight', 
            'fontWeight', 
            'glyphOrientationHorizontal', 
            'glyphOrientationVertical', 
            'hasLayout', 
            'height', 
            'imeMode', 
            'kerning', 
            'layoutFlow', 
            'layoutGrid', 
            'layoutGridChar', 
            'layoutGridLine', 
            'layoutGridMode', 
            'layoutGridType', 
            'left', 
            'length', 
            'letterSpacing', 
            'lineBreak', 
            'lineHeight', 
            'listStyle', 
            'listStyleImage', 
            'listStylePosition', 
            'listStyleType', 
            'margin', 
            'marginBottom', 
            'marginLeft', 
            'marginRight', 
            'marginTop', 
            'marker', 
            'markerEnd', 
            'markerMid', 
            'markerStart', 
            'mask', 
            'maxHeight', 
            'maxWidth', 
            'minHeight', 
            'minWidth', 
            'msBlockProgression', 
            'msGridColumn', 
            'msGridColumnAlign', 
            'msGridColumns', 
            'msGridColumnSpan', 
            'msGridRow', 
            'msGridRowAlign', 
            'msGridRows', 
            'msGridRowSpan', 
            'msInterpolationMode', 
            'msProgressAppearance', 
            'opacity', 
            'orphans', 
            'outline', 
            'outlineColor', 
            'outlineStyle', 
            'outlineWidth', 
            'overflow', 
            'overflowX', 
            'overflowY', 
            'padding', 
            'paddingBottom', 
            'paddingLeft', 
            'paddingRight', 
            'paddingTop', 
            'pageBreakAfter', 
            'pageBreakBefore', 
            'pageBreakInside', 
            'parentRule', 
            'perspective', 
            'perspectiveOrigin', 
            'pointerEvents', 
            'position', 
            'quotes', 
            'right', 
            'rubyAlign', 
            'rubyOverhang', 
            'rubyPosition', 
            'scrollbar3dLightColor', 
            'scrollbarArrowColor', 
            'scrollbarBaseColor', 
            'scrollbarDarkShadowColor', 
            'scrollbarFaceColor', 
            'scrollbarHighlightColor', 
            'scrollbarShadowColor', 
            'scrollbarTrackColor', 
            'stopColor', 
            'stopOpacity', 
            'stroke', 
            'strokeDasharray', 
            'strokeDashoffset', 
            'strokeLinecap', 
            'strokeLinejoin', 
            'strokeMiterlimit', 
            'strokeOpacity', 
            'strokeWidth', 
            'styleFloat', 
            'tableLayout', 
            'textAlign', 
            'textAlignLast', 
            'textAutospace', 
            'textDecoration', 
            'textIndent', 
            'textJustify', 
            'textKashidaSpace', 
            'textOverflow', 
            'textTransform', 
            'textUnderlinePosition', 
            'top', 
            'transform', 
            'transformOrigin', 
            'transformStyle', 
            'transition', 
            'transitionDelay', 
            'transitionDuration', 
            'transitionProperty', 
            'transitionTimingFunction', 
            'unicodeBidi', 
            'verticalAlign', 
            'visibility', 
            'whiteSpace', 
            'widows', 
            'width', 
            'wordBreak', 
            'wordSpacing', 
            'wordWrap', 
            'writingMode', 
            'zIndex', 
            'zoom'
        ];
        RemoteHelpers.prototype.useTimeout = function () {
            return (toolUI.getBreakFlags() === 0);
        };
        RemoteHelpers.encounteredException = function encounteredException(e) {
        };
        RemoteHelpers.addListener = function addListener(source, name, fn, useCapture) {
            if(RemoteHelpers.getDocumentMode() >= 9) {
                if(useCapture) {
                    source.addEventListener(name, fn, useCapture);
                } else {
                    source.addEventListener(name, fn);
                }
            } else if(typeof source.addEventListener === 'function') {
                source.addEventListener(name, fn);
            } else {
                source.attachEvent("on" + name, fn);
            }
        };
        RemoteHelpers.addSafeListener = function addSafeListener(context, source, name, fn, useCapture) {
            var safeFunction = remoteHelpers.createSafeFunction(context, fn);
            Common.RemoteHelpers.addListener(source, name, safeFunction, useCapture);
            return safeFunction;
        };
        RemoteHelpers.removeListener = function removeListener(source, name, fn, useCapture) {
            if(RemoteHelpers.getDocumentMode() >= 9) {
                if(useCapture) {
                    source.removeEventListener(name, fn, useCapture);
                } else {
                    source.removeEventListener(name, fn);
                }
            } else if(typeof source.removeEventListener === 'function') {
                source.removeEventListener(name, fn);
            } else {
                source.detachEvent("on" + name, fn);
            }
        };
        RemoteHelpers.getDefaultView = function getDefaultView(doc) {
            if(RemoteHelpers.getDocumentMode() >= 9) {
                return doc.defaultView;
            } else {
                return doc.parentWindow;
            }
        };
        RemoteHelpers.isElement = function isElement(view, obj) {
            if(view && obj) {
                return (typeof view.Element === "object" ? obj instanceof view.Element : typeof obj === "object" && obj.nodeType === 1 && typeof obj.nodeName === "string");
            }
            return false;
        };
        RemoteHelpers.getEventTarget = function getEventTarget(e) {
            if(RemoteHelpers.getDocumentMode() >= 9) {
                return e.target;
            } else {
                return e.srcElement;
            }
        };
        RemoteHelpers.getComputedStyle = function getComputedStyle(win, element) {
            var _this = this;
            if(RemoteHelpers.getDocumentMode() >= 9) {
                var computedStyles = win.getComputedStyle(element);
                var result = {
                };
                var propertyName, propertyValue;
                for(var i = 0; i < computedStyles.length; i++) {
                    propertyName = computedStyles[i];
                    propertyValue = computedStyles.getPropertyValue(propertyName);
                    result[propertyName] = propertyValue;
                }
                return result;
            } else {
                var curStyle = element.currentStyle;
                var computedStyle = {
                };
                for(var i = 0; i < RemoteHelpers.computedPropertiesInIE8.length; i++) {
                    var value = curStyle.getAttribute(RemoteHelpers.computedPropertiesInIE8[i]);
                    if(!value) {
                        continue;
                    }
                    computedStyle[RemoteHelpers.javascriptToCssName(RemoteHelpers.computedPropertiesInIE8[i])] = value;
                }
                computedStyle["getPropertyValue"] = function (name) {
                    return _this[name];
                };
                return computedStyle;
            }
        };
        RemoteHelpers.getPageOffset = function getPageOffset(doc) {
            var view = RemoteHelpers.getDefaultView(doc);
            if(RemoteHelpers.getDocumentMode() >= 9) {
                return {
                    x: view.pageXOffset,
                    y: view.pageYOffset
                };
            } else {
                return {
                    x: view.document.body.scrollLeft,
                    y: view.document.body.scrollTop
                };
            }
        };
        RemoteHelpers.getRuleForStyleObject = function getRuleForStyleObject(style, element) {
            return RemoteHelpers.searchStyleSheetForStyleObject(element.ownerDocument.styleSheets, style);
        };
        RemoteHelpers.getDocumentMode = function getDocumentMode() {
            var documentMode = browser.documentMode;
            if(browser.documentMode === 0) {
                try  {
                    documentMode = browser.defaultDocumentMode;
                } catch (ex) {
                    documentMode = 80000;
                }
            }
            return documentMode / 10000.0;
        };
        RemoteHelpers.searchStyleSheetForStyleObject = function searchStyleSheetForStyleObject(sheets, style) {
            for(var i = 0; i < sheets.length; i++) {
                var sheet = sheets[i];
                try  {
                    var rules = sheet.rules;
                    var rule;
                    if(rules) {
                        for(var j = 0; j < rules.length; j++) {
                            rule = rules[j];
                            if(rule.style === style) {
                                return rule;
                            }
                        }
                    }
                    if(sheet.imports && sheet.imports.length) {
                        rule = RemoteHelpers.searchStyleSheetForStyleObject(sheet.imports, style);
                        if(rule) {
                            return rule;
                        }
                    }
                } catch (ex) {
                    Common.RemoteHelpers.encounteredException(ex);
                }
            }
        };
        RemoteHelpers.getIsLeftMouseButton = function getIsLeftMouseButton(button) {
            if(RemoteHelpers.getDocumentMode() >= 9) {
                return button === 0;
            } else {
                return button === 1;
            }
        };
        RemoteHelpers.eventHandled = function eventHandled(event) {
            if(RemoteHelpers.getDocumentMode() >= 9) {
                event.stopPropagation();
                event.preventDefault();
                return false;
            } else {
                event.cancelBubble = true;
                return false;
            }
        };
        RemoteHelpers.javascriptToCssName = function javascriptToCssName(javascriptName) {
            if(javascriptName === "styleFloat") {
                return "float";
            }
            var cssName = javascriptName.replace(/[A-Z]/g, function (match) {
                return "-" + match.substring(0).toLowerCase();
            });
            if(cssName.indexOf("ms-") === 0) {
                cssName = "-ms-" + cssName.substr(3);
            }
            return cssName;
        };
        RemoteHelpers.getTextContent = function getTextContent(ele) {
            if(RemoteHelpers.getDocumentMode() >= 9) {
                return ele.textContent;
            } else if((ele).innerText) {
                return (ele).innerText;
            } else if(typeof (ele).data === 'string') {
                return (ele).data;
            }
        };
        RemoteHelpers.getDocumentTypeNodeText = function getDocumentTypeNodeText(documentType) {
            var result = "";
            if(documentType.nodeType !== documentType.DOCUMENT_TYPE_NODE) {
                return result;
            }
            result = "<!DOCTYPE " + documentType.nodeName;
            if(documentType.publicId) {
                result += " PUBLIC \"" + documentType.publicId + "\"";
                if(documentType.systemId) {
                    result += " \"" + documentType.systemId + "\"";
                }
            } else if(documentType.systemId) {
                result += " SYSTEM \"" + documentType.systemId + "\"";
            }
            if(documentType.internalSubset) {
                result += " [" + documentType.internalSubset + "]";
            }
            result += ">";
            return result;
        };
        RemoteHelpers.htmlEscapeRemote = function htmlEscapeRemote(htmlString) {
            if((typeof htmlString) !== "string") {
                if(htmlString === null || htmlString === undefined) {
                    return "";
                }
                htmlString = "" + htmlString;
            }
            htmlString = String.prototype.replace.call(htmlString, /&/g, "&amp;");
            htmlString = String.prototype.replace.call(htmlString, />/g, "&gt;");
            htmlString = String.prototype.replace.call(htmlString, /</g, "&lt;");
            htmlString = String.prototype.replace.call(htmlString, /"/g, "&quot;");
            htmlString = String.prototype.replace.call(htmlString, /'/g, "&#39;");
            return htmlString;
        };
        RemoteHelpers.isCrossSiteWindow = function isCrossSiteWindow(currentWindowContext, obj) {
            if(RemoteHelpers.isWindow(obj)) {
                try  {
                    var x = (currentWindowContext).Object.getOwnPropertyNames(obj);
                } catch (e) {
                    return true;
                }
            }
            return false;
        };
        RemoteHelpers.isWindow = function isWindow(obj) {
            return Object.prototype.toString.call(obj) === "[object Window]";
        };
        RemoteHelpers.prototype.isDiagnosticsOM = function () {
            return (typeof browser !== "undefined");
        };
        RemoteHelpers.prototype.isDiagnosticsOMVersionSupported = function () {
            return (typeof diagnostics !== "undefined" && typeof browser !== "undefined" && typeof emulation !== "undefined" && typeof emulation.geoLocation !== "undefined");
        };
        RemoteHelpers.prototype.initialize = function (portName, handshakeCallback, windowShouldHave, onDetachCallback) {
            errorHandler = new ErrorHandlers();
            errorHandler.initializeListeners();
            htmlTreeHelpers = new HtmlTreeHelpers();
            remoteHelpers._windowShouldHave = windowShouldHave;
            if(typeof browser !== 'undefined') {
                Common.RemoteHelpers.addListener(browser, "documentComplete", remoteHelpers.onDocumentComplete);
            }
            remoteHelpers.onDetachCallback = onDetachCallback;
            Common.RemoteHelpers.addListener(toolUI, "detach", remoteHelpers.onDetach);
            Common.RemoteHelpers.addListener(toolUI, "breakpointhit", remoteHelpers.onBreak);
            remoteHelpers.portId++;
            remoteHelpers.port = new Common.Port(toolUI.createPort(portName + remoteHelpers.portId));
            if(remoteHelpers.port) {
                remoteHelpers.port.addEventListener("message", remoteHelpers.processMessages);
                toolUI.connect(remoteHelpers.port);
                handshakeCallback();
            }
            remoteHelpers._handshakeCallback = handshakeCallback;
        };
        RemoteHelpers.prototype.initializeScriptEngines = function (win) {
            if(win) {
                if(win.document && win.document.scripts && win.document.scripts.length === 0) {
                    if(win.eval) {
                        win.eval("void(0);");
                    } else if(win.execScript) {
                        win.execScript("void(0);", "JavaScript");
                    }
                }
                if(win.frames) {
                    for(var i = 0; i < win.frames.length; i++) {
                        var frame = win.frames[i];
                        if(frame && RemoteHelpers.isWindow(frame)) {
                            var iframe = dom.getCrossSiteWindow(win, frame);
                            remoteHelpers.initializeScriptEngines(iframe);
                        }
                    }
                }
            }
        };
        RemoteHelpers.prototype.onDocumentComplete = function (dispatchWindow) {
            if(remoteHelpers._windowShouldHave) {
                var doc = null;
                if(dispatchWindow) {
                    if(dispatchWindow.browserOrWindow) {
                        dispatchWindow = dispatchWindow.browserOrWindow;
                    }
                    if(dispatchWindow.document) {
                        doc = dispatchWindow.document;
                    } else {
                        try  {
                            if(dispatchWindow.Document) {
                                doc = dispatchWindow.Document;
                            }
                        } catch (e) {
                        }
                    }
                    if(!doc || doc.parentWindow[remoteHelpers._windowShouldHave]) {
                        return;
                    }
                    try  {
                        browser.executeScript("void(0);", doc.parentWindow);
                    } catch (ex) {
                    }
                }
            }
        };
        RemoteHelpers.prototype.onDetach = function () {
            remoteHelpers.uid = 0;
            remoteHelpers.pendingMessages = [];
            remoteHelpers.pendingMessagesMap = {
            };
            remoteHelpers.pendingTimeout = false;
            remoteHelpers.isEvalModified = false;
            remoteHelpers.isExecScriptModified = false;
            htmlTreeHelpers.reset();
            if(remoteHelpers.onDetachCallback) {
                remoteHelpers.onDetachCallback();
            }
        };
        RemoteHelpers.prototype.onBreak = function () {
            remoteHelpers.postAllMessages();
        };
        RemoteHelpers.prototype.getUid = function () {
            return "uid" + (remoteHelpers.uid++).toString(36);
        };
        RemoteHelpers.prototype.processMessages = function (msg) {
            if(msg.data === "InitializeDocument") {
                remoteHelpers._handshakeCallback();
                return;
            }
            var createVSPostFunction = function remoteHelpers$processMessages$createVSPostFunction(uid) {
                return function remoteHelpers$processMessages$createVSPostFunction$createdFunction(arg, hash, postMessageImmediately) {
                    var isFromCallback = postMessageImmediately ? false : true;
                    remoteHelpers.postObject({
                        uid: uid,
                        args: [
                            arg
                        ]
                    }, hash, isFromCallback);
                };
            };
            var messages = JSON.parse(msg.data);
            for(var i = 0; i < messages.length; i++) {
                var obj = messages[i];
                if(remoteHelpers._messageHandlers[obj.command]) {
                    var args = obj.args;
                    for(var j = 0; j < args.length; j++) {
                        if(args[j] && args[j].type === "callback") {
                            args[j] = createVSPostFunction(args[j].uid);
                        }
                    }
                    var returnValue = remoteHelpers._messageHandlers[obj.command].apply(remoteHelpers, args);
                    if(returnValue && returnValue.suppressPostObject) {
                        continue;
                    }
                    remoteHelpers.postObject({
                        uid: obj.uid,
                        args: (returnValue !== undefined ? [
                            returnValue
                        ] : undefined)
                    });
                }
            }
        };
        RemoteHelpers.prototype.postObject = function (obj, hash, isFromCallBack) {
            if(hash) {
                remoteHelpers.pendingMessagesMap[hash] = obj;
            } else {
                remoteHelpers.pendingMessages.push(obj);
            }
            if(remoteHelpers.useTimeout() && isFromCallBack) {
                if(!remoteHelpers.pendingTimeout) {
                    diagnostics.setTimeout(remoteHelpers.postAllMessages, 50);
                    remoteHelpers.pendingTimeout = true;
                }
            } else {
                remoteHelpers.postAllMessages();
            }
        };
        RemoteHelpers.prototype.postAllMessages = function () {
            for(var key in remoteHelpers.pendingMessagesMap) {
                remoteHelpers.pendingMessages.push(remoteHelpers.pendingMessagesMap[key]);
            }
            if(remoteHelpers.pendingMessages.length > 0) {
                var messageString = "";
                try  {
                    messageString = JSON.stringify(remoteHelpers.pendingMessages);
                } catch (e) {
                    errorHandler.onErrorHandler(e.toString(), "remoteHelpers.js", undefined);
                }
                remoteHelpers.pendingMessages = [];
                remoteHelpers.pendingMessagesMap = {
                };
                remoteHelpers.pendingTimeout = false;
                if(messageString.length > 0) {
                    try  {
                        remoteHelpers.port.postMessage(messageString);
                    } catch (e) {
                    }
                }
            }
        };
        RemoteHelpers.prototype.createSafeFunction = function (win, func) {
            if(RemoteHelpers.getDocumentMode() < 9) {
                return browser.createSafeFunction(win, func);
            }
            if(!win.__BROWSERTOOLS_CONSOLE_SAFEFUNC) {
                var browserToolsWrapper = function (fn) {
                    var returnFn = function () {
                        return fn(arguments);
                    };
                    return returnFn;
                };
                var scriptForWrapper = "window.__BROWSERTOOLS_CONSOLE_SAFEFUNC = " + browserToolsWrapper.toString();
                scriptForWrapper = JSON.stringify(scriptForWrapper).slice(1, -1);
                browser.executeScript(scriptForWrapper, win);
            }
            return win.__BROWSERTOOLS_CONSOLE_SAFEFUNC(browser.createSafeFunction(win, function (a) {
                return func.apply(win, a);
            }));
        };
        RemoteHelpers.prototype.getAppliedStyles = function (element) {
            var ret = [];
            styles.calculateTracedStyles();
            var tracedStyles = styles.getTracedStyles(element);
            var inheritanceChain = tracedStyles.getInheritanceChain();
            for(var i = 0; i < inheritanceChain.length; i++) {
                var traceElement = inheritanceChain[i];
                var rule = {
                    element: traceElement,
                    inlineStyles: traceElement.style,
                    appliedRules: []
                };
                var appliedStyles = styles.getTracedStyles(traceElement).getAppliedStyles();
                for(var j = 0; j < appliedStyles.length; j++) {
                    var style = appliedStyles[j];
                    var appliedRule;
                    if(style.parentRule) {
                        appliedRule = {
                            parentRule: style.parentRule.parentRule,
                            selectorText: (style.parentRule).selectorText,
                            parentStyleSheet: style.parentRule.parentStyleSheet,
                            style: style
                        };
                    } else {
                        appliedRule = {
                            parentRule: undefined,
                            selectorText: undefined,
                            parentStyleSheet: undefined,
                            style: style
                        };
                    }
                    rule.appliedRules.push(appliedRule);
                }
                ret.push(rule);
            }
            return ret;
        };
        return RemoteHelpers;
    })();
    Common.RemoteHelpers = RemoteHelpers;    
    var HtmlTreeHelpers = (function () {
        function HtmlTreeHelpers() {
            this.maxInlineLength = 70;
            this.mapping = {
            };
        }
        HtmlTreeHelpers.DOCUMENT_NODE = 9;
        HtmlTreeHelpers.DOCUMENT_FRAGMENT_NODE = 11;
        HtmlTreeHelpers.prototype.reset = function () {
            for(var uid in htmlTreeHelpers.mapping) {
                htmlTreeHelpers.deleteMappedNode(uid);
            }
            htmlTreeHelpers.mapping = {
            };
        };
        HtmlTreeHelpers.getAssignedUid = function getAssignedUid(element) {
            if(!element) {
                return undefined;
            }
            var uidString = element['uniqueID'];
            if(uidString) {
                return uidString;
            }
            uidString = element['bpt-uid'];
            if(uidString) {
                return uidString;
            }
            if(RemoteHelpers.getDocumentMode() < 9) {
                for(var uid in htmlTreeHelpers.mapping) {
                    var m = htmlTreeHelpers.mapping[uid];
                    if(m.ele === element) {
                        return uid;
                    }
                }
            }
            uidString = remoteHelpers.getUid();
            if(RemoteHelpers.getDocumentMode() >= 9) {
                Object.defineProperty(element, "bpt-uid", {
                    value: uidString,
                    enumerable: false
                });
            }
            return uidString;
        };
        HtmlTreeHelpers.prototype.isEmptyTextElement = function (element, textContent) {
            return !element.tagName && (typeof textContent === "string") && !/\S/.test(textContent);
        };
        HtmlTreeHelpers.prototype.createMappedNode = function (element, showEmptyTextElements, dontAddToMap) {
            var textContent = Common.RemoteHelpers.getTextContent(element);
            if(this.isEmptyTextElement(element, textContent) && !showEmptyTextElements) {
                return null;
            }
            var uidString = HtmlTreeHelpers.getAssignedUid(element);
            var entry = {
                uid: uidString
            };
            var isIframeElement;
            if(element.nodeType === HtmlTreeHelpers.DOCUMENT_NODE || element.nodeType === HtmlTreeHelpers.DOCUMENT_FRAGMENT_NODE) {
                entry.tag = "#document";
                entry.hasChildren = true;
                entry.text = null;
                entry.rootTag = element.nodeName;
            } else {
                if(element.tagName) {
                    var textContent = null;
                    var tagName = element.tagName.toLowerCase();
                    var hasChildren = (element.childNodes.length > 0);
                    if(element.nodeName === "STYLE") {
                        hasChildren = true;
                        var text = (element.styleSheet ? element.styleSheet.cssText : Common.RemoteHelpers.getTextContent(element));
                        if(!(text && text.trim())) {
                            hasChildren = false;
                        } else if(!String.prototype.match.call(text, /\n/g) && text.length < htmlTreeHelpers.maxInlineLength) {
                            hasChildren = false;
                            textContent = text;
                        }
                    } else if(element.nodeName === "SCRIPT" && RemoteHelpers.getDocumentMode() < 9) {
                        hasChildren = true;
                    } else if(element.tagName === "!" && element.nodeName === "#comment" && RemoteHelpers.getDocumentMode() < 9) {
                        tagName = element.nodeName;
                        textContent = Common.RemoteHelpers.getTextContent(element);
                    } else if(element.tagName === "COMMENT" && RemoteHelpers.getDocumentMode() < 9) {
                        textContent = Common.RemoteHelpers.getTextContent(element);
                    } else if(element.childNodes.length === 1) {
                        var child = element.childNodes[0];
                        var childTextContent = Common.RemoteHelpers.getTextContent(child);
                        if(!child.tagName && childTextContent) {
                            if(!(childTextContent && childTextContent.trim())) {
                                hasChildren = false;
                            } else if(!String.prototype.match.call(childTextContent, /\n/g) && childTextContent.length < htmlTreeHelpers.maxInlineLength) {
                                hasChildren = false;
                                textContent = childTextContent;
                            }
                        }
                    }
                    if(element.tagName === "IFRAME" || element.tagName === "FRAME") {
                        isIframeElement = true;
                        hasChildren = true;
                    }
                    var attributes = [];
                    if(element.attributes) {
                        for(var i = 0; i < element.attributes.length; i++) {
                            var attribute = element.attributes[i];
                            if(attribute) {
                                attributes.push({
                                    name: attribute.name,
                                    value: attribute.value
                                });
                            }
                        }
                    }
                    entry.tag = tagName;
                    entry.hasChildren = hasChildren;
                    entry.text = textContent;
                    entry.attributes = attributes;
                } else if(element.nodeType) {
                    var tagName = null;
                    var elementText = Common.RemoteHelpers.getTextContent(element);
                    if(element.nodeType === element.DOCUMENT_TYPE_NODE) {
                        tagName = "#doctype";
                        elementText = Common.RemoteHelpers.getDocumentTypeNodeText(element);
                    } else if(element.nodeType === element.COMMENT_NODE) {
                        tagName = "#comment";
                    } else if(element.nodeType === element.TEXT_NODE) {
                        var nonEmptyText = elementText.trim();
                        var localizeId;
                        if(nonEmptyText.length === 0) {
                            localizeId = elementText = "EmptyTextNode";
                        } else {
                            elementText = nonEmptyText;
                        }
                    }
                    entry.tag = tagName;
                    entry.localizeId = localizeId;
                    entry.hasChildren = false;
                    entry.text = elementText;
                    entry.parentUid = HtmlTreeHelpers.getAssignedUid(element.parentNode);
                } else {
                    entry.tag = null;
                    entry.text = null;
                    entry.hasChildren = (element.length && element.length > 0);
                    entry.parentUid = HtmlTreeHelpers.getAssignedUid(element.parentNode);
                }
            }
            if(!dontAddToMap) {
                htmlTreeHelpers.mapping[uidString] = {
                    ele: element,
                    isIframeElement: isIframeElement,
                    mapped: entry
                };
                if(htmlTreeHelpers.hasSpecialValueAttribute(element)) {
                    htmlTreeHelpers.mapping[uidString].hasValueAttribute = element.hasAttribute("value");
                }
            }
            return entry;
        };
        HtmlTreeHelpers.prototype.getChildrenForMappedNode = function (uid, showEmptyTextElements, showAll) {
            var mappedNode = htmlTreeHelpers.mapping[uid];
            if(!mappedNode || !htmlTreeHelpers.isElementAccessible(mappedNode.ele)) {
                return;
            }
            if(mappedNode.ele.nodeName === "STYLE") {
                return [
                    {
                        uid: "style" + uid,
                        parentUid: uid,
                        tag: null,
                        hasChildren: false,
                        text: (mappedNode.ele.styleSheet ? mappedNode.ele.styleSheet.cssText : Common.RemoteHelpers.getTextContent(mappedNode.ele))
                    }
                ];
            } else if(mappedNode.ele.nodeName === "SCRIPT") {
                return [
                    {
                        uid: "script" + uid,
                        parentUid: uid,
                        tag: null,
                        hasChildren: false,
                        text: mappedNode.ele.innerHTML
                    }
                ];
            }
            var element = (mappedNode.isIframeElement ? htmlTreeHelpers.getIframeRootForMappedNode(uid) : mappedNode.ele);
            var childNodes = (mappedNode.listType ? element : element.childNodes);
            var newlyMappedChildren = [];
            var uidToNewChildMap = {
            };
            for(var i = 0; i < childNodes.length && (showAll || newlyMappedChildren.length < remoteHelpers.childrenElementLimit); i++) {
                var mappedChild = htmlTreeHelpers.createMappedNode(childNodes[i], showEmptyTextElements);
                if(mappedChild) {
                    newlyMappedChildren.push(mappedChild);
                    uidToNewChildMap[mappedChild.uid] = mappedChild;
                }
            }
            mappedNode.isLimited = (childNodes.length > remoteHelpers.childrenElementLimit);
            if(mappedNode.childrenNodes) {
                for(var j = 0; j < mappedNode.childrenNodes.length; j++) {
                    var uid = mappedNode.childrenNodes[j].uid;
                    if(!uidToNewChildMap[uid]) {
                        htmlTreeHelpers.deleteMappedNode(uid);
                    }
                }
            }
            mappedNode.childrenNodes = newlyMappedChildren;
            mappedNode.isExpanded = true;
            return newlyMappedChildren;
        };
        HtmlTreeHelpers.prototype.deleteMappedNode = function (uid, onlyChildren) {
            var mappedNode = htmlTreeHelpers.mapping[uid];
            if(mappedNode) {
                if(mappedNode.childrenNodes) {
                    for(var i = 0; i < mappedNode.childrenNodes.length; i++) {
                        htmlTreeHelpers.deleteMappedNode(mappedNode.childrenNodes[i].uid, false);
                    }
                    mappedNode.childrenNodes = null;
                }
                if(!onlyChildren) {
                    try  {
                        if(mappedNode.onValueModified) {
                            Common.RemoteHelpers.removeListener(mappedNode.ele, "propertychange", mappedNode.onValueModified);
                        }
                    } catch (ex) {
                    }
                    delete htmlTreeHelpers.mapping[uid];
                } else {
                    mappedNode.isExpanded = false;
                }
            }
        };
        HtmlTreeHelpers.prototype.getIframeRootForMappedNode = function (uid) {
            var mappedNode = htmlTreeHelpers.mapping[uid];
            if(!mappedNode || !htmlTreeHelpers.isElementAccessible(mappedNode.ele)) {
                return null;
            }
            if(mappedNode.iframeRoot) {
                return mappedNode.iframeRoot;
            }
            if(mappedNode.ele.tagName === "IFRAME" || mappedNode.ele.tagName === "FRAME") {
                var element = mappedNode.ele;
                var currentWindow = element.parentNode.ownerDocument.parentWindow;
                var iframe = dom.getCrossSiteWindow(currentWindow, element.contentWindow);
                mappedNode.iframeRoot = iframe.document;
                return mappedNode.iframeRoot;
            }
            return null;
        };
        HtmlTreeHelpers.prototype.hasSpecialValueAttribute = function (element) {
            switch(element.nodeName) {
                case "INPUT":
                case "FORM":
                case "SELECT":
                case "OPTION":
                case "TEXTAREA":
                    return true;
            }
            return false;
        };
        HtmlTreeHelpers.prototype.isElementAccessible = function (element) {
            var elementType = null;
            var elementName = null;
            try  {
                elementName = element.nodeName;
                elementType = (typeof element);
            } catch (ex) {
                return false;
            }
            return (elementType === "object");
        };
        HtmlTreeHelpers.prototype.createStringForElement = function (element) {
            if((!element.tagName && element.parentNode && element.parentNode.tagName === "STYLE")) {
                return element.parentNode.styleSheet ? element.parentNode.styleSheet.cssText : element.parentNode.textContent;
            } else {
                var mappedNode = htmlTreeHelpers.createMappedNode(element, false, true);
                if(mappedNode) {
                    if(mappedNode.tag === "#comment") {
                        return mappedNode.text ? "<!-- " + mappedNode.text + " -->" : null;
                    } else if(mappedNode.tag === "#document" || mappedNode.tag === "#doctype" || mappedNode.tag === "#script") {
                        return mappedNode.text || null;
                    } else {
                        var stringifiedNode = "<" + mappedNode.tag;
                        if(mappedNode.attributes) {
                            for(var index = 0; index < mappedNode.attributes.length; index++) {
                                var attr = mappedNode.attributes[index];
                                stringifiedNode = stringifiedNode + " " + attr["name"] + "=\"" + attr["value"] + "\"";
                            }
                        }
                        stringifiedNode = stringifiedNode + ">";
                        if(mappedNode.text) {
                            stringifiedNode = stringifiedNode + mappedNode.text;
                        }
                        stringifiedNode = stringifiedNode + "</" + mappedNode.tag + ">";
                        return stringifiedNode;
                    }
                }
            }
            return null;
        };
        return HtmlTreeHelpers;
    })();
    Common.HtmlTreeHelpers = HtmlTreeHelpers;    
    var ErrorHandlers = (function () {
        function ErrorHandlers() { }
        ErrorHandlers.prototype.initializeListeners = function () {
            Common.RemoteHelpers.addListener(toolUI, "scripterror", errorHandler.onErrorHandler);
            Common.RemoteHelpers.addListener(toolUI, "detach", function remoteHelpers$toolUI$detachHandler() {
                Common.RemoteHelpers.removeListener(toolUI, "scripterror", errorHandler.onErrorHandler);
            });
            if(mainBrowser && mainBrowser.document && mainBrowser.document.parentWindow) {
                remoteHelpers.initializeScriptEngines(mainBrowser.document.parentWindow);
            }
        };
        ErrorHandlers.prototype.onErrorHandler = function (message, file, line) {
            if(remoteHelpers && remoteHelpers.port) {
                var maxStackSize = 10;
                var getArgumentString = function (argument) {
                    var type = (typeof argument);
                    if(argument === undefined) {
                        type = "undefined";
                    } else {
                        if(type === "object") {
                            if(argument) {
                                if(typeof argument.length === "number" && typeof argument.propertyIsEnumerable === "function" && !(argument.propertyIsEnumerable("length")) && typeof argument.splice === "function") {
                                    type = "array";
                                }
                                try  {
                                    if(argument.constructor === Array) {
                                        type = "array";
                                    } else if(argument.constructor === Date) {
                                        type = "date";
                                    } else if(argument.constructor === RegExp) {
                                        type = "regex";
                                    }
                                } catch (e) {
                                }
                            } else {
                                type = "null";
                            }
                            type = "object";
                        }
                    }
                    switch(type) {
                        case "boolean":
                            return argument;
                        case "date":
                            return "[date] " + argument;
                        case "function":
                            return "" + argument;
                        case "null":
                            return "null";
                        case "number":
                            return argument;
                        case "regex":
                            return "[regex] " + argument;
                        case "string":
                            return "\"" + argument + "\"";
                        case "undefined":
                            return "undefined";
                        case "htmlElement":
                        case "array":
                        case "object":
                            return JSON.stringify(argument);
                    }
                };
                var callstack = [];
                try  {
                    var currentFunction = arguments.callee;
                    var functionText, functionName, match, args, stringifiedArgs;
                    while(currentFunction && callstack.length < maxStackSize) {
                        functionName = "unknown";
                        stringifiedArgs = [];
                        try  {
                            functionText = currentFunction.toString() || "";
                            match = String.prototype.match.call(functionText, /function\s*([\w$]+)?\s*\(/i);
                            functionName = (match.length >= 2 ? match[1] || "anonymous" : "anonymous");
                            if(currentFunction["arguments"]) {
                                args = currentFunction["arguments"];
                                for(var i = 0; i < args.length; i++) {
                                    stringifiedArgs.push(getArgumentString(args[i]));
                                }
                            }
                        } catch (ex) {
                        }
                        callstack.push(functionName + " (" + stringifiedArgs.join(", ") + ")");
                        currentFunction = currentFunction["caller"];
                    }
                } catch (ex2) {
                }
                var info = [];
                try  {
                    info.push("Callstack:\r\n" + callstack.join("\r\n"));
                    info.push("BreakFlags: " + toolUI.getBreakFlags());
                    info.push("TicksSinceLastRefresh: " + toolUI.getTicksSinceLastRefresh());
                    info.push("IsEvalModified: " + remoteHelpers.isEvalModified);
                    info.push("IsExecScriptModified: " + remoteHelpers.isExecScriptModified);
                    info.push("Url: " + mainBrowser.document.parentWindow.location.href);
                } catch (ex3) {
                }
                var errorObject = [
                    {
                        uid: "scriptError",
                        args: [
                            {
                                message: message,
                                file: file,
                                line: line,
                                additionalInfo: info.join("\r\n\r\n")
                            }
                        ]
                    }
                ];
                var messageString = JSON.stringify(errorObject);
                try  {
                    remoteHelpers.port.postMessage(messageString);
                } catch (e) {
                    return;
                }
                return true;
            }
            return false;
        };
        return ErrorHandlers;
    })();
    Common.ErrorHandlers = ErrorHandlers;    
    var PropertyEvaluationIgnoreList = (function () {
        function PropertyEvaluationIgnoreList() { }
        PropertyEvaluationIgnoreList._objectWatchList = [
            "[object Window]"
        ];
        PropertyEvaluationIgnoreList._propertyIgnorelist = [
            [
                "indexedDB", 
                "msIndexedDB"
            ]
        ];
        PropertyEvaluationIgnoreList.propertyEvaluationFunction = function propertyEvaluationFunction(windowContext, parentObject) {
            var listIndex = PropertyEvaluationIgnoreList._objectWatchList.lastIndexOf(Object.prototype.toString.call(parentObject));
            var ignoreList = PropertyEvaluationIgnoreList._propertyIgnorelist[listIndex];
            if(windowContext.location.protocol.indexOf("file") < 0 || !ignoreList) {
                return function (obj, propertyName) {
                    return obj[propertyName];
                };
            } else {
                return function (obj, propertyName) {
                    if(ignoreList.lastIndexOf(propertyName) >= 0) {
                        return;
                    } else {
                        return obj[propertyName];
                    }
                };
            }
        };
        return PropertyEvaluationIgnoreList;
    })();
    Common.PropertyEvaluationIgnoreList = PropertyEvaluationIgnoreList;    
})(Common || (Common = {}));
//@ sourceMappingURL=remoteHelpers.js.map

// SIG // Begin signature block
// SIG // MIIaqQYJKoZIhvcNAQcCoIIamjCCGpYCAQExCzAJBgUr
// SIG // DgMCGgUAMGcGCisGAQQBgjcCAQSgWTBXMDIGCisGAQQB
// SIG // gjcCAR4wJAIBAQQQEODJBs441BGiowAQS9NQkAIBAAIB
// SIG // AAIBAAIBAAIBADAhMAkGBSsOAwIaBQAEFJIQ+HVmFU3E
// SIG // NTOuTNVCEKsKyBTEoIIVgjCCBMMwggOroAMCAQICEzMA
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
// SIG // L54/LlUWa8kTo/0xggSTMIIEjwIBATCBkDB5MQswCQYD
// SIG // VQQGEwJVUzETMBEGA1UECBMKV2FzaGluZ3RvbjEQMA4G
// SIG // A1UEBxMHUmVkbW9uZDEeMBwGA1UEChMVTWljcm9zb2Z0
// SIG // IENvcnBvcmF0aW9uMSMwIQYDVQQDExpNaWNyb3NvZnQg
// SIG // Q29kZSBTaWduaW5nIFBDQQITMwAAALARrwqL0Duf3QAB
// SIG // AAAAsDAJBgUrDgMCGgUAoIGsMBkGCSqGSIb3DQEJAzEM
// SIG // BgorBgEEAYI3AgEEMBwGCisGAQQBgjcCAQsxDjAMBgor
// SIG // BgEEAYI3AgEVMCMGCSqGSIb3DQEJBDEWBBSI575TYZUa
// SIG // /hfarl3XU5RteXlVUjBMBgorBgEEAYI3AgEMMT4wPKAi
// SIG // gCAAcgBlAG0AbwB0AGUASABlAGwAcABlAHIAcwAuAGoA
// SIG // c6EWgBRodHRwOi8vbWljcm9zb2Z0LmNvbTANBgkqhkiG
// SIG // 9w0BAQEFAASCAQCr4e0CAwk+21g05an1ko1rQpPZE7mK
// SIG // hW/EOxBFaduJ1LxN4VQHrTQ5xCXIPlYx8Esf+V0IlzSe
// SIG // 0UHMsy0F7T38eUbtUIxsV099DhVdx0Jf8icO9Sptds35
// SIG // qx0xSPtgjTsi/R+ZPRUT5EeOf+TJEnCqjLkx7Zd19JZy
// SIG // NQPd8rPXB6lkOoItpwOw5xCUBq1XlziJbW1nOnhaQLic
// SIG // 1ZKawf8iAbYjADJ5K5yX9Roh76J7vbq8NAQroK7Kx/Pk
// SIG // kSoXtzHftqXWaQ9RmL4tG1jenvuQ8ae+tvVjXyCl5pJJ
// SIG // rTrXTa+VtJHsq/zq8Qq6sbu+vqLPzjuy1SJZFphcQc25
// SIG // wsHBoYICKDCCAiQGCSqGSIb3DQEJBjGCAhUwggIRAgEB
// SIG // MIGOMHcxCzAJBgNVBAYTAlVTMRMwEQYDVQQIEwpXYXNo
// SIG // aW5ndG9uMRAwDgYDVQQHEwdSZWRtb25kMR4wHAYDVQQK
// SIG // ExVNaWNyb3NvZnQgQ29ycG9yYXRpb24xITAfBgNVBAMT
// SIG // GE1pY3Jvc29mdCBUaW1lLVN0YW1wIFBDQQITMwAAADQk
// SIG // MUDJoMF5jQAAAAAANDAJBgUrDgMCGgUAoF0wGAYJKoZI
// SIG // hvcNAQkDMQsGCSqGSIb3DQEHATAcBgkqhkiG9w0BCQUx
// SIG // DxcNMTMxMDA1MDg1MTM1WjAjBgkqhkiG9w0BCQQxFgQU
// SIG // CerojtGuBoiYDxwiFQvnSygkArUwDQYJKoZIhvcNAQEF
// SIG // BQAEggEAT/wWOne4uC7poJHbuBPnIx5O5CoxLZquFk+W
// SIG // Yr6rEoPZAGcEVaDFehrdbZBT9hddMnH45iE5pBGnJcCo
// SIG // Z3qG7NWo1r4OglohdOI9ogz8HISD8UJWasPSE/rR5UcA
// SIG // SCz1XoivWz3EYblzKz40+DU4GRsugvuSXLncRcvoptaq
// SIG // sUS96kAK3k3V7pYUdmmovSwwcCqlMyd4S4bZc8srRhBr
// SIG // 3Xs6eMS/gUhRyMnxzFMkjE2SfkHqtDp8NPJvmkUaN8fN
// SIG // Y8hNaVukyp4Sf/GxyA6Npm4uErPeMIpRDC0PkFkFsspz
// SIG // qsuK7z7dWOi5as1nLGHjAZi2pjgkMgG8YBTnehoE6w==
// SIG // End signature block
