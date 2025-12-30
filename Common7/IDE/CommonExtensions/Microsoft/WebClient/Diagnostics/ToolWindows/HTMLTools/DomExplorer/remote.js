var F12;
(function (F12) {
    (function (RemoteDom) {
        var Assert = F12.Tools.Utility.Assert;
        var CSSRule;
        var domUtilities, dom$messageHandlers;
        var inspectElementHandler;
        RemoteDom.remoteCode = {
            editStack: null,
            hostId: null,
            onKeyDownSafe: null,
            unloadSafe: null,
            scriptExecutionSupported: null,
            safeMqlListener: null,
            mediaQueryLists: null,
            getUidOrNull: function domeExplorer$remoteCode$getUidOrNull(element) {
                if(!element) {
                    return null;
                }
                return element['uniqueID'] || element['bpt-uid'] || null;
            },
            initialize: function domExplorer$remoteCode$initialize() {
                RemoteDom.remoteCode.editStack = new Common.EditStack();
                if(typeof browser !== 'undefined') {
                    Common.RemoteHelpers.addListener(browser, 'beforeScriptExecute', RemoteDom.remoteCode.onBeforeScriptExecute);
                    Common.RemoteHelpers.addListener(browser, 'inspectElement', (inspectElementHandler = function (e) {
                        RemoteDom.dom$messageHandlers.inspectElement(e.target);
                    }));
                }
                remoteHelpers.initialize("DomExplorer", RemoteDom.remoteCode.initializePage, "__BROWSERTOOLS_DOMEXPLORER_ADDED", RemoteDom.remoteCode.onDetach);
            },
            initializePage: function domExplorer$remoteCode$initializePage() {
                try  {
                    browser.executeScript("(function(){})();");
                    RemoteDom.remoteCode.scriptExecutionSupported = true;
                    remoteHelpers.initializeDocumentTries = 0;
                } catch (e) {
                    RemoteDom.remoteCode.scriptExecutionSupported = false;
                    RemoteDom.remoteCode.onDocumentNotReady();
                }
                try  {
                    RemoteDom.remoteCode.addRemotePageFunctions(Common.RemoteHelpers.getDefaultView(mainBrowser.document));
                    remoteHelpers.port.postMessage("RefreshTree:" + Common.RemoteHelpers.getDocumentMode());
                } catch (ex) {
                    return;
                }
            },
            onDocumentNotReady: function domExplorer$remoteCode$onDocumentNotReady() {
                if(remoteHelpers.initializeDocumentTries < remoteHelpers.initializeDocumentMaxTries) {
                    remoteHelpers.initializeDocumentTries++;
                    try  {
                        remoteHelpers.port.postMessage("DocumentNotYetReady");
                    } catch (ex) {
                        return;
                    }
                } else {
                    errorHandler.onErrorHandler("Document timed out", "remote.js", 0);
                }
            },
            onDetach: function domExplorer$remoteCode$onDetach() {
                RemoteDom.dom$messageHandlers.cancelSelectElementByClick();
                remoteHelpers.initializeDocumentTries = 0;
                RemoteDom.remoteCode.editStack = undefined;
                RemoteDom.domUtilities.reset();
                Common.RemoteHelpers.removeListener(browser, 'beforeScriptExecute', RemoteDom.remoteCode.onBeforeScriptExecute);
                Common.RemoteHelpers.removeListener(browser, 'inspectElement', inspectElementHandler);
                try  {
                    RemoteDom.remoteCode.detachMediaQueryEvents();
                    if(Common.RemoteHelpers.getDefaultView(mainBrowser.document)['__BROWSERTOOLS_DOMEXPLORER_ADDED']) {
                        Common.RemoteHelpers.getDefaultView(mainBrowser.document)['__BROWSERTOOLS_DOMEXPLORER_ADDED'] = null;
                    }
                    if(Common.RemoteHelpers.getDefaultView(mainBrowser.document)['__BROWSERTOOLS_DOMEXPLORER_STORED_ELEMENTS']) {
                        Common.RemoteHelpers.getDefaultView(mainBrowser.document)['__BROWSERTOOLS_DOMEXPLORER_STORED_ELEMENTS'] = null;
                    }
                    if(RemoteDom.remoteCode.onKeyDownSafe) {
                        Common.RemoteHelpers.removeListener(mainBrowser.document, "keydown", RemoteDom.remoteCode.onKeyDownSafe, true);
                    }
                    if(RemoteDom.remoteCode.unloadSafe) {
                        Common.RemoteHelpers.removeListener(Common.RemoteHelpers.getDefaultView(mainBrowser.document), "unload", RemoteDom.remoteCode.unloadSafe, true);
                        RemoteDom.remoteCode.unloadSafe = null;
                    }
                } catch (ex) {
                }
            },
            detachMediaQueryEvents: function () {
                if(RemoteDom.remoteCode.safeMqlListener && RemoteDom.remoteCode.mediaQueryLists) {
                    while(RemoteDom.remoteCode.mediaQueryLists.length > 0) {
                        var mediaQueryList = RemoteDom.remoteCode.mediaQueryLists.pop();
                        mediaQueryList.removeListener(RemoteDom.remoteCode.safeMqlListener);
                    }
                }
            },
            onBeforeScriptExecute: function domExplorer$remoteCode$onBeforeScriptExecute(dispatchWindow) {
                if(dispatchWindow && dispatchWindow.browserOrWindow) {
                    dispatchWindow = dispatchWindow.browserOrWindow;
                }
                var realWindow = null;
                try  {
                    realWindow = Common.RemoteHelpers.getDefaultView(dispatchWindow.document);
                } catch (ex) {
                    return;
                }
                RemoteDom.domUtilities.removeHighlight();
                if(realWindow === Common.RemoteHelpers.getDefaultView(mainBrowser.document)) {
                    if(remoteHelpers.port) {
                        remoteHelpers.postAllMessages();
                    }
                    RemoteDom.remoteCode.initializePage();
                } else {
                    RemoteDom.domUtilities.reloadFrame(realWindow);
                }
            },
            addRemotePageFunctions: function domExplorer$remoteCode$addRemotePageFunctions(realWindow) {
                if(RemoteDom.remoteCode.scriptExecutionSupported) {
                    if(!RemoteDom.remoteCode.onKeyDownSafe) {
                        RemoteDom.remoteCode.onKeyDownSafe = Common.RemoteHelpers.addSafeListener(realWindow, mainBrowser.document, "keydown", RemoteDom.remoteCode.onKeyDown, true);
                    }
                    realWindow.console = realWindow.console || new realWindow.Object();
                    realWindow.console.select = remoteHelpers.createSafeFunction(realWindow, RemoteDom.dom$messageHandlers.selectElementFromConsole);
                    realWindow.__BROWSERTOOLS_DOMEXPLORER_ADDED = true;
                }
            },
            onKeyDown: function domExplorer$remoteCode$onKeyDown(e) {
                if(e.keyCode === 123 && RemoteDom.remoteCode.hostId === "vs") {
                    RemoteDom.remoteCode.vsFocusCallback();
                    return Common.RemoteHelpers.eventHandled(e);
                } else if(e.keyCode === 66 && e.ctrlKey && !e.shiftKey && !e.altKey) {
                    if(!RemoteDom.domUtilities.isSelectingElement && RemoteDom.remoteCode.startSelectElementByClickCallback) {
                        RemoteDom.remoteCode.startSelectElementByClickCallback();
                        return Common.RemoteHelpers.eventHandled(e);
                    } else if(RemoteDom.domUtilities.isSelectingElement && RemoteDom.remoteCode.stopSelectElementByClickCallback) {
                        RemoteDom.remoteCode.stopSelectElementByClickCallback();
                        return Common.RemoteHelpers.eventHandled(e);
                    }
                }
            }
        };
        RemoteDom.domUtilities = {
            isSelectingElement: false,
            selectElementLastSelected: null,
            selectElementClickCallback: null,
            mediaStyleChangeCallback: null,
            currentEventProxy: null,
            attachedDomModifiedDocs: [],
            attachedAttrModifiedDocs: [],
            getMutationManager: function () {
                if(!RemoteDom.domUtilities.mutationManager) {
                    RemoteDom.domUtilities.mutationManager = new F12.RemoteDom.MutationManager(diagnostics, remoteHelpers);
                }
                return RemoteDom.domUtilities.mutationManager;
            },
            getChunker: function () {
                if(!RemoteDom.domUtilities.chunker) {
                    RemoteDom.domUtilities.chunker = new F12.RemoteDom.Chunker();
                }
                return RemoteDom.domUtilities.chunker;
            },
            currentEventProxyListeners: [],
            removeAllCurrentEventProxyListeners: function () {
                if(RemoteDom.domUtilities.currentEventProxy) {
                    if(RemoteDom.domUtilities.currentEventProxyListeners) {
                        for(var i = 0; i < RemoteDom.domUtilities.currentEventProxyListeners.length; i++) {
                            var listener = RemoteDom.domUtilities.currentEventProxyListeners[i];
                            RemoteDom.domUtilities.currentEventProxy.removeEventListener(listener.name, listener.callback);
                        }
                    }
                    RemoteDom.domUtilities.currentEventProxyListeners = [];
                }
            },
            reset: function domExplorer$domUtilities$reset() {
                remoteHelpers.uid = 0;
                RemoteDom.domUtilities.removeHighlight();
                RemoteDom.domUtilities.isSelectingElement = false;
                RemoteDom.domUtilities.selectElementLastSelected = null;
                RemoteDom.domUtilities.selectElementClickCallback = null;
                for(var j = 0; j < RemoteDom.domUtilities.attachedDomModifiedDocs.length; j++) {
                    try  {
                        var treeModified = RemoteDom.domUtilities.attachedDomModifiedDocs[j];
                        if(treeModified.doc && treeModified.handler) {
                            Common.RemoteHelpers.removeListener(treeModified.doc, "DOMNodeInserted", treeModified.handler, true);
                            Common.RemoteHelpers.removeListener(treeModified.doc, "DOMNodeRemoved", treeModified.handler, true);
                            Common.RemoteHelpers.removeListener(treeModified.doc, "DOMCharacterDataModified", treeModified.handler, true);
                        }
                    } catch (ex) {
                    }
                }
                RemoteDom.domUtilities.attachedDomModifiedDocs = [];
                for(var k = 0; k < RemoteDom.domUtilities.attachedAttrModifiedDocs.length; k++) {
                    try  {
                        var attrModified = RemoteDom.domUtilities.attachedAttrModifiedDocs[k];
                        if(attrModified.doc && attrModified.handler) {
                            Common.RemoteHelpers.removeListener(attrModified.doc, "DOMAttrModified", attrModified.handler, true);
                        }
                    } catch (ex) {
                    }
                }
                RemoteDom.domUtilities.attachedAttrModifiedDocs = [];
                if(RemoteDom.domUtilities.currentEventProxy) {
                    RemoteDom.domUtilities.removeAllCurrentEventProxyListeners();
                    RemoteDom.domUtilities.currentEventProxy = null;
                }
                if(Common.RemoteHelpers.getDefaultView(mainBrowser.document)['__BROWSERTOOLS_DOMEXPLORER_STORED_ELEMENTS']) {
                    Common.RemoteHelpers.getDefaultView(mainBrowser.document)['__BROWSERTOOLS_DOMEXPLORER_STORED_ELEMENTS'] = new (mainBrowser.document.parentWindow).Array();
                }
                htmlTreeHelpers.reset();
            },
            basicHighlightColor: {
                margin: 'rgba(250, 212, 107, 0.75)',
                border: 'rgba(120, 181, 51, 0.75)',
                padding: 'rgba(247, 163, 135, 0.75)',
                content: 'rgba(168, 221, 246, 0.75)'
            },
            selectElementColor: {
                margin: 'rgba(250, 212, 107, 0.50)',
                border: 'rgba(120, 181, 51, 0.50)',
                padding: 'rgba(247, 163, 135, 0.50)',
                content: 'rgba(168, 221, 246, 0.50)'
            },
            hoverElementColor: {
                margin: 'rgba(250, 212, 107, 0.50)',
                border: 'rgba(120, 181, 51, 0.50)',
                padding: 'rgba(247, 163, 135, 0.50)',
                content: 'rgba(168, 221, 246, 0.50)'
            },
            highlightElement: function domExplorer$domUtilities$highlightElement(element, color) {
                if(!element || !element.tagName || !color) {
                    return;
                }
                if(typeof browser !== 'undefined' && typeof browser.highlightElement === 'function') {
                    try  {
                        browser.highlightElement(element, color.margin, color.border, color.padding, color.content);
                    } catch (ex) {
                        Common.RemoteHelpers.encounteredException(ex);
                    }
                }
            },
            removeHighlight: function domExplorer$domUtilities$removeHighlight() {
                if(typeof browser !== 'undefined' && typeof browser.highlightElement === 'function') {
                    try  {
                        browser.highlightElement(null, '', '', '', '');
                    } catch (ex) {
                        Common.RemoteHelpers.encounteredException(ex);
                    }
                }
            },
            selectElementInLiveDomEnable: function domExplorer$domUtilities$selectElementInLiveDomEnable() {
                if(!RemoteDom.domUtilities.isSelectingElement) {
                    return;
                }
                if(typeof browser !== 'undefined' && typeof browser.elementSelectionEventsEnabled !== 'undefined') {
                    browser.elementSelectionEventsEnabled = true;
                    browser.addEventListener('selectElement', RemoteDom.domUtilities.selectElementHandler);
                    browser.addEventListener('hoverElement', RemoteDom.domUtilities.hoverElementHandler);
                }
            },
            selectElementInLiveDomDisable: function domExplorer$domUtilities$selectElementInLiveDomDisable() {
                if(!RemoteDom.domUtilities.isSelectingElement) {
                    return;
                }
                if(typeof browser !== 'undefined' && typeof browser.elementSelectionEventsEnabled !== 'undefined') {
                    browser.elementSelectionEventsEnabled = false;
                    browser.removeEventListener('selectElement', RemoteDom.domUtilities.selectElementHandler);
                    browser.removeEventListener('hoverElement', RemoteDom.domUtilities.hoverElementHandler);
                }
            },
            selectElementHandler: function domExplorer$domUtilities$selectElementHandler(event) {
                if(event.target) {
                    RemoteDom.domUtilities.highlightElement(event.target, RemoteDom.domUtilities.selectElementColor);
                }
                RemoteDom.domUtilities.selectElementLastSelected = event.target;
                if(RemoteDom.domUtilities.selectElementClickCallback) {
                    RemoteDom.domUtilities.selectElementClickCallback();
                }
            },
            hoverElementHandler: function domExplorer$domUtilities$hoverElementHandler(event) {
                if(event.target) {
                    RemoteDom.domUtilities.highlightElement(event.target, RemoteDom.domUtilities.hoverElementColor);
                }
            },
            getElementAtCoords: function domExplorer$domUtilities$getElementAtCoords(doc, x, y) {
                var checkForValidElement = function (element) {
                    if(typeof element.className !== "string" || element.className.indexOf("win-appbarclickeater") === -1) {
                        if(element.tagName === "IFRAME" || element.tagName === "FRAME") {
                            var rect = RemoteDom.domUtilities.getClientRect(element);
                            var currentWindow = Common.RemoteHelpers.getDefaultView(element.ownerDocument);
                            var iframe = dom.getCrossSiteWindow(currentWindow, element.contentWindow);
                            var offset = Common.RemoteHelpers.getPageOffset(doc);
                            return RemoteDom.domUtilities.getElementAtCoords(iframe.document, x - rect.left + offset.x, y - rect.top + offset.y);
                        } else {
                            return element;
                        }
                    }
                    return false;
                };
                var validElement;
                if((typeof doc.msElementsFromPoint) === "function") {
                    var elements = doc.msElementsFromPoint(x, y);
                    for(var i = 0; i < elements.length; i++) {
                        validElement = checkForValidElement(elements[i]);
                        if(typeof validElement !== "boolean") {
                            var win = Common.RemoteHelpers.getDefaultView(doc);
                            var computedStyle = Common.RemoteHelpers.getComputedStyle(win, validElement);
                            if(computedStyle.visibility !== "hidden") {
                                return validElement;
                            }
                        }
                    }
                } else {
                    var element = doc.elementFromPoint(x, y);
                    if(element) {
                        validElement = checkForValidElement(element);
                        if(typeof validElement !== "boolean") {
                            return validElement;
                        } else {
                            var previousVisibility = element.style.visibility;
                            element.style.visibility = "hidden";
                            var realElement = RemoteDom.domUtilities.getElementAtCoords(doc, x, y);
                            element.style.visibility = previousVisibility;
                            return realElement;
                        }
                    }
                }
                return null;
            },
            getClientRect: function domExplorer$domUtilities$getClientRect(element) {
                if(element && element.getBoundingClientRect) {
                    var rect = element.getBoundingClientRect();
                    if(rect.top !== undefined && rect.left !== undefined && rect.width !== undefined && rect.height !== undefined) {
                        var offset = Common.RemoteHelpers.getPageOffset(element.ownerDocument);
                        return {
                            left: rect.left + offset.x,
                            top: rect.top + offset.y,
                            width: rect.width,
                            height: rect.height
                        };
                    }
                }
                var top = 0;
                var left = 0;
                var curEle = element;
                while(curEle && curEle !== mainBrowser.document.body && curEle !== mainBrowser.document) {
                    top += curEle.offsetTop;
                    left += curEle.offsetLeft;
                    curEle = curEle.offsetParent;
                }
                return {
                    left: left,
                    top: top,
                    width: element.offsetWidth,
                    height: element.offsetHeight
                };
            },
            reloadFrame: function domExplorer$domUtilities$reloadFrame(realWindow) {
                if(!mainBrowser || !realWindow || !mainBrowser.document || !realWindow.document) {
                    RemoteDom.remoteCode.initializePage();
                    return;
                }
                var iframeChain = RemoteDom.dom$messageHandlers.getIFrameChain(mainBrowser.document, realWindow.document);
                if(iframeChain.length > 0) {
                    var targetElement = iframeChain[0];
                    var uid = "";
                    var mappedNode = null;
                    try  {
                        uid = RemoteDom.remoteCode.getUidOrNull(targetElement);
                        if(uid) {
                            if(htmlTreeHelpers.mapping[uid] && htmlTreeHelpers.mapping[uid].ele === targetElement) {
                                mappedNode = htmlTreeHelpers.mapping[uid];
                            }
                        } else {
                            for(uid in htmlTreeHelpers.mapping) {
                                if(htmlTreeHelpers.mapping[uid] && htmlTreeHelpers.mapping[uid].ele === targetElement) {
                                    mappedNode = htmlTreeHelpers.mapping[uid];
                                    break;
                                }
                            }
                        }
                    } catch (ex) {
                        if((ex.number & 0xFFFFFFFF) === (0x800A0046 & 0xFFFFFFFF)) {
                            htmlTreeHelpers.deleteMappedNode(uid);
                            RemoteDom.remoteCode.initializePage();
                            return;
                        } else {
                            throw ex;
                        }
                    }
                    if(!mappedNode) {
                        var targetParent = targetElement.parentNode;
                        mappedNode = null;
                        uid = RemoteDom.remoteCode.getUidOrNull(targetParent);
                        if(uid) {
                            if(htmlTreeHelpers.mapping[uid] && htmlTreeHelpers.mapping[uid].ele === targetParent) {
                                mappedNode = htmlTreeHelpers.mapping[uid];
                            }
                        } else {
                            for(uid in htmlTreeHelpers.mapping) {
                                if(htmlTreeHelpers.mapping[uid].ele === targetParent) {
                                    mappedNode = htmlTreeHelpers.mapping[uid];
                                    break;
                                }
                            }
                        }
                        if(mappedNode) {
                            var root = targetParent.ownerDocument;
                            for(var docIndex = 0; docIndex < RemoteDom.domUtilities.attachedDomModifiedDocs.length; docIndex++) {
                                if(RemoteDom.domUtilities.attachedDomModifiedDocs[docIndex].doc === root) {
                                    var domMutationEvent = {
                                        type: "DOMNodeInserted",
                                        target: targetElement
                                    };
                                    RemoteDom.domUtilities.attachedDomModifiedDocs[docIndex].handler(domMutationEvent);
                                    break;
                                }
                            }
                        }
                    }
                }
                Common.RemoteHelpers.getDefaultView(mainBrowser.document)['__BROWSERTOOLS_DOMEXPLORER_STORED_ELEMENTS'] = new (mainBrowser.document.parentWindow).Array();
            },
            getRootElementOfNode: function domExplorer$domUtilities$getRootElementOfNode(element) {
                if(element && element.parentNode) {
                    var currentParent = element.parentNode;
                    while(currentParent.parentNode) {
                        currentParent = currentParent.parentNode;
                    }
                    return currentParent;
                } else {
                    return element;
                }
            },
            isWhiteSpaceOnlyTextNode: function domExplorer$domUtilities$isWhiteSpaceOnlyTextNode(element) {
                function containsOnlyWhiteSpace(element) {
                    var content = Common.RemoteHelpers.getTextContent(element);
                    if(typeof content === "string") {
                        return (/^\s*$/).test(content);
                    }
                }
                return (element !== null && element.nodeType === 3 && containsOnlyWhiteSpace(element));
            },
            getSubsequentNonTextNodeSibling: function domExplorer$domUtilities$getNextNonTextNodeSiblingElement(element, direction) {
                if(element) {
                    var ele = (direction === RemoteDom.searchUtilities.Direction.next) ? element.nextSibling : element.previousSibling;
                    while(RemoteDom.domUtilities.isWhiteSpaceOnlyTextNode(ele)) {
                        ele = (direction === RemoteDom.searchUtilities.Direction.next) ? ele.nextSibling : ele.previousSibling;
                    }
                    return ele;
                }
                return null;
            },
            lastElementInsideIframe: function domExplorer$domUtilities$lastElementInsideIframe(iframe) {
                var iframeContent = dom.getCrossSiteWindow(Common.RemoteHelpers.getDefaultView(iframe.ownerDocument), iframe.contentWindow);
                var element;
                var childElement = iframeContent.document;
                do {
                    element = childElement;
                    childElement = RemoteDom.searchUtilities.getSubsequentNonWhiteSpacedChild(element, RemoteDom.searchUtilities.Direction.previous);
                }while(childElement);
                return element.tagName === "IFRAME" || element.tagName === "FRAME" ? RemoteDom.domUtilities.lastElementInsideIframe(element) : element;
            },
            getSubsequentElementAfterIframe: function domExplorer$domUtilities$getSubsequentElementAfterIframe(parentFrame, currentFrame, searchDirection) {
                if(parentFrame) {
                    var tags = parentFrame.querySelectorAll("iframe, frame");
                    for(var i = 0, n = tags.length; i < n; i++) {
                        if(currentFrame === tags[i]) {
                            var ele = RemoteDom.domUtilities.getSubsequentNonTextNodeSibling(currentFrame, searchDirection);
                            if(searchDirection === RemoteDom.searchUtilities.Direction.previous) {
                                if(ele) {
                                    if(ele.tagName === "IFRAME" || ele.tagName === "FRAME") {
                                        return RemoteDom.domUtilities.lastElementInsideIframe(ele);
                                    } else if(ele.childNodes && ele.childNodes.length > 0 && RemoteDom.searchUtilities.getSubsequentNonWhiteSpacedChild(ele, searchDirection)) {
                                        return RemoteDom.searchUtilities.getDeepestRightChild(ele);
                                    } else {
                                        return ele;
                                    }
                                } else {
                                    return currentFrame.parentNode;
                                }
                            } else {
                                if(ele) {
                                    return ele;
                                } else {
                                    var element = currentFrame;
                                    while(element.parentNode) {
                                        var nextElement = RemoteDom.domUtilities.getSubsequentNonTextNodeSibling(element.parentNode, RemoteDom.searchUtilities.Direction.next);
                                        if(nextElement) {
                                            return nextElement;
                                        } else {
                                            element = element.parentNode;
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                return null;
            },
            findParentChainForElement: function domExplorer$domUtilities$findParentChainForElement(currentNode) {
                var parentChain = [];
                var staleNodes = false;
                try  {
                    var iframeChain = null;
                    var iframePosition = 0;
                    var startNode = currentNode;
                    while(currentNode) {
                        parentChain.splice(0, 0, currentNode);
                        if(currentNode.parentNode) {
                            currentNode = currentNode.parentNode;
                        } else {
                            if(Common.RemoteHelpers.getDefaultView(currentNode) === Common.RemoteHelpers.getDefaultView(mainBrowser.document)) {
                                break;
                            } else {
                                if(!iframeChain) {
                                    iframeChain = RemoteDom.dom$messageHandlers.getIFrameChain(mainBrowser.document, currentNode);
                                }
                                if(iframeChain) {
                                    currentNode = iframeChain[iframePosition];
                                    iframePosition++;
                                } else {
                                    break;
                                }
                            }
                        }
                    }
                    RemoteDom.domUtilities.expandChain = [];
                    var parentUidChain = [
                        {
                            uid: "uid0",
                            children: null
                        }
                    ];
                    var children;
                    var lastNotFoundIndex = -1;
                    for(var i = 1; i < parentChain.length; i++) {
                        var parentElement = parentChain[i];
                        var found = false;
                        var uid = RemoteDom.remoteCode.getUidOrNull(parentElement);
                        if(uid) {
                            var mappedNode = htmlTreeHelpers.mapping[uid];
                            if(mappedNode && mappedNode.ele === parentElement) {
                                parentUidChain.push({
                                    uid: uid,
                                    children: null
                                });
                                if(mappedNode.isLimited) {
                                    parentUidChain[i].children = mappedNode.childrenNodes;
                                }
                                found = true;
                            }
                        }
                        if(!found) {
                            for(uid in htmlTreeHelpers.mapping) {
                                var mappedNode = htmlTreeHelpers.mapping[uid];
                                if(mappedNode.ele === parentElement || (mappedNode.isIframeElement && htmlTreeHelpers.getIframeRootForMappedNode(uid) === parentElement)) {
                                    parentUidChain.push({
                                        uid: uid,
                                        children: null
                                    });
                                    if(mappedNode.isLimited) {
                                        parentUidChain[i].children = mappedNode.childrenNodes;
                                    }
                                    found = true;
                                    break;
                                }
                            }
                        }
                        if(!found) {
                            if(lastNotFoundIndex === i) {
                                if(startNode.parentNode && (startNode.parentNode.tagName === "STYLE" || startNode.parentNode.tagName === "SCRIPT")) {
                                    parentUidChain.push({
                                        uid: "uid-selectchild",
                                        children: null
                                    });
                                }
                                break;
                            }
                            lastNotFoundIndex = i;
                            children = htmlTreeHelpers.getChildrenForMappedNode(parentUidChain[i - 1].uid, false, true);
                            parentUidChain[i - 1].children = children;
                            i--;
                        } else {
                            children = htmlTreeHelpers.getChildrenForMappedNode(parentUidChain[i - 1].uid, false, true);
                            parentUidChain[i - 1].children = children;
                        }
                    }
                } catch (ex) {
                    if((ex.number & 0xFFFFFFFF) === (0x800A0046 & 0xFFFFFFFF)) {
                        staleNodes = true;
                    } else {
                        throw ex;
                    }
                }
                if(staleNodes) {
                    RemoteDom.remoteCode.initializePage();
                }
                return parentUidChain;
            }
        };
        RemoteDom.searchUtilities = {
            previousDFSElement: null,
            iframeStack: null,
            skipTraversal: false,
            querySelectorResults: [],
            Direction: {
                next: 1,
                previous: -1
            },
            getSubsequentNonWhiteSpacedChild: function domExplorer$searchUtilities$getSubsequentNonWhiteSpacedChild(element, searchDirection) {
                if(element && element.childNodes && element.childNodes.length > 0) {
                    if(element.childNodes.length === 1) {
                        var child = element.childNodes[0];
                        if(element.tagName === "STYLE" && element.styleSheet) {
                            return child;
                        } else if(!child.tagName) {
                            var textContent = Common.RemoteHelpers.getTextContent(child);
                            if(textContent && !String.prototype.match.call(textContent, /\n/g) && textContent.length < htmlTreeHelpers.maxInlineLength) {
                                return null;
                            }
                        }
                    }
                    if(searchDirection === RemoteDom.searchUtilities.Direction.next) {
                        for(var index = 0; index < element.childNodes.length; index++) {
                            if(!RemoteDom.domUtilities.isWhiteSpaceOnlyTextNode(element.childNodes[index])) {
                                return element.childNodes[index];
                            }
                        }
                    } else {
                        for(index = element.childNodes.length - 1; index >= 0; index--) {
                            if(!RemoteDom.domUtilities.isWhiteSpaceOnlyTextNode(element.childNodes[index])) {
                                return element.childNodes[index];
                            }
                        }
                    }
                }
                return null;
            },
            getDeepestRightChild: function domExplorer$searchUtilities$getDeepestRightChild(element) {
                var childElement = element;
                while(childElement) {
                    element = childElement;
                    childElement = RemoteDom.searchUtilities.getSubsequentNonWhiteSpacedChild(element, RemoteDom.searchUtilities.Direction.previous);
                }
                if(element.tagName === "IFRAME" || element.tagName === "FRAME") {
                    var child = RemoteDom.domUtilities.lastElementInsideIframe(element);
                    RemoteDom.searchUtilities.initializeIframeStack(child, RemoteDom.searchUtilities.Direction.previous);
                    return child;
                }
                return element;
            },
            obtainNextDFSElement: function domExplorer$searchUtilities$obtainNextDFSElement(element, checkChild) {
                if(element) {
                    if(element.tagName === "IFRAME" || element.tagName === "FRAME") {
                        var iframe = dom.getCrossSiteWindow(Common.RemoteHelpers.getDefaultView(element.ownerDocument), element.contentWindow);
                        RemoteDom.searchUtilities.iframeStack.push(RemoteDom.domUtilities.getSubsequentElementAfterIframe(RemoteDom.domUtilities.getRootElementOfNode(element), element, RemoteDom.searchUtilities.Direction.next));
                        return iframe.document;
                    }
                    var firstChild = RemoteDom.searchUtilities.getSubsequentNonWhiteSpacedChild(element, RemoteDom.searchUtilities.Direction.next);
                    if(checkChild && firstChild) {
                        return firstChild;
                    } else {
                        var nextSibling = RemoteDom.domUtilities.getSubsequentNonTextNodeSibling(element, RemoteDom.searchUtilities.Direction.next);
                        if(nextSibling) {
                            return nextSibling;
                        } else {
                            while(element.parentNode) {
                                var nextElement = RemoteDom.domUtilities.getSubsequentNonTextNodeSibling(element.parentNode, RemoteDom.searchUtilities.Direction.next);
                                if(nextElement) {
                                    return nextElement;
                                } else {
                                    element = element.parentNode;
                                }
                            }
                        }
                    }
                }
                return null;
            },
            obtainPreviousDFSElement: function domExplorer$searchUtilities$obtainPreviousDFSElement(element, checkChild) {
                function getSubsequentDFSNode(element) {
                    RemoteDom.searchUtilities.previousDFSElement = element;
                    var prevSibling = RemoteDom.domUtilities.getSubsequentNonTextNodeSibling(element, RemoteDom.searchUtilities.Direction.previous);
                    if(prevSibling) {
                        var deepestChild = RemoteDom.searchUtilities.getDeepestRightChild(prevSibling);
                        return deepestChild ? deepestChild : element.parentNode;
                    }
                    return element.parentNode;
                }
                if(element.tagName === "IFRAME" || element.tagName === "FRAME") {
                    RemoteDom.searchUtilities.previousDFSElement = element;
                    var previousElement = RemoteDom.domUtilities.getSubsequentElementAfterIframe(RemoteDom.domUtilities.getRootElementOfNode(element), element, RemoteDom.searchUtilities.Direction.previous);
                    RemoteDom.searchUtilities.initializeIframeStack(previousElement, RemoteDom.searchUtilities.Direction.previous);
                    return previousElement;
                }
                var firstChild = RemoteDom.searchUtilities.getSubsequentNonWhiteSpacedChild(element, RemoteDom.searchUtilities.Direction.next);
                if(checkChild && firstChild) {
                    if(RemoteDom.searchUtilities.previousDFSElement === firstChild) {
                        return getSubsequentDFSNode(element);
                    } else if(firstChild && (firstChild.tagName === "IFRAME" || firstChild.tagName === "FRAME")) {
                        var childIframe = dom.getCrossSiteWindow(Common.RemoteHelpers.getDefaultView(firstChild.ownerDocument), firstChild.contentWindow);
                        if(RemoteDom.searchUtilities.previousDFSElement === childIframe.document) {
                            return getSubsequentDFSNode(element);
                        }
                    } else {
                        return RemoteDom.searchUtilities.getDeepestRightChild(element);
                    }
                } else {
                    return getSubsequentDFSNode(element);
                }
            },
            initializeIframeStack: function domExplorer$searchUtilities$initializeIframeStack(startElement, searchDirection) {
                var iframeChain = RemoteDom.dom$messageHandlers.getIFrameChain(mainBrowser.document, RemoteDom.domUtilities.getRootElementOfNode(startElement));
                RemoteDom.searchUtilities.iframeStack = [];
                RemoteDom.searchUtilities.iframeStack.push(mainBrowser.document);
                if(iframeChain && iframeChain.length > 0) {
                    for(var index = iframeChain.length; index > 0; index--) {
                        var parentDocument = mainBrowser.document;
                        if(index !== iframeChain.length) {
                            var parentWindow = Common.RemoteHelpers.getDefaultView(iframeChain[index].ownerDocument);
                            parentDocument = dom.getCrossSiteWindow(parentWindow, iframeChain[index].contentWindow).document;
                        }
                        if(searchDirection === RemoteDom.searchUtilities.Direction.next) {
                            RemoteDom.searchUtilities.iframeStack.push(RemoteDom.domUtilities.getSubsequentElementAfterIframe(parentDocument, iframeChain[index - 1], RemoteDom.searchUtilities.Direction.next));
                        } else {
                            RemoteDom.searchUtilities.iframeStack.push(iframeChain[index - 1]);
                        }
                    }
                }
                if(startElement.parentNode && startElement !== mainBrowser.document.documentElement) {
                    if(startElement.children && startElement.children.length > 0) {
                        RemoteDom.searchUtilities.previousDFSElement = startElement.children[0];
                    }
                }
            },
            listContainsElement: function domExplorer$searchUtilities$listContainsElement(elementList, element) {
                if(elementList && elementList.length > 0) {
                    for(var index = 0; index < elementList.length; index++) {
                        if(element === elementList[index]) {
                            return index;
                        }
                    }
                }
                return -1;
            },
            obtainSubsequentDFSElement: function domExplorer$searchUtilities$obtainSubsequentDFSElement(element, searchDirection, startElement) {
                var checkChild = (element === startElement && element !== mainBrowser.document && searchDirection === RemoteDom.searchUtilities.Direction.previous) ? false : true;
                if(searchDirection === RemoteDom.searchUtilities.Direction.next) {
                    return RemoteDom.searchUtilities.obtainNextDFSElement(element, checkChild);
                } else {
                    return RemoteDom.searchUtilities.obtainPreviousDFSElement(element, checkChild);
                }
            },
            popOutOfIframe: function domExplorer$searchUtilities$popOutOfIframe() {
                var element = RemoteDom.searchUtilities.iframeStack.pop();
                if(RemoteDom.searchUtilities.iframeStack.length === 0) {
                    RemoteDom.searchUtilities.iframeStack.push(mainBrowser.document);
                    RemoteDom.searchUtilities.previousDFSElement = null;
                }
                return element;
            },
            queryFrameUsingQuerySelector: function queryframeUsingQuerySelector(element, userQuerySelector) {
                var ownerDocument = mainBrowser.document['__unitTest'] ? mainBrowser.document : element.ownerDocument || element;
                for(var resultIndex = 0; resultIndex < RemoteDom.searchUtilities.querySelectorResults.length; resultIndex++) {
                    if(RemoteDom.searchUtilities.querySelectorResults[resultIndex].doc === ownerDocument) {
                        return RemoteDom.searchUtilities.querySelectorResults[resultIndex].result;
                    }
                }
                var resultsArray = [];
                try  {
                    if(ownerDocument.querySelectorAll) {
                        var results = ownerDocument.querySelectorAll(userQuerySelector);
                        if(results && results.length > 0) {
                            for(var index = 0; index < results.length; index++) {
                                resultsArray.push(results[index]);
                            }
                        }
                        RemoteDom.searchUtilities.querySelectorResults.push({
                            doc: ownerDocument,
                            result: resultsArray
                        });
                    }
                } catch (ex) {
                    Common.RemoteHelpers.encounteredException(ex);
                }
                return resultsArray;
            },
            getSearchResult: function domExplorer$searchUtilities$getSearchResult(startElement, userTextTerm, searchDirection, startFromCurrentElement) {
                RemoteDom.searchUtilities.querySelectorResults = [];
                RemoteDom.searchUtilities.initializeIframeStack(startElement, searchDirection);
                var element = startElement;
                var docTraversalComplete = false;
                var searchProgress = false;
                while(!docTraversalComplete) {
                    if(!startFromCurrentElement) {
                        searchProgress = true;
                        element = RemoteDom.searchUtilities.obtainSubsequentDFSElement(element, searchDirection, startElement);
                    } else {
                        startFromCurrentElement = false;
                    }
                    if(element) {
                        var results = RemoteDom.searchUtilities.queryFrameUsingQuerySelector(element, userTextTerm);
                        if(results && RemoteDom.searchUtilities.listContainsElement(results, element) !== -1) {
                            return element;
                        }
                        var stringifiedNode = htmlTreeHelpers.createStringForElement(element);
                        if(stringifiedNode && stringifiedNode.toLowerCase().indexOf(userTextTerm.toLowerCase()) !== -1) {
                            return element;
                        }
                    }
                    if(element === startElement && searchProgress) {
                        docTraversalComplete = true;
                    }
                    while(!element) {
                        element = RemoteDom.searchUtilities.popOutOfIframe();
                        startFromCurrentElement = true;
                    }
                }
                return null;
            }
        };
        RemoteDom.dom$messageHandlers = {
            initializeHost: function domExplorer$messageHandlers$initializeHost(hostId) {
                RemoteDom.remoteCode.hostId = hostId;
            },
            startSingleEdit: function domExplorer$messageHandlers$startSingleEdit() {
                RemoteDom.remoteCode.editStack.startSingleEdit();
            },
            endSingleEdit: function domExplorer$messageHandlers$endSingleEdit() {
                RemoteDom.remoteCode.editStack.endSingleEdit();
            },
            enableEditChaining: function domExplorer$messageHandlers$enableEditChaining() {
                RemoteDom.remoteCode.editStack.enableChaining();
            },
            disableEditChaining: function domExplorer$messageHandlers$disableEditChaining() {
                RemoteDom.remoteCode.editStack.disableChaining();
            },
            undoLastEdit: function domExplorer$messageHandlers$performUndo() {
                return RemoteDom.remoteCode.editStack.undo();
            },
            performNextEdit: function domExplorer$messageHandlers$performEdit() {
                return RemoteDom.remoteCode.editStack.performNextEdit();
            },
            setTestEditCallbacks: function domExplorer$messageHandlers$performEdit(testEditCallback, testUndoCallback) {
                RemoteDom.remoteCode.editStack.setTestEditCallbacks(testEditCallback, testUndoCallback);
            },
            somethingToUndo: function domExplorer$messageHandlers$somethingToUndo() {
                return RemoteDom.remoteCode.editStack.somethingToUndo();
            },
            somethingToDo: function domExplorer$messageHandlers$somethingToDo() {
                return RemoteDom.remoteCode.editStack.somethingToDo();
            },
            getRootElement: function domExplorer$messageHandlers$getRootElement() {
                RemoteDom.domUtilities.reset();
                if((typeof mainBrowser.document) === "object") {
                    var readyState = mainBrowser.document.readyState;
                    if(readyState === "interactive" || readyState === "complete") {
                        var rootElement = mainBrowser.document;
                        return htmlTreeHelpers.createMappedNode(rootElement, false, false);
                    } else if(RemoteDom.remoteCode.scriptExecutionSupported) {
                        var defaultView = Common.RemoteHelpers.getDefaultView(mainBrowser.document);
                        Common.RemoteHelpers.addSafeListener(defaultView, mainBrowser.document, "DOMContentLoaded", RemoteDom.remoteCode.initializePage, true);
                    }
                }
            },
            getChildren: function domExplorer$messageHandlers$getChildren(uid, showAll, callback) {
                var ret = htmlTreeHelpers.getChildrenForMappedNode(uid, false, showAll);
                if(!ret) {
                    RemoteDom.remoteCode.onBeforeScriptExecute(Common.RemoteHelpers.getDefaultView(mainBrowser.document));
                } else {
                    RemoteDom.domUtilities.getChunker().sendChildren(htmlTreeHelpers.mapping[uid], ret, showAll, callback);
                }
            },
            attachDOMContentLoadedEvent: function domExplorer$messageHandlers$attachDOMContentLoadedEvent(uid, callback) {
                if(!mainBrowser.document.addEventListener || !RemoteDom.remoteCode.scriptExecutionSupported) {
                    return;
                }
                var defaultView = Common.RemoteHelpers.getDefaultView(mainBrowser.document);
                Common.RemoteHelpers.addSafeListener(defaultView, mainBrowser.document, "DOMContentLoaded", function () {
                    RemoteDom.dom$messageHandlers.getChildren(uid, true, function (chunk) {
                        callback({
                            uid: uid,
                            children: chunk.children
                        });
                    });
                }, true);
            },
            removeChildMappings: function domExplorer$messageHandlers$removeChildMappings(uid) {
                htmlTreeHelpers.deleteMappedNode(uid, true);
            },
            editAttribute: function domExplorer$messageHandlers$editAttribute(uid, name, value) {
                var mappedNode = htmlTreeHelpers.mapping[uid];
                if(!mappedNode || !htmlTreeHelpers.isElementAccessible(mappedNode.ele)) {
                    return;
                }
                var edit = new F12.RemoteDom.EditAttribute(styleUtilities, htmlTreeHelpers, mappedNode.ele, name, value);
                return RemoteDom.remoteCode.editStack.performEdit(edit);
            },
            removeAttribute: function domExplorer$messageHandlers$removeAttribute(uid, name) {
                var mappedNode = htmlTreeHelpers.mapping[uid];
                if(!mappedNode || !htmlTreeHelpers.isElementAccessible(mappedNode.ele)) {
                    return;
                }
                var edit = new F12.RemoteDom.RemoveAttribute(styleUtilities, htmlTreeHelpers, uid, name);
                return RemoteDom.remoteCode.editStack.performEdit(edit);
            },
            editText: function domExplorer$messageHandlers$editText(uid, newText) {
                var mappedNode = htmlTreeHelpers.mapping[uid];
                if(!mappedNode || !htmlTreeHelpers.isElementAccessible(mappedNode.ele)) {
                    return;
                }
                var element = mappedNode.ele;
                if(Common.RemoteHelpers.getTextContent(element) !== newText) {
                    var edit = new F12.RemoteDom.EditText(element, newText);
                    RemoteDom.remoteCode.editStack.performEdit(edit);
                }
                return false;
            },
            hoverItem: function domExplorer$messageHandlers$hoverItem(uid) {
                var mappedNode = htmlTreeHelpers.mapping[uid];
                if(!mappedNode || !htmlTreeHelpers.isElementAccessible(mappedNode.ele)) {
                    RemoteDom.domUtilities.currentHoverItemUid = null;
                    RemoteDom.domUtilities.removeHighlight();
                    return;
                }
                RemoteDom.domUtilities.currentHoverItemUid = uid;
                var element = mappedNode.ele;
                RemoteDom.domUtilities.highlightElement(element, RemoteDom.domUtilities.basicHighlightColor);
            },
            hideHoverItem: function domExplorer$messageHandlers$hideHoverItem() {
                RemoteDom.domUtilities.removeHighlight();
            },
            attachMediaQueryEvents: function domExplorer$messageHandlers$attachMediaQueryEvents(mediaChangeCallback) {
                RemoteDom.domUtilities.mediaStyleChangeCallback = mediaChangeCallback;
                if(Common.RemoteHelpers.getDocumentMode() <= 9) {
                    return;
                }
                var defaultView = Common.RemoteHelpers.getDefaultView(mainBrowser.document);
                if(!defaultView) {
                    return;
                }
                if(RemoteDom.remoteCode.scriptExecutionSupported) {
                    RemoteDom.remoteCode.safeMqlListener = remoteHelpers.createSafeFunction(defaultView, function (mql) {
                        styleUtilities.stylechange();
                    });
                    RemoteDom.remoteCode.mediaQueryLists = [];
                    var numStyleSheets = mainBrowser.document.styleSheets.length;
                    for(var i = 0; i < numStyleSheets; i++) {
                        var styleSheet = mainBrowser.document.styleSheets[i];
                        if(styleSheet.media) {
                            var mediaQueryList = defaultView.matchMedia(styleSheet.media.mediaText);
                            mediaQueryList.addListener(RemoteDom.remoteCode.safeMqlListener);
                            RemoteDom.remoteCode.mediaQueryLists.push(mediaQueryList);
                        }
                        var cssStyleSheet = styleSheet;
                        try  {
                            var numRules = cssStyleSheet.cssRules.length;
                            for(var j = 0; j < numRules; j++) {
                                var rule = (styleSheet).cssRules[j];
                                if(rule.type === defaultView.CSSRule.MEDIA_RULE || rule.type === defaultView.CSSRule.IMPORT_RULE) {
                                    var importRule = rule;
                                    mediaQueryList = defaultView.matchMedia(importRule.media.mediaText);
                                    mediaQueryList.addListener(RemoteDom.remoteCode.safeMqlListener);
                                    RemoteDom.remoteCode.mediaQueryLists.push(mediaQueryList);
                                }
                            }
                        } catch (ex) {
                            Common.RemoteHelpers.encounteredException(ex);
                        }
                    }
                }
            },
            selectElementByClick: function domExplorer$messageHandlers$selectElementByClick(selectCallback) {
                if(RemoteDom.domUtilities.isSelectingElement || !mainBrowser.document.body) {
                    return;
                }
                RemoteDom.domUtilities.isSelectingElement = true;
                RemoteDom.domUtilities.selectElementInLiveDomEnable();
                RemoteDom.domUtilities.selectElementClickCallback = selectCallback;
            },
            cancelSelectElementByClick: function domExplorer$messageHandlers$cancelSelectElementByClick() {
                if(RemoteDom.domUtilities.isSelectingElement) {
                    RemoteDom.domUtilities.removeHighlight();
                    RemoteDom.domUtilities.selectElementInLiveDomDisable();
                    RemoteDom.domUtilities.isSelectingElement = false;
                    RemoteDom.domUtilities.selectElementClickCallback = null;
                }
            },
            getIFrameChain: function domExplorer$messageHandlers$getIFrameChain(rootDocument, findDocument) {
                var tags = rootDocument.querySelectorAll("iframe, frame");
                for(var i = 0, n = tags.length; i < n; i++) {
                    var iframe = dom.getCrossSiteWindow(Common.RemoteHelpers.getDefaultView(rootDocument), tags[i].contentWindow);
                    if(iframe.document === findDocument) {
                        return [
                            tags[i]
                        ];
                    }
                    var chain = RemoteDom.dom$messageHandlers.getIFrameChain(iframe.document, findDocument);
                    if(chain && chain.length > 0) {
                        chain.push(tags[i]);
                        return chain;
                    }
                }
                return [];
            },
            getParentChainForSelectedElement: function domExplorer$messageHandlers$getParentChainForSelectedElement() {
                return RemoteDom.domUtilities.findParentChainForElement(RemoteDom.domUtilities.selectElementLastSelected);
            },
            inspectElement: function domExplorer$messageHandlers$inspectElement(element) {
                if(!element || !htmlTreeHelpers.isElementAccessible(element)) {
                    return;
                }
                RemoteDom.dom$messageHandlers.selectElementFromConsole(element);
                RemoteDom.remoteCode.vsFocusCallback(true);
            },
            inspectElementById: function domExplorer$messageHandlers$inspectElementById(inspectElementId) {
                try  {
                    var element = dom.getElementByUniqueId(inspectElementId);
                    RemoteDom.dom$messageHandlers.inspectElement(element);
                } catch (ex) {
                }
            },
            findTerm: function domExplorer$messageHandlers$findTerm(currentSelectedUID, searchTerm, searchDirection, isQuerySelectorSearch) {
                RemoteDom.searchUtilities.previousDFSElement = null;
                RemoteDom.searchUtilities.iframeStack = null;
                var startFromCurrent = false;
                var element = null;
                var mappedNode;
                var matches = currentSelectedUID.match(/^(style|script)/);
                if(matches) {
                    mappedNode = htmlTreeHelpers.mapping[currentSelectedUID.replace(matches[0], "")];
                    if(!mappedNode || !htmlTreeHelpers.isElementAccessible(mappedNode.ele)) {
                        element = mainBrowser.document;
                    } else {
                        if(searchDirection === RemoteDom.searchUtilities.Direction.next) {
                            element = RemoteDom.searchUtilities.obtainNextDFSElement(mappedNode.ele, false);
                            startFromCurrent = true;
                            if(!element) {
                                RemoteDom.searchUtilities.initializeIframeStack(mappedNode.ele, RemoteDom.searchUtilities.Direction.next);
                                if(RemoteDom.searchUtilities.iframeStack && RemoteDom.searchUtilities.iframeStack.length) {
                                    element = RemoteDom.searchUtilities.iframeStack[RemoteDom.searchUtilities.iframeStack.length - 1];
                                    RemoteDom.searchUtilities.iframeStack = null;
                                } else {
                                    element = mainBrowser.document;
                                }
                            }
                        } else {
                            element = mappedNode.ele;
                        }
                    }
                } else {
                    mappedNode = htmlTreeHelpers.mapping[currentSelectedUID];
                    if(!mappedNode || !htmlTreeHelpers.isElementAccessible(mappedNode.ele)) {
                        element = mainBrowser.document;
                    } else {
                        element = mappedNode.ele;
                    }
                }
                var result = RemoteDom.searchUtilities.getSearchResult(element, searchTerm, searchDirection, startFromCurrent);
                return result ? RemoteDom.domUtilities.findParentChainForElement(result) : [];
            },
            getComputedBox: function domExplorer$messageHandlers$getComputedBox(uid) {
                var mappedNode = htmlTreeHelpers.mapping[uid];
                if(!mappedNode || !htmlTreeHelpers.isElementAccessible(mappedNode.ele)) {
                    return;
                }
                var element = mappedNode.ele;
                if(!element.tagName) {
                    return;
                }
                var computedBox = {
                    offsetTop: 0,
                    offsetLeft: 0,
                    clientWidth: 0,
                    clientHeight: 0
                };
                var win = Common.RemoteHelpers.getDefaultView(mainBrowser.document);
                var compStyle = Common.RemoteHelpers.getComputedStyle(win, element);
                var i;
                var styleProperties = styleUtilities.styleProperties;
                for(i = 0; i < styleProperties.length; i++) {
                    computedBox[styleProperties[i]] = compStyle[styleProperties[i]];
                }
                var elementProperties = styleUtilities.elementProperties;
                for(i = 0; i < elementProperties.length; i++) {
                    computedBox[elementProperties[i]] = element[elementProperties[i]];
                }
                if(Common.RemoteHelpers.getDocumentMode() >= 9 && typeof computedBox.offsetTop === 'undefined' && typeof computedBox.offsetLeft == 'undefined') {
                    if(element && element.getBoundingClientRect) {
                        var rect = element.getBoundingClientRect();
                        if(rect.top !== undefined && rect.left !== undefined && rect.width !== undefined && rect.height !== undefined) {
                            var body = mainBrowser.document.body;
                            var docElem = mainBrowser.document.documentElement;
                            var scrollTop = win.pageYOffset || docElem.scrollTop || body.scrollTop;
                            var scrollLeft = win.pageXOffset || docElem.scrollLeft || body.scrollLeft;
                            var clientTop = docElem.clientTop || body.clientTop || 0;
                            var clientLeft = docElem.clientLeft || body.clientLeft || 0;
                            computedBox.offsetTop = Math.round(rect.top + scrollTop - clientTop);
                            computedBox.offsetLeft = Math.round(rect.left + scrollLeft - clientLeft);
                            computedBox.clientWidth = rect.width;
                            computedBox.clientHeight = rect.height;
                        }
                    }
                }
                for(var prop in computedBox) {
                    if(computedBox[prop]) {
                        computedBox[prop] = styleUtilities.standardizeLayoutUnits(computedBox[prop]);
                    }
                }
                return computedBox;
            },
            getComputedBoxValueByElement: function domExplorer$messageHandlers$getComputedBoxValueByElement(element, property) {
                var value;
                var i;
                var styleProperties = styleUtilities.styleProperties;
                for(i = 0; i < styleProperties.length; i++) {
                    if(styleProperties[i] === property) {
                        var win = Common.RemoteHelpers.getDefaultView(mainBrowser.document);
                        var compStyle = Common.RemoteHelpers.getComputedStyle(win, element);
                        value = compStyle[property];
                        break;
                    }
                }
                var elementProperties = styleUtilities.elementProperties;
                for(i = 0; i < elementProperties.length; i++) {
                    if(elementProperties[i] === property) {
                        value = element[property];
                        break;
                    }
                }
                return styleUtilities.standardizeLayoutUnits(value);
            },
            addAttrModifiedEvent: function domExplorer$messageHandlers$addAttrModifiedEvent(uid) {
                var nodeToAddCallbackTo = htmlTreeHelpers.mapping[uid];
                if(!nodeToAddCallbackTo || !htmlTreeHelpers.isElementAccessible(nodeToAddCallbackTo.ele)) {
                    return false;
                }
                var defaultView = Common.RemoteHelpers.getDefaultView(nodeToAddCallbackTo.ele.ownerDocument);
                if(nodeToAddCallbackTo.pendingAttrModified) {
                    RemoteDom.domUtilities.getMutationManager().fireAttributeModified(nodeToAddCallbackTo);
                }
                if(htmlTreeHelpers.hasSpecialValueAttribute(nodeToAddCallbackTo.ele) && nodeToAddCallbackTo.ele.attachEvent && RemoteDom.remoteCode.scriptExecutionSupported) {
                    if(nodeToAddCallbackTo.onValueModified) {
                        Common.RemoteHelpers.removeListener(nodeToAddCallbackTo.ele, "propertychange", nodeToAddCallbackTo.onValueModified);
                    }
                    var onPropertyChanged = function (e) {
                        if(e.propertyName === "value") {
                            RemoteDom.domUtilities.getMutationManager().fireAttributeModified(e.srcElement, "value", e.srcElement.value, 0);
                        }
                    };
                    nodeToAddCallbackTo.onValueModified = Common.RemoteHelpers.addSafeListener(defaultView, nodeToAddCallbackTo.ele, "propertychange", onPropertyChanged);
                }
                if(!htmlTreeHelpers.isElementAccessible(nodeToAddCallbackTo.ele.ownerDocument)) {
                    return false;
                }
                var root = nodeToAddCallbackTo.ele.ownerDocument;
                for(var docIndex = 0; docIndex < RemoteDom.domUtilities.attachedAttrModifiedDocs.length; docIndex++) {
                    var docInfo = RemoteDom.domUtilities.attachedAttrModifiedDocs[docIndex];
                    if(docInfo.doc === root) {
                        nodeToAddCallbackTo.onAttributeModified = docInfo.callback;
                        return false;
                    }
                }
                if(RemoteDom.remoteCode.scriptExecutionSupported) {
                    var onModified = function (e) {
                        var parentElement = e.target.parentNode;
                        if(!parentElement) {
                            return;
                        }
                        RemoteDom.domUtilities.getMutationManager().fireAttributeModified(e.target, e.attrName, e.newValue, e.attrChange, e.attrName === "style" ? styleUtilities.styleAttrModified.bind(styleUtilities) : null);
                    };
                    var onModifiedSafe = Common.RemoteHelpers.addSafeListener(defaultView, root, "DOMAttrModified", onModified, true);
                    RemoteDom.domUtilities.attachedAttrModifiedDocs.push({
                        doc: root,
                        handler: onModifiedSafe
                    });
                }
                return true;
            },
            setupTreeModifiedEvent: function domExplorer$messageHandlers$setupTreeModifiedEvent(callback) {
                RemoteDom.domUtilities.getMutationManager().treeModifiedCallback = callback;
            },
            setupAttributeModifiedEvent: function domExplorer$messageHandlers$setupAttributeModifiedEvent(callback) {
                RemoteDom.domUtilities.getMutationManager().attributeModifiedCallback = callback;
            },
            addTreeModifiedEvent: function domExplorer$messageHandlers$addTreeModifiedEvent(uid) {
                var nodeToAddCallbackTo = htmlTreeHelpers.mapping[uid];
                if(!nodeToAddCallbackTo || !htmlTreeHelpers.isElementAccessible(nodeToAddCallbackTo.ele)) {
                    return false;
                }
                nodeToAddCallbackTo.listenForTreeModified = true;
                if(!htmlTreeHelpers.isElementAccessible(nodeToAddCallbackTo.ele.ownerDocument)) {
                    return false;
                }
                var root = nodeToAddCallbackTo.ele.ownerDocument;
                for(var docIndex = 0; docIndex < RemoteDom.domUtilities.attachedDomModifiedDocs.length; docIndex++) {
                    var docInfo = RemoteDom.domUtilities.attachedDomModifiedDocs[docIndex];
                    if(docInfo.doc === root) {
                        return false;
                    }
                }
                var deferModifiedList = [];
                var deferModifiedTimeoutFlag = false;
                var onModified = function domExplorer$messageHandlers$addTreeModifiedEvent$onModified(e) {
                    function addFirstChild(mappedNode, mappedChild) {
                        mappedNode.childrenNodes = [
                            mappedChild
                        ];
                        var mapping = htmlTreeHelpers.mapping;
                        var entry = mapping[mappedChild.uid];
                        if(entry && entry.ele && entry.ele.nodeName === "#text") {
                            var textContent = Common.RemoteHelpers.getTextContent(entry.ele);
                            if(!String.prototype.match.call(textContent, /\n/g) && textContent.length < htmlTreeHelpers.maxInlineLength) {
                                mappedNode.mapped.hasChildren = false;
                                mappedNode.mapped.text = textContent;
                            } else {
                                mappedNode.mapped.hasChildren = true;
                            }
                        }
                    }
                    function findMappedNodeByElement(element) {
                        var uidString = RemoteDom.remoteCode.getUidOrNull(element);
                        return uidString && htmlTreeHelpers.mapping[uidString];
                    }
                    function removeElementFromMappedNode(mappedNode, element) {
                        if(mappedNode.mapped && mappedNode.mapped.hasChildren && !mappedNode.childrenNodes) {
                            mappedNode.childrenNodes = [
                                {
                                    uid: "expandMe"
                                }
                            ];
                        }
                        if(mappedNode.childrenNodes) {
                            if(mappedNode.childrenNodes.length === 1 && mappedNode.childrenNodes[0].uid === "expandMe") {
                                if(mappedNode.ele.childNodes.length === 0 || mappedNode.ele.children && mappedNode.ele.children.length === 1 && (mappedNode.ele.children[0]).uniqueID === (element).uniqueID) {
                                    mappedNode.childrenNodes = [];
                                }
                            } else {
                                var mapping = htmlTreeHelpers.mapping;
                                for(var i = 0; i < mappedNode.childrenNodes.length; i++) {
                                    var childUid = mappedNode.childrenNodes[i].uid;
                                    var childNode = mapping[childUid];
                                    if(childNode && mapping[childUid].ele === element) {
                                        htmlTreeHelpers.deleteMappedNode(childUid);
                                        mappedNode.childrenNodes.splice(i, 1);
                                        break;
                                    }
                                }
                            }
                            mappedNode.mapped.hasChildren = (mappedNode.childrenNodes && mappedNode.childrenNodes.length > 0);
                        } else if(element.nodeName === "#text") {
                            delete mappedNode.mapped.text;
                        }
                    }
                    function synchronizeMappedNodeChildren(mappedNode) {
                        var e = mappedNode.ele;
                        var children = e.childNodes;
                        var i;
                        var end;
                        var mappedNodeChildrenMap = {
                        };
                        if(mappedNode.childrenNodes) {
                            for(i = 0 , end = mappedNode.childrenNodes.length; i < end; i++) {
                                var uid = mappedNode.childrenNodes[i].uid;
                                mappedNodeChildrenMap[uid] = true;
                            }
                        }
                        var newChildren = [];
                        for(i = 0 , end = children.length; i < end; i++) {
                            var child = children[i];
                            var childUid = RemoteDom.remoteCode.getUidOrNull(child);
                            var found = childUid && mappedNodeChildrenMap[childUid];
                            if(!found) {
                                newChildren.push(child);
                            }
                        }
                        for(i = 0 , end = newChildren.length; i < end; i++) {
                            if(mappedNode.isExpanded) {
                                addElementToMappedNode(mappedNode, newChildren[i]);
                            } else {
                                addElementToNonExpandedMappedNode(mappedNode, newChildren[i]);
                            }
                        }
                        return newChildren.length > 0;
                    }
                    function synchronizeMappedNodeChildrenFn() {
                        deferModifiedTimeoutFlag = false;
                        for(var i = 0, end = deferModifiedList.length; i < end; i++) {
                            var mappedNode = deferModifiedList[i].mappedNode;
                            if(synchronizeMappedNodeChildren(mappedNode)) {
                                var uid = deferModifiedList[i].uid;
                                RemoteDom.domUtilities.getMutationManager().fireTreeModified(mappedNode, uid);
                            }
                        }
                        deferModifiedList = [];
                    }
                    function deferSynchronizeMappedNodeChildren(mappedNode, uid) {
                        deferModifiedList.push({
                            mappedNode: mappedNode,
                            uid: uid
                        });
                        if(!deferModifiedTimeoutFlag) {
                            try  {
                                deferModifiedTimeoutFlag = true;
                                diagnostics.setTimeout(synchronizeMappedNodeChildrenFn, 0);
                            } catch (ex) {
                                Common.RemoteHelpers.encounteredException(ex);
                            }
                        }
                    }
                    function removeMappedNodeAndDescendants(node) {
                        if(node.hasChildNodes) {
                            for(var i = 0; i < node.childNodes.length; i++) {
                                var childNode = node.childNodes[i];
                                removeMappedNodeAndDescendants(childNode);
                            }
                        }
                        var uid = RemoteDom.remoteCode.getUidOrNull(node);
                        if(uid) {
                            var map = htmlTreeHelpers.mapping;
                            delete map[uid];
                        }
                    }
                    function addElementToMappedNode(mappedNode, element) {
                        var mappedChild = htmlTreeHelpers.createMappedNode(element, false);
                        if(mappedChild) {
                            if(!mappedNode.childrenNodes || mappedNode.childrenNodes.length === 0) {
                                addFirstChild(mappedNode, mappedChild);
                            } else {
                                var found = false;
                                var existingChildren = mappedNode.ele.childNodes;
                                var insertIndex = 0;
                                for(var nodeIndex = 0; nodeIndex < existingChildren.length; nodeIndex++ , insertIndex++) {
                                    var existingChild = existingChildren[nodeIndex];
                                    if(existingChild === element) {
                                        mappedNode.childrenNodes.splice(insertIndex, 0, mappedChild);
                                        found = true;
                                        break;
                                    } else if(existingChild.nodeName === "#text" && (typeof Common.RemoteHelpers.getTextContent(existingChild) === "string") && /^\s*$/.test(Common.RemoteHelpers.getTextContent(existingChild))) {
                                        insertIndex--;
                                    }
                                }
                                if(!found) {
                                    mappedNode.childrenNodes.push(mappedChild);
                                }
                            }
                        }
                    }
                    function addElementToNonExpandedMappedNode(mappedNode, element) {
                        var mappedChild = htmlTreeHelpers.createMappedNode(element, false);
                        if(mappedChild && (!mappedNode.childrenNodes || mappedNode.childrenNodes.length === 0) && !mappedNode.mapped.hasChildren) {
                            addFirstChild(mappedNode, mappedChild);
                        } else {
                            mappedNode.mapped.hasChildren = true;
                            mappedNode.childrenNodes = [
                                {
                                    uid: "expandMe"
                                }
                            ];
                        }
                    }
                    function removeTextElementIfAlreadyExistsInMapping(element) {
                        if(!element) {
                            return;
                        }
                        if(element.nodeName !== '#text') {
                            return;
                        }
                        var mappedNode = findMappedNodeByElement(element);
                        var parentUid = mappedNode && mappedNode.mapped && mappedNode.mapped.parentUid;
                        if(!parentUid) {
                            return;
                        }
                        var parentMappedNode = htmlTreeHelpers.mapping[parentUid];
                        if(!parentMappedNode) {
                            return;
                        }
                        removeElementFromMappedNode(parentMappedNode, element);
                        RemoteDom.domUtilities.getMutationManager().fireTreeModified(parentMappedNode, parentUid);
                    }
                    function workaroundReconciliation(element) {
                        if(!element || !element.childNodes || element.childNodes.length !== 1 || element.firstChild.nodeType !== element.firstChild.TEXT_NODE) {
                            return;
                        }
                        var mappedNode = findMappedNodeByElement(element);
                        if(!mappedNode.childrenNodes) {
                            return;
                        }
                        var children = mappedNode.childrenNodes.slice(0);
                        for(var i = 0, end = children.length; i < end; i++) {
                            var childUid = children[i].uid;
                            if(typeof childUid !== "string" || !childUid) {
                                continue;
                            }
                            var childMappedNode = htmlTreeHelpers.mapping[childUid];
                            if(childMappedNode && childMappedNode.ele !== element.firstChild) {
                                removeElementFromMappedNode(mappedNode, childMappedNode.ele);
                            }
                        }
                    }
                    var element = e.target;
                    if(!element) {
                        return;
                    }
                    var parentElement = e.target.parentNode;
                    if(!parentElement) {
                        var uid = RemoteDom.remoteCode.getUidOrNull(element);
                        if(uid && htmlTreeHelpers.mapping[uid]) {
                            htmlTreeHelpers.deleteMappedNode(uid);
                        }
                        return;
                    }
                    var parentMappedNode = findMappedNodeByElement(parentElement);
                    if(parentMappedNode) {
                        var parentUid = RemoteDom.remoteCode.getUidOrNull(parentElement);
                        if(e.type === "DOMNodeInserted" || e.type === "DOMCharacterDataModified") {
                            if(e.type === "DOMCharacterDataModified") {
                                workaroundReconciliation(e.target.parentNode);
                            }
                            if(e.target.nodeName === '#text') {
                                removeTextElementIfAlreadyExistsInMapping(e.target);
                            }
                            if(parentMappedNode.isExpanded) {
                                addElementToMappedNode(parentMappedNode, element);
                            } else {
                                addElementToNonExpandedMappedNode(parentMappedNode, element);
                            }
                        } else if(e.type === "DOMNodeRemoved") {
                            removeElementFromMappedNode(parentMappedNode, element);
                            removeMappedNodeAndDescendants(element);
                            deferSynchronizeMappedNodeChildren(parentMappedNode, parentUid);
                        }
                        RemoteDom.domUtilities.getMutationManager().fireTreeModified(parentMappedNode, parentUid);
                    }
                };
                var onUnload = function domExplorer$messageHandlers$addTreeModifiedEvent$onUnload(e) {
                    RemoteDom.remoteCode.editStack.reset();
                    var target = Common.RemoteHelpers.getEventTarget(e);
                    if(!target) {
                        return;
                    }
                    var iframeChain = RemoteDom.dom$messageHandlers.getIFrameChain(mainBrowser.document, target.document);
                    if(iframeChain.length > 0) {
                        var targetElement = iframeChain[0];
                        var mappedNode = null;
                        var uid = RemoteDom.remoteCode.getUidOrNull(targetElement);
                        if(uid) {
                            if(htmlTreeHelpers.mapping[uid] && htmlTreeHelpers.mapping[uid].ele === targetElement) {
                                mappedNode = htmlTreeHelpers.mapping[uid];
                            }
                        } else {
                            for(uid in htmlTreeHelpers.mapping) {
                                if(htmlTreeHelpers.mapping[uid].ele === targetElement) {
                                    mappedNode = htmlTreeHelpers.mapping[uid];
                                    break;
                                }
                            }
                        }
                        if(mappedNode) {
                            var removeEvent = {
                                type: "DOMNodeRemoved",
                                target: mappedNode.ele
                            };
                            onModified(removeEvent);
                        }
                    }
                };
                if(RemoteDom.remoteCode.scriptExecutionSupported) {
                    var root = nodeToAddCallbackTo.ele.ownerDocument;
                    var defaultView = Common.RemoteHelpers.getDefaultView(root);
                    var onModifiedSafe = Common.RemoteHelpers.addSafeListener(defaultView, root, "DOMNodeInserted", onModified, true);
                    Common.RemoteHelpers.addListener(root, "DOMNodeRemoved", onModifiedSafe, true);
                    Common.RemoteHelpers.addListener(root, "DOMCharacterDataModified", onModifiedSafe, true);
                    if(!RemoteDom.remoteCode.unloadSafe) {
                        RemoteDom.remoteCode.unloadSafe = Common.RemoteHelpers.addSafeListener(defaultView, defaultView, "unload", onUnload, true);
                    }
                    RemoteDom.domUtilities.attachedDomModifiedDocs.push({
                        doc: root,
                        handler: onModifiedSafe
                    });
                }
                return true;
            },
            getElementUid: function domExplorer$messageHandlers$getElementUid(element) {
                if(element) {
                    var uid = element['uniqueID'];
                    if(uid && htmlTreeHelpers.mapping[uid]) {
                        return uid;
                    }
                    uid = element['bpt-uid'];
                    if(uid && htmlTreeHelpers.mapping[uid]) {
                        return uid;
                    }
                }
                return null;
            },
            getWinningProperty: function domExplorer$messageHandlers$getWinningRule(propertyName) {
                var mappedProperty = styleUtilities.getWinningProperty(propertyName);
                return mappedProperty ? mappedProperty.appliedProperty.uid : "";
            },
            getCssClassesUsedInCurrentDocument: function domExplorer$messageHandlers$getCssClassesUsedInCurrentDocument(uid) {
                var docToSearch = mainBrowser.document;
                if(uid) {
                    var mappedNode = htmlTreeHelpers.mapping[uid];
                    if(mappedNode && mappedNode.ele && mappedNode.ele.ownerDocument) {
                        docToSearch = mappedNode.ele.ownerDocument;
                    }
                }
                return F12.DomExplorer.CssInformationExtractor.getCssClassesUsedInCurrentDocument(docToSearch);
            },
            getComputedStyles: function domExplorer$messageHandlers$getComputedStyles(uid) {
                var mappedNode = htmlTreeHelpers.mapping[uid];
                if(!mappedNode || !htmlTreeHelpers.isElementAccessible(mappedNode.ele)) {
                    return;
                }
                if(mappedNode.parentUid) {
                    mappedNode = htmlTreeHelpers.mapping[mappedNode.parentUid];
                    if(!mappedNode) {
                        return;
                    }
                }
                var element = mappedNode.ele;
                var computedStyles = styleUtilities.getComputedStyle(element);
                return [
                    computedStyles
                ];
            },
            arrayContains: function domExplorer$messageHandlers$arrayContains(array, value) {
                for(var i = 0; i < array.length; i++) {
                    if(array[i] === value) {
                        return true;
                    }
                }
                return false;
            },
            clearStyleCache: function domExplorer$messageHandlers$clearStyleCache() {
                styleUtilities.clearCache();
                RemoteDom.remoteCode.editStack.reset();
            },
            getStyles: function domExplorer$messageHandlers$getStyles(uid) {
                var mappedNode = htmlTreeHelpers.mapping[uid];
                if(!mappedNode || !htmlTreeHelpers.isElementAccessible(mappedNode.ele)) {
                    return;
                }
                if(mappedNode.parentUid) {
                    mappedNode = htmlTreeHelpers.mapping[mappedNode.parentUid];
                    if(!mappedNode) {
                        return;
                    }
                }
                return styleUtilities.refreshCurrentRules(mappedNode.ele);
            },
            EditStylePropertyEnable: function domExplorer$messageHandlers$EditStylePropertyEnable(propertyUid, enable) {
                var mappedProperty = styleUtilities.lookupMappedProperty(propertyUid);
                if(mappedProperty) {
                    var edit = new F12.RemoteDom.EditStylePropertyEnable(styleUtilities, mappedProperty, enable);
                    RemoteDom.remoteCode.editStack.performEdit(edit);
                }
            },
            deleteElement: function domExplorer$messageHandlers$deleteElement(uid) {
                var isStyle = false;
                if(uid.substr(0, 5) === "style") {
                    uid = uid.substr(5);
                    isStyle = true;
                }
                var mappedNode = htmlTreeHelpers.mapping[uid];
                if(!mappedNode || !htmlTreeHelpers.isElementAccessible(mappedNode.ele)) {
                    return false;
                }
                var edit = new F12.RemoteDom.DeleteElement(mappedNode.ele, isStyle);
                return RemoteDom.remoteCode.editStack.performEdit(edit);
            },
            addElement: function domExplorer$messageHandlers$addElement(parentUid, beforeUid, htmlText) {
                var parentNode = htmlTreeHelpers.mapping[parentUid];
                if(!parentNode || !htmlTreeHelpers.isElementAccessible(parentNode.ele)) {
                    return false;
                }
                var parentElement = parentNode.ele;
                var beforeElement = null;
                if(beforeUid) {
                    var beforeNode = htmlTreeHelpers.mapping[beforeUid];
                    if(!beforeNode || !htmlTreeHelpers.isElementAccessible(beforeNode.ele)) {
                        return false;
                    }
                    beforeElement = beforeNode.ele;
                }
                var edit = new F12.RemoteDom.AddElement(parentElement, beforeElement, htmlText);
                return RemoteDom.remoteCode.editStack.performEdit(edit);
            },
            replaceElement: function domExplorer$messageHandlers$replaceElement(parentUid, htmlText) {
                var parentNode = htmlTreeHelpers.mapping[parentUid];
                if(!parentNode || !htmlTreeHelpers.isElementAccessible(parentNode.ele)) {
                    return false;
                }
                var edit = new F12.RemoteDom.ReplaceElement(parentNode.ele, htmlText);
                return RemoteDom.remoteCode.editStack.performEdit(edit);
            },
            editStylePropertyValue: function domExplorer$messageHandlers$editStylePropertyValue(propertyUid, newValue, isImportant) {
                var mappedProperty = styleUtilities.lookupMappedProperty(propertyUid);
                if(mappedProperty) {
                    var edit = new F12.RemoteDom.EditStylePropertyValue(styleUtilities, mappedProperty, newValue, isImportant);
                    RemoteDom.remoteCode.editStack.performEdit(edit);
                    return edit.result;
                }
            },
            editStylePropertyName: function domExplorer$messageHandlers$editStylePropertyValue(propertyUid, newName) {
                var mappedProperty = styleUtilities.lookupMappedProperty(propertyUid);
                if(mappedProperty) {
                    var edit = new F12.RemoteDom.EditStylePropertyName(styleUtilities, mappedProperty, newName);
                    RemoteDom.remoteCode.editStack.performEdit(edit);
                    return edit.result;
                }
            },
            removeStyleProperty: function domExplorer$messageHandlers$removeStyleProperty(propertyUid) {
                var mappedProperty = styleUtilities.lookupMappedProperty(propertyUid);
                if(mappedProperty) {
                    var edit = new F12.RemoteDom.EditStylePropertyRemove(styleUtilities, mappedProperty);
                    return RemoteDom.remoteCode.editStack.performEdit(edit);
                }
            },
            clearCurrentEventProxy: function domExplorer$messageHandlers$clearCurrentEventProxy() {
                RemoteDom.domUtilities.removeAllCurrentEventProxyListeners();
                RemoteDom.domUtilities.currentEventProxy = null;
            },
            collectEvents: function domExplorer$messageHandlers$collectEvents(uid, handlersRetrievedCallback, handlerAddedCallback, handlerRemovedCallback) {
                var mappedNode = htmlTreeHelpers.mapping[uid];
                if(!mappedNode || !htmlTreeHelpers.isElementAccessible(mappedNode.ele)) {
                    return;
                }
                var mappedElement = mappedNode.ele;
                RemoteDom.domUtilities.removeAllCurrentEventProxyListeners();
                RemoteDom.domUtilities.currentEventProxy = dom.getElementEventHelper(mappedElement);
                if(!RemoteDom.domUtilities.currentEventProxy) {
                    return;
                }
                RemoteDom.domUtilities.currentEventProxy = dom.getElementEventHelper(mappedElement);
                var addedCallback = function (a) {
                    RemoteDom.dom$messageHandlers.onAdded(handlerAddedCallback, a);
                };
                var removedCallback = function (a) {
                    RemoteDom.dom$messageHandlers.onRemoved(handlerRemovedCallback, a);
                };
                Common.RemoteHelpers.addListener(RemoteDom.domUtilities.currentEventProxy, "listenerAdded", addedCallback);
                Common.RemoteHelpers.addListener(RemoteDom.domUtilities.currentEventProxy, "listenerRemoved", removedCallback);
                if(!RemoteDom.domUtilities.currentEventProxyListeners) {
                    RemoteDom.domUtilities.currentEventProxyListeners = [];
                }
                RemoteDom.domUtilities.currentEventProxyListeners.push({
                    name: "listenerAdded",
                    callback: addedCallback
                });
                RemoteDom.domUtilities.currentEventProxyListeners.push({
                    name: "listenerRemoved",
                    callback: removedCallback
                });
                var listeners = RemoteDom.domUtilities.currentEventProxy.getEventHandlers();
                handlersRetrievedCallback(listeners);
            },
            onAdded: function (handlerAddedCallback, a) {
                handlerAddedCallback(a.listener);
            },
            onRemoved: function (handlerRemovedCallback, a) {
                handlerRemovedCallback(a.listener);
            },
            getDocumentMode: function domExplorer$messageHandlers$getDocumentMode() {
                return Common.RemoteHelpers.getDocumentMode();
            },
            getHTMLString: function domExplorer$messageHandlers$getHTMLString(uid, getInnerHTML) {
                var style = false;
                if(uid.substr(0, 5) === "style") {
                    uid = uid.substr(5);
                    style = true;
                }
                var mappedNode = htmlTreeHelpers.mapping[uid];
                if(!mappedNode || !htmlTreeHelpers.isElementAccessible(mappedNode.ele)) {
                    return;
                }
                if(style) {
                    if(mappedNode.ele.nodeName === "STYLE") {
                        return mappedNode.ele.styleSheet ? mappedNode.ele.styleSheet.cssText : Common.RemoteHelpers.getTextContent(mappedNode.ele);
                    }
                }
                var element = mappedNode.ele;
                if(!element.tagName) {
                    if(element.nodeType === element.DOCUMENT_TYPE_NODE) {
                        return Common.RemoteHelpers.getDocumentTypeNodeText(element);
                    }
                    if(element.text) {
                        return element.text;
                    }
                    var textContent = Common.RemoteHelpers.getTextContent(element);
                    if(textContent) {
                        return textContent;
                    }
                    return;
                }
                var resultHtml;
                if(getInnerHTML) {
                    resultHtml = dom.getElementInnerHTML(mappedNode.ele);
                } else {
                    resultHtml = dom.getElementOuterHTML(mappedNode.ele);
                }
                return resultHtml;
            },
            setKeyBindCallbacks: function domExplorer$messageHandlers$setKeyBindCallbacks(onVSFocusCallback, startSelectElementByClickCallback, stopSelectElementByClickCallback, expandToSelectedItemCallback) {
                RemoteDom.remoteCode.vsFocusCallback = onVSFocusCallback;
                RemoteDom.remoteCode.startSelectElementByClickCallback = startSelectElementByClickCallback;
                RemoteDom.remoteCode.stopSelectElementByClickCallback = stopSelectElementByClickCallback;
                RemoteDom.remoteCode.expandToSelectedItemCallback = expandToSelectedItemCallback;
            },
            allowProcessToTakeForeground: function domExplorer$messageHandlers$allowProcessToTakeForeground() {
                try  {
                    (external).allowProcessToTakeForeground();
                } catch (e) {
                }
            },
            getHWND: function domExplorer$messageHandlers$getHWND() {
                return toolUI.getHWND();
            },
            takeForeground: function domExplorer$messageHandlers$takeForeground() {
                try  {
                    (external).takeForeground();
                    return true;
                } catch (e) {
                    return false;
                }
            },
            editStyleRuleAdd: function domExplorer$messageHandlers$editStyleRuleAdd(selectorText, propertyName, propertyValue, isImportant) {
                var edit = new F12.RemoteDom.EditStyleRuleAdd(styleUtilities, selectorText, propertyName, propertyValue, isImportant);
                RemoteDom.remoteCode.editStack.performEdit(edit);
                return edit.result;
            },
            editStylePropertyAdd: function domExplorer$messageHandlers$editStylePropertyAdd(ruleUid, propertyName, propertyValue, isImportant, beforeUid) {
                var mappedRule = styleUtilities.lookupMappedRule(ruleUid);
                if(mappedRule) {
                    var edit = new F12.RemoteDom.EditStylePropertyAdd(styleUtilities, mappedRule, propertyName, propertyValue, isImportant, beforeUid);
                    if(RemoteDom.remoteCode.editStack.performEdit(edit)) {
                        return edit.result;
                    }
                }
            },
            EditStyleRuleSelector: function domExplorer$messageHandler$editRuleSelector(ruleUid, selector) {
                var mappedRule = styleUtilities.lookupMappedRule(ruleUid);
                if(mappedRule) {
                    var edit = new F12.RemoteDom.EditStyleRuleSelector(styleUtilities, mappedRule, selector);
                    if(RemoteDom.remoteCode.editStack.performEdit(edit)) {
                        return edit.result;
                    }
                }
            },
            storeElementForConsole: function domExplorer$messageHandlers$storeElementForConsole(uid) {
                var mappedNode = htmlTreeHelpers.mapping[uid];
                if(!mappedNode || !htmlTreeHelpers.isElementAccessible(mappedNode.ele)) {
                    return;
                }
                if(mappedNode.ele.ownerDocument === mainBrowser.document) {
                    var elements = Common.RemoteHelpers.getDefaultView(mainBrowser.document)['__BROWSERTOOLS_DOMEXPLORER_STORED_ELEMENTS'];
                    if(!elements) {
                        elements = Common.RemoteHelpers.getDefaultView(mainBrowser.document)['__BROWSERTOOLS_DOMEXPLORER_STORED_ELEMENTS'] = new (mainBrowser.document.parentWindow).Array();
                    }
                    elements.splice(0, 0, mappedNode.ele);
                    if(elements.length > 5) {
                        elements.pop();
                    }
                }
            },
            selectElementFromConsole: function domExplorer$messageHandlers$selectElementFromConsole(element) {
                if(element && element.ownerDocument) {
                    var view = Common.RemoteHelpers.getDefaultView(element.ownerDocument);
                    if(view && Common.RemoteHelpers.isElement(view, element)) {
                        RemoteDom.domUtilities.selectElementLastSelected = element;
                        RemoteDom.remoteCode.expandToSelectedItemCallback();
                        return;
                    }
                }
                var win = Common.RemoteHelpers.getDefaultView(mainBrowser.document);
                win.console.error("ConsoleSelectError");
            },
            reparent: function domExplorer$messageHandlers$reparent(moveThisUid, byThisUid, reparentAction) {
                var mappedMoveThisNode = htmlTreeHelpers.mapping[moveThisUid];
                if(!mappedMoveThisNode || !htmlTreeHelpers.isElementAccessible(mappedMoveThisNode.ele)) {
                    return;
                }
                var mappedByThisNode = htmlTreeHelpers.mapping[byThisUid];
                if(!mappedByThisNode || !htmlTreeHelpers.isElementAccessible(mappedByThisNode.ele)) {
                    return;
                }
                var moveThisElement = mappedMoveThisNode.ele;
                var byThisElement = mappedByThisNode.ele;
                var edit = new F12.RemoteDom.ReparentEdit(moveThisElement, byThisElement, reparentAction);
                return RemoteDom.remoteCode.editStack.performEdit(edit);
            },
            copyElementWithStyle: function domExplorer$copyElementWithStyle(uid) {
                var mappedNode = htmlTreeHelpers.mapping[uid];
                if(!mappedNode || !htmlTreeHelpers.isElementAccessible(mappedNode.ele)) {
                    return;
                }
                var elementThatMightBeTheBody = mappedNode.ele;
                while(elementThatMightBeTheBody) {
                    if(elementThatMightBeTheBody.tagName === "BODY") {
                        return styleUtilities.copyElementWithStyle(mappedNode.ele);
                    }
                    elementThatMightBeTheBody = elementThatMightBeTheBody.parentElement;
                }
                return;
            }
        };
        var styleUtilities = new RemoteDom.StyleUtilities(RemoteDom.dom$messageHandlers, F12.RemoteDom.domUtilities);
    })(F12.RemoteDom || (F12.RemoteDom = {}));
    var RemoteDom = F12.RemoteDom;
})(F12 || (F12 = {}));
//@ sourceMappingURL=remote.js.map

// SIG // Begin signature block
// SIG // MIIamwYJKoZIhvcNAQcCoIIajDCCGogCAQExCzAJBgUr
// SIG // DgMCGgUAMGcGCisGAQQBgjcCAQSgWTBXMDIGCisGAQQB
// SIG // gjcCAR4wJAIBAQQQEODJBs441BGiowAQS9NQkAIBAAIB
// SIG // AAIBAAIBAAIBADAhMAkGBSsOAwIaBQAEFBeBD6/juwPK
// SIG // R1T350jJjce37JtVoIIVgjCCBMMwggOroAMCAQICEzMA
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
// SIG // BgEEAYI3AgEVMCMGCSqGSIb3DQEJBDEWBBRQIBLAzdwR
// SIG // 3jL5ADAXgiXK+4WRRzA+BgorBgEEAYI3AgEMMTAwLqAU
// SIG // gBIAcgBlAG0AbwB0AGUALgBqAHOhFoAUaHR0cDovL21p
// SIG // Y3Jvc29mdC5jb20wDQYJKoZIhvcNAQEBBQAEggEAyv5y
// SIG // hQfGJFs9JcXT46LFRVAjtlTdGUu8snXKHeDd+Wt/TeMT
// SIG // 0cuk6pbKESbkIc2Jx/xmatzjf3S3tofoOlhvyjwALqr/
// SIG // Js/lbQGSNG3m+IFhcC38LJmXKdTeG5FhSv9ZRzI4hFu+
// SIG // KuJiK9DR2iDJj3WiU8D0QTvojpDPcpQvKTnxlfzY5wq6
// SIG // YhX1rqA8f3rQPodYms8i79fTDXconoINoYsOm9mzOfEE
// SIG // Y1shytk4gxzkhRcGj10ePOwJKXSwlDL0QWgPFp+p4DsZ
// SIG // +O/QGe1gXbOuNSwx31rt1VKwEH9Lz12aaoQ3TpZHcGow
// SIG // GfqvPDFsmCr6+4GDw/lrIul3aLrJG6GCAigwggIkBgkq
// SIG // hkiG9w0BCQYxggIVMIICEQIBATCBjjB3MQswCQYDVQQG
// SIG // EwJVUzETMBEGA1UECBMKV2FzaGluZ3RvbjEQMA4GA1UE
// SIG // BxMHUmVkbW9uZDEeMBwGA1UEChMVTWljcm9zb2Z0IENv
// SIG // cnBvcmF0aW9uMSEwHwYDVQQDExhNaWNyb3NvZnQgVGlt
// SIG // ZS1TdGFtcCBQQ0ECEzMAAAA0JDFAyaDBeY0AAAAAADQw
// SIG // CQYFKw4DAhoFAKBdMBgGCSqGSIb3DQEJAzELBgkqhkiG
// SIG // 9w0BBwEwHAYJKoZIhvcNAQkFMQ8XDTEzMTAwNTA4NTEy
// SIG // N1owIwYJKoZIhvcNAQkEMRYEFEJdhKt70Uodtl+5CRn6
// SIG // Lia5UUILMA0GCSqGSIb3DQEBBQUABIIBADSfM7p0t/zu
// SIG // AbqBD4rNQfOkiWGawYlPLHcffTiNZyqKK/4L+A4vvMWO
// SIG // UECYp6WT2Em1UkU8xyUkwvXomd/sfHgzuObgu8Sghw36
// SIG // pdDliTQpNDKeryKOH7uBecZLuTgCm7UXbichhrkp5tVJ
// SIG // sjQMqf5if2ZwMHbmr/qY7KBTmRuyhBj7v99/iBbDXT03
// SIG // N3BXKPQK2QtH3Gqi90u51cG69aMr3L41G1cOGTa/0PWW
// SIG // +9vOJdHZ7kwQlg1Gap0OMMlIM7EKco5b24nIFoi1prfn
// SIG // ZAvbm44zaiam2MTr+VzK1GHtWYcJ6wFzpbvRp8zzDEqu
// SIG // Wxv/2fQF5YDxMSvk7SeoaUU=
// SIG // End signature block
