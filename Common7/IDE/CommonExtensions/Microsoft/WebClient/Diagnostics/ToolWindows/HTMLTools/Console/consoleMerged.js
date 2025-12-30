//
// Copyright (C) Microsoft. All rights reserved.
//
// consoleIntellisenseProvider.ts
var __extends = this.__extends || function (d, b) {
    function __() { this.constructor = d; }
    __.prototype = b.prototype;
    d.prototype = new __();
};
var F12;
(function (F12) {
    "use strict";
    (function (Tools) {
        (function (Console) {
            var ConsoleIntellisenseProvider = (function (_super) {
                __extends(ConsoleIntellisenseProvider, _super);
                function ConsoleIntellisenseProvider(proxy, toolTraceWriter) {
                                _super.call(this);
                    this._proxy = proxy;
                    this._traceWriter = toolTraceWriter.traceWriter;
                }
                ConsoleIntellisenseProvider._nextId = 0;
                Object.defineProperty(ConsoleIntellisenseProvider.prototype, "traceWriter", {
                    get: function () {
                        return this._traceWriter;
                    },
                    enumerable: true,
                    configurable: true
                });
                ConsoleIntellisenseProvider.prototype.getDefaultExpression = function (caretPosition) {
                    return {
                        text: "window.",
                        offset: caretPosition
                    };
                };
                ConsoleIntellisenseProvider.prototype.getIntellisenseChoices = function (searchExpression, completeCallback, cancelToken) {
                    var _this = this;
                    if(!this._proxy.atBreakpointInWorker) {
                        var remoteCallback = function (results) {
                            _this.fireGetIntellisenseItemsEndEvent();
                            if(!cancelToken.isCanceled) {
                                var choices = [];
                                if(results && results.choices) {
                                    for(var i = 0; i < results.choices.length; ++i) {
                                        choices.push(new Common.Intellisense.IntellisenseChoice(results.choices[i].name, results.choices[i].info));
                                    }
                                }
                                completeCallback(choices);
                            }
                        };
                        this.fireGetIntellisenseItemsStartEvent();
                        if(this._proxy.atBreakpoint) {
                            this._proxy.executeBreakModeCommand("performBreakmodeIntellisense", ConsoleIntellisenseProvider.getNextId(), searchExpression, remoteCallback, ConsoleIntellisenseProvider.createInvoker);
                        } else {
                            this._proxy.callRemote("getIntellisenseItemsForExpression", [
                                searchExpression
                            ], remoteCallback);
                        }
                    }
                };
                ConsoleIntellisenseProvider.createInvoker = function createInvoker(id, searchExpression, isWorker) {
                    var invoker = '__BROWSERTOOLS_CONSOLE.performBreakmodeIntellisense("' + id + '", "' + searchExpression + '", window)';
                    return invoker;
                };
                ConsoleIntellisenseProvider.getNextId = function getNextId() {
                    return ConsoleIntellisenseProvider._nextId++;
                };
                ConsoleIntellisenseProvider.prototype.fireGetCurrentExpressionStartEvent = function () {
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Intellisense_Provider_Get_Expression_Start);
                };
                ConsoleIntellisenseProvider.prototype.fireGetCurrentExpressionEndEvent = function () {
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Intellisense_Provider_Get_Expression_Stop);
                };
                ConsoleIntellisenseProvider.prototype.fireUpdateIntellisenseStartEvent = function () {
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Intellisense_Provider_Update_Start);
                };
                ConsoleIntellisenseProvider.prototype.fireUpdateIntellisenseEndEvent = function () {
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Intellisense_Provider_Update_Stop);
                };
                ConsoleIntellisenseProvider.prototype.fireGetIntellisenseItemsStartEvent = function () {
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Intellisense_Provider_Get_Items_Start);
                };
                ConsoleIntellisenseProvider.prototype.fireGetIntellisenseItemsEndEvent = function () {
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Intellisense_Provider_Get_Items_Stop);
                };
                return ConsoleIntellisenseProvider;
            })(Common.Intellisense.IntellisenseProviderBase);
            Console.ConsoleIntellisenseProvider = ConsoleIntellisenseProvider;            
        })(Tools.Console || (Tools.Console = {}));
        var Console = Tools.Console;
    })(F12.Tools || (F12.Tools = {}));
    var Tools = F12.Tools;
})(F12 || (F12 = {}));
//@ sourceMappingURL=consoleIntellisenseProvider.js.map

// inputcontrol.ts
var F12;
(function (F12) {
    "use strict";
    (function (Tools) {
        (function (Console) {
            (function (Controls) {
                var InputControl = (function () {
                    function InputControl(executeCallback, intellisenseContext, resizeListViewCommand) {
                        this._executeCallback = executeCallback;
                        this._intellisenseContext = intellisenseContext;
                        this._resizeListView = resizeListViewCommand;
                        this._commandItems = [];
                        this._commandIndex = -1;
                        this._isSingleLineMode = true;
                        this._savedSelectionValid = false;
                        this.initialize();
                    }
                    InputControl._minMultiLineConsolePaneSize = 30;
                    InputControl._defaultMultiLineConsolePaneSize = 80;
                    InputControl._minPaneSize = 25;
                    InputControl._consoleAreaOffset = 10;
                    InputControl.prototype.initialize = function () {
                        var _this = this;
                        this._mainContainer = document.getElementById("mainContainer");
                        this._toolbar = document.getElementById("toolbar");
                        this._outputPanelElement = document.getElementById("outputArea");
                        this._inputPanelElement = document.getElementById("inputArea");
                        this._dividerElement = document.getElementById("inputSplitter");
                        this._singleInputElement = document.getElementById("input-singleLine");
                        this._multiInputElement = document.getElementById("input-multiLine");
                        this._multiInputContainerElement = document.getElementById("inputMultilineContainer");
                        this._executeButton = document.getElementById("executeButton");
                        this._toggleButton = document.getElementById("toggleButton");
                        this._clearInputButton = document.getElementById("clearInputButton");
                        this.attachButtonEvents(this._executeButton, function () {
                            return _this.executeButtonPressed();
                        });
                        this.attachButtonEvents(this._toggleButton, function () {
                            return _this.toggleLineMode();
                        });
                        this.attachButtonEvents(this._clearInputButton, function () {
                            return _this.clearInput();
                        });
                        this._singleInputElement.addEventListener("keydown", function (e) {
                            return _this.onInputKeyDown(e);
                        });
                        this._multiInputElement.addEventListener("keydown", function (e) {
                            return _this.onInputKeyDown(e);
                        });
                        this._multiInputElement.addEventListener("blur", function (e) {
                            return _this.multiOnBlur(e);
                        });
                        this._multiInputElement.addEventListener("focus", function (e) {
                            return _this.multiOnFocus(e);
                        });
                        this._dividerElement.addEventListener("mousedown", function (e) {
                            return _this.onDividerMouseDown(e);
                        });
                        this._clearInputButton.title = toolwindowHelpers.loadString("ConsoleClearInputButtonTooltip");
                        this._singleInputElement.title = toolwindowHelpers.loadString("ConsoleInputTooltip");
                        this._multiInputElement.title = toolwindowHelpers.loadString("ConsoleInputTooltip");
                        this._isSingleLineMode = !this._isSingleLineMode;
                        this.toggleLineMode();
                        this._multiInputElement.addEventListener("contextmenu", function (e) {
                            return _this.handleContextMenu(e);
                        });
                        this._singleInputElement.addEventListener("contextmenu", function (e) {
                            return _this.handleContextMenu(e);
                        });
                        if(Plugin.F12) {
                            Plugin.F12.addEventListener("keydown", function (e) {
                                if(e.keyCode === Common.KeyCodes.I && e.ctrlKey && e.altKey && !e.shiftKey) {
                                    if(_this._isSingleLineMode) {
                                        _this._singleInputElement.focus();
                                    } else {
                                        _this._multiInputElement.focus();
                                    }
                                }
                            });
                        }
                    };
                    InputControl.prototype.enable = function () {
                        this._inputPanelElement.style.display = 'block';
                    };
                    InputControl.prototype.disable = function () {
                        this._inputPanelElement.style.display = 'none';
                    };
                    InputControl.prototype.attachButtonEvents = function (button, callback) {
                        button.addEventListener("click", function (e) {
                            callback();
                        });
                        button.addEventListener("keydown", function (e) {
                            if(e.keyCode === Common.KeyCodes.ENTER || e.keyCode === Common.KeyCodes.SPACE) {
                                callback();
                                e.preventDefault();
                            }
                        });
                    };
                    InputControl.prototype.onDividerMouseDown = function (e) {
                        var _this = this;
                        var startY = e.clientY;
                        var startHeight = this._inputPanelElement.clientHeight;
                        var maxHeight = this._mainContainer.clientHeight - this._toolbar.clientHeight;
                        var mouseMoveHandler, mouseUpHandler;
                        mouseMoveHandler = function (e) {
                            _this.setPaneHeight(Math.min(maxHeight, startHeight + startY - e.clientY));
                        };
                        mouseUpHandler = function (e) {
                            document.removeEventListener("mousemove", mouseMoveHandler);
                            document.removeEventListener("mouseup", mouseUpHandler);
                        };
                        document.addEventListener("mousemove", mouseMoveHandler);
                        document.addEventListener("mouseup", mouseUpHandler);
                    };
                    InputControl.prototype.onInputKeyDown = function (e) {
                        if(this._intellisenseContext.intellisenseMenu.isOpen && (this._intellisenseContext.intellisenseMenu.hasSelection || e.keyCode !== Common.KeyCodes.ENTER)) {
                            return true;
                        }
                        var shiftKey = event.shiftKey && !event.ctrlKey && !event.altKey;
                        if(event.keyCode === Common.KeyCodes.F10 && shiftKey) {
                            this.showContextMenu(0, 0);
                            e.stopImmediatePropagation();
                            e.preventDefault();
                            return false;
                        }
                        if(e.target === this._singleInputElement) {
                            var inputText = this._singleInputElement.value;
                            if(this._commandItems.length > 0 && e.keyCode === Common.KeyCodes.ARROW_UP) {
                                this._commandIndex = this._commandIndex < (this._commandItems.length - 1) ? this._commandIndex : this._commandItems.length - 1;
                                while(this._commandIndex >= 0 && this._commandItems[this._commandIndex] === inputText) {
                                    this._commandIndex--;
                                }
                                this._intellisenseContext.uninitialize();
                                this.setSingleLineInputElementText(this._commandItems[this._commandIndex >= 0 ? this._commandIndex : 0]);
                                this._singleInputElement.focus();
                                if(this._commandIndex < 0) {
                                    this._singleInputElement.setSelectionRange(0, 0);
                                }
                                this._intellisenseContext.initialize(this._singleInputElement);
                            } else if(this._commandItems.length > 0 && e.keyCode === Common.KeyCodes.ARROW_DOWN) {
                                var navigateToNextCommand = this._commandIndex >= 0;
                                this._commandIndex = this._commandIndex < 0 ? 0 : this._commandIndex;
                                while(this._commandIndex < this._commandItems.length && this._commandItems[this._commandIndex] === inputText && navigateToNextCommand) {
                                    this._commandIndex++;
                                }
                                this._intellisenseContext.uninitialize();
                                inputText = this._commandIndex < this._commandItems.length ? this._commandItems[this._commandIndex] : "";
                                this.setSingleLineInputElementText(inputText);
                                this._singleInputElement.focus();
                                this._intellisenseContext.initialize(this._singleInputElement);
                            } else if(e.keyCode === Common.KeyCodes.M && e.ctrlKey && e.altKey) {
                                this.toggleLineMode();
                                e.preventDefault();
                                return false;
                            } else if(e.keyCode === Common.KeyCodes.ENTER && !e.shiftKey) {
                                this._intellisenseContext.uninitialize();
                                this.executeCommand();
                                this._intellisenseContext.initialize(this._singleInputElement);
                            } else if(e.keyCode === Common.KeyCodes.ENTER && e.shiftKey) {
                                var start = this._singleInputElement.selectionStart;
                                var end = this._singleInputElement.selectionEnd;
                                this.toggleLineMode();
                                this._multiInputElement.setSelectionRange(start, end);
                            } else if(!this._intellisenseContext.intellisenseMenu.isOpen && e.keyCode === Common.KeyCodes.ESCAPE) {
                                this.setSingleLineInputElementText("");
                                e.preventDefault();
                                e.stopPropagation();
                                return false;
                            } else if(e.keyCode === Common.KeyCodes.V && e.ctrlKey && !e.shiftKey && !e.altKey) {
                                var pasteText = clipboardData.getData("Text");
                                if(pasteText && pasteText.indexOf("\n") >= 0) {
                                    var start = this._singleInputElement.selectionStart;
                                    var end = this._singleInputElement.selectionEnd;
                                    this.switchToMultiLineConsole();
                                    this._intellisenseContext.uninitialize();
                                    this.updateInputElementTextRange(start, end, pasteText);
                                    this._intellisenseContext.initialize(this._multiInputElement);
                                    e.preventDefault();
                                    e.stopPropagation();
                                    return false;
                                }
                                return true;
                            }
                        } else {
                            var inputText = this._multiInputElement.value;
                            if(e.keyCode === Common.KeyCodes.TAB && !e.shiftKey && !e.altKey && !e.ctrlKey) {
                                this._intellisenseContext.uninitialize();
                                var start = this._multiInputElement.selectionStart;
                                var end = this._multiInputElement.selectionEnd;
                                this.updateInputElementTextRange(start, end, "\t");
                                this._multiInputElement.setSelectionRange(start + 1, start + 1);
                                this._intellisenseContext.initialize(this._multiInputElement);
                                e.preventDefault();
                                return false;
                            } else if(e.keyCode === Common.KeyCodes.ENTER && e.ctrlKey) {
                                this._intellisenseContext.intellisenseMenu.isOpen = false;
                                this.executeCommand();
                            } else if(e.keyCode === Common.KeyCodes.M && e.ctrlKey && e.altKey) {
                                this.toggleLineMode();
                                e.preventDefault();
                                return false;
                            } else if(!this._intellisenseContext.intellisenseMenu.isOpen && e.keyCode === Common.KeyCodes.ESCAPE) {
                                this.setMultiLineInputElementText("");
                                e.preventDefault();
                                e.stopPropagation();
                                return false;
                            }
                        }
                        return true;
                    };
                    InputControl.prototype.multiOnBlur = function (e) {
                        this._savedSelectionEnd = this._multiInputElement.selectionEnd;
                        this._savedSelectionValid = true;
                        return true;
                    };
                    InputControl.prototype.multiOnFocus = function (e) {
                        if(this._savedSelectionValid && this._multiInputElement.selectionEnd >= this._multiInputElement.value.length) {
                            this._multiInputElement.setSelectionRange(this._savedSelectionEnd, this._savedSelectionEnd);
                        }
                        return true;
                    };
                    InputControl.prototype.setPaneHeight = function (newHeight) {
                        newHeight = Math.round(newHeight);
                        if(newHeight < InputControl._minPaneSize) {
                            return;
                        }
                        this._inputPanelElement.style.height = newHeight + "px";
                        var inputHeight = (newHeight - InputControl._consoleAreaOffset);
                        this._singleInputElement.style.height = inputHeight + "px";
                        this._multiInputElement.style.height = inputHeight + "px";
                        this._outputPanelElement.style.bottom = (newHeight - this._dividerElement.offsetTop) + "px";
                        this._resizeListView();
                        if(newHeight < InputControl._minMultiLineConsolePaneSize) {
                            this.switchToSingleLineConsole(newHeight);
                        } else if(this._isSingleLineMode && newHeight >= InputControl._minMultiLineConsolePaneSize) {
                            this.switchToMultiLineConsole(newHeight);
                        }
                    };
                    InputControl.prototype.switchToSingleLineConsole = function (paneHeight) {
                        if(!this._isSingleLineMode) {
                            this._isSingleLineMode = true;
                            var text = this._multiInputElement.value;
                            text = (text ? text.replace(/[\r\n]/g, " ") : "");
                            this._multiInputContainerElement.style.display = "none";
                            this._singleInputElement.style.display = "inline-block";
                            this.setSingleLineInputElementText(text);
                            this._toggleButton.classList.remove("BPT-Toggle-SingleIcon");
                            this._toggleButton.classList.add("BPT-Toggle-MultiIcon");
                            this._toggleButton.title = toolwindowHelpers.loadString("ToggleToMultiLineTooltip");
                            this._executeButton.title = toolwindowHelpers.loadString("RunScriptButtonText");
                            this._intellisenseContext.uninitialize();
                            this._intellisenseContext.initialize(this._singleInputElement);
                            this.setPaneHeight(paneHeight || InputControl._minPaneSize);
                            this._singleInputElement.focus();
                        }
                    };
                    InputControl.prototype.switchToMultiLineConsole = function (paneHeight) {
                        if(this._isSingleLineMode) {
                            this._isSingleLineMode = false;
                            var text = this._singleInputElement.value;
                            this._multiInputContainerElement.style.display = "inline-block";
                            this._singleInputElement.style.display = "none";
                            this.setMultiLineInputElementText(text);
                            this._toggleButton.classList.remove("BPT-Toggle-MultiIcon");
                            this._toggleButton.classList.add("BPT-Toggle-SingleIcon");
                            this._toggleButton.title = toolwindowHelpers.loadString("ToggleToSingleLineTooltip");
                            this._executeButton.title = toolwindowHelpers.loadString("RunScriptButtonTextMultiLine");
                            this._intellisenseContext.uninitialize();
                            this._intellisenseContext.initialize(this._multiInputElement);
                            var inputContainer = document.getElementById("inputBoxContainer");
                            if(inputContainer.clientHeight < InputControl._minMultiLineConsolePaneSize) {
                                this.setPaneHeight(paneHeight || InputControl._defaultMultiLineConsolePaneSize);
                            }
                            this._multiInputElement.focus();
                        }
                    };
                    InputControl.prototype.executeButtonPressed = function () {
                        this.executeCommand();
                        if(this._isSingleLineMode) {
                            this._singleInputElement.focus();
                        } else {
                            this._multiInputElement.focus();
                        }
                    };
                    InputControl.prototype.executeCommand = function () {
                        var inputText = "";
                        if(this._isSingleLineMode) {
                            inputText = this._singleInputElement.value;
                            this._singleInputElement.value = "";
                        } else {
                            inputText = this._multiInputElement.value;
                        }
                        inputText = inputText.trim();
                        var inputId = this._executeCallback(inputText);
                        this._inputId = inputId;
                        if(inputId >= 0 && this._isSingleLineMode) {
                            if(this._commandItems[this._commandItems.length - 1] !== inputText) {
                                this._commandItems.push(inputText);
                            }
                            this._commandIndex = this._commandItems.length - 1;
                        }
                    };
                    InputControl.prototype.toggleLineMode = function () {
                        if(this._isSingleLineMode) {
                            this.switchToMultiLineConsole();
                        } else {
                            this.switchToSingleLineConsole();
                        }
                    };
                    InputControl.prototype.clearInput = function () {
                        if(this._isSingleLineMode) {
                            this.setSingleLineInputElementText("");
                            this._singleInputElement.focus();
                        } else {
                            this.setMultiLineInputElementText("");
                            this._multiInputElement.focus();
                        }
                    };
                    InputControl.prototype.setSingleLineInputElementText = function (text) {
                        var range = this._singleInputElement.createTextRange();
                        var useUndo = range.queryCommandSupported("ms-beginUndoUnit");
                        if(useUndo) {
                            range.execCommand("ms-beginUndoUnit");
                        }
                        range.text = text;
                        if(useUndo) {
                            range.execCommand("ms-endUndoUnit");
                        }
                    };
                    InputControl.prototype.setMultiLineInputElementText = function (text) {
                        var range = this._multiInputElement.createTextRange();
                        var useUndo = range.queryCommandSupported("ms-beginUndoUnit");
                        if(useUndo) {
                            range.execCommand("ms-beginUndoUnit");
                        }
                        range.text = text;
                        if(useUndo) {
                            range.execCommand("ms-endUndoUnit");
                        }
                        this._savedSelectionValid = false;
                    };
                    InputControl.prototype.updateInputElementTextRange = function (start, end, text) {
                        var element;
                        if(this._isSingleLineMode) {
                            element = this._singleInputElement;
                        } else {
                            element = this._multiInputElement;
                        }
                        var range = element.createTextRange();
                        var useUndo = range.queryCommandSupported("ms-beginUndoUnit");
                        if(useUndo) {
                            range.execCommand("ms-beginUndoUnit");
                        }
                        range.move("character", start);
                        range.moveEnd("character", end - start);
                        range.text = text;
                        if(useUndo) {
                            range.execCommand("ms-endUndoUnit");
                        }
                    };
                    InputControl.prototype.executeCommandApi = function (command) {
                        if(this._isSingleLineMode) {
                            this._singleInputElement.value = command;
                        } else {
                            this._multiInputElement.value = command;
                        }
                        this.executeCommand();
                        return this._inputId;
                    };
                    InputControl.prototype.onInputKeyDownApi = function (e) {
                        if(this._isSingleLineMode) {
                            e.target = this._singleInputElement;
                        } else {
                            e.target = this._multiInputElement;
                        }
                        return this.onInputKeyDown(e);
                    };
                    Object.defineProperty(InputControl.prototype, "commandItems", {
                        get: function () {
                            return this._commandItems;
                        },
                        enumerable: true,
                        configurable: true
                    });
                    Object.defineProperty(InputControl.prototype, "isSingleLineMode", {
                        get: function () {
                            return this._isSingleLineMode;
                        },
                        set: function (value) {
                            if(value) {
                                this.switchToSingleLineConsole();
                            } else {
                                this.switchToMultiLineConsole();
                            }
                        },
                        enumerable: true,
                        configurable: true
                    });
                    InputControl.prototype.focusOnInput = function () {
                        if(this._isSingleLineMode) {
                            this._singleInputElement.focus();
                        } else {
                            this._multiInputElement.focus();
                        }
                    };
                    InputControl.prototype.setInputText = function (text) {
                        if(this._isSingleLineMode) {
                            this._singleInputElement.value = text;
                        } else {
                            this._multiInputElement.value = text;
                        }
                    };
                    InputControl.prototype.setSelectionRange = function (start, end) {
                        if(this._isSingleLineMode) {
                            this._singleInputElement.setSelectionRange(start, end);
                        } else {
                            this._multiInputElement.setSelectionRange(start, end);
                        }
                    };
                    InputControl.prototype.showContextMenu = function (clientX, clientY) {
                        var _this = this;
                        var x = clientX;
                        var y = clientY;
                        var element;
                        if(this.isSingleLineMode) {
                            element = this._singleInputElement;
                        } else {
                            element = this._multiInputElement;
                        }
                        if(clientX <= 0 || clientY <= 0) {
                            var offset = element.getBoundingClientRect();
                            x = offset.left;
                            y = offset.top;
                        }
                        this._copyStart = element.selectionStart;
                        this._copyEnd = element.selectionEnd;
                        var _menuItems = [
                            {
                                id: "menuConsoleInputCut",
                                type: Plugin.ContextMenu.MenuItemType.command,
                                label: Plugin.Resources.getString("/Common/CutMenuText"),
                                accessKey: Plugin.Resources.getString("AccessKeyCtrlX")
                            }, 
                            {
                                id: "menuConsoleInputCopy",
                                type: Plugin.ContextMenu.MenuItemType.command,
                                label: Plugin.Resources.getString("/Common/CopyMenuText"),
                                accessKey: Plugin.Resources.getString("AccessKeyCtrlC")
                            }, 
                            {
                                id: "menuConsoleInputPaste",
                                type: Plugin.ContextMenu.MenuItemType.command,
                                label: Plugin.Resources.getString("/Common/PasteMenuText"),
                                accessKey: Plugin.Resources.getString("AccessKeyCtrlV")
                            }
                        ];
                        var contextMenu = Plugin.ContextMenu.create(_menuItems, null, null, null, function (menuId, menuItem) {
                            return _this.invokeContextMenu(menuId, menuItem);
                        });
                        contextMenu.addEventListener("dismiss", function () {
                            contextMenu.dispose();
                        });
                        contextMenu.attach(element);
                        contextMenu.show(parseInt(x.toFixed(0)), parseInt(y.toFixed(0)));
                    };
                    InputControl.prototype.handleContextMenu = function (e) {
                        this.showContextMenu(e.clientX, e.clientY);
                        e.stopImmediatePropagation();
                        e.preventDefault();
                        return false;
                    };
                    InputControl.prototype.invokeContextMenu = function (menuId, menuItem) {
                        var element;
                        if(this.isSingleLineMode) {
                            element = this._singleInputElement;
                        } else {
                            element = this._multiInputElement;
                        }
                        var selectedText = element.value.substring(this._copyStart, this._copyEnd);
                        var pasteText = clipboardData.getData("Text");
                        switch(menuItem.id) {
                            case "menuConsoleInputCut":
                                clipboardData.setData("Text", selectedText);
                                this.updateInputElementTextRange(this._copyStart, this._copyEnd, "");
                                element.focus();
                                break;
                            case "menuConsoleInputCopy":
                                clipboardData.setData("Text", selectedText);
                                element.focus();
                                element.setSelectionRange(this._copyStart, this._copyEnd);
                                break;
                            case "menuConsoleInputPaste":
                                if(pasteText) {
                                    if(pasteText.indexOf("\n") >= 0) {
                                        this.switchToMultiLineConsole();
                                        element = this._multiInputElement;
                                    }
                                    this._intellisenseContext.uninitialize();
                                    this.updateInputElementTextRange(this._copyStart, this._copyEnd, pasteText);
                                    element.focus();
                                    this._intellisenseContext.initialize(element);
                                }
                                break;
                        }
                    };
                    return InputControl;
                })();
                Controls.InputControl = InputControl;                
            })(Console.Controls || (Console.Controls = {}));
            var Controls = Console.Controls;
        })(Tools.Console || (Tools.Console = {}));
        var Console = Tools.Console;
    })(F12.Tools || (F12.Tools = {}));
    var Tools = F12.Tools;
})(F12 || (F12 = {}));
//@ sourceMappingURL=inputcontrol.js.map

// menus.ts
var F12;
(function (F12) {
    "use strict";
    (function (Tools) {
        (function (Console) {
            var menuOutputAreaItems;
            (function (menuOutputAreaItems) {
                menuOutputAreaItems._map = [];
                menuOutputAreaItems.menuConsoleViewAsHtml = 0;
                menuOutputAreaItems.menuConsoleViewAsObject = 1;
                menuOutputAreaItems.menuConsoleAddToWatch = 2;
                menuOutputAreaItems.menuConsoleCopy = 4;
                menuOutputAreaItems.menuConsoleCopyItem = 5;
                menuOutputAreaItems.menuConsoleCopyAll = 6;
                menuOutputAreaItems.menuConsoleClear = 8;
                menuOutputAreaItems.menuConsoleFilterErrors = 10;
                menuOutputAreaItems.menuConsoleFilterWarnings = 11;
                menuOutputAreaItems.menuConsoleFilterMessages = 12;
                menuOutputAreaItems.menuConsoleFilterLog = 13;
                menuOutputAreaItems.menuConsoleFilterAll = 14;
            })(menuOutputAreaItems || (menuOutputAreaItems = {}));
            var ContextMenuController = (function () {
                function ContextMenuController(console, listview) {
                    this._menuId = "ConsoleOutputContextMenu";
                    this._selectedItem = null;
                    this._menuItems = [
                        {
                            id: "menuConsoleViewAsHtml",
                            type: Plugin.ContextMenu.MenuItemType.command,
                            label: Plugin.Resources.getString("/Common/ViewAsHtmlMenuText")
                        }, 
                        {
                            id: "menuConsoleViewAsObject",
                            type: Plugin.ContextMenu.MenuItemType.command,
                            label: Plugin.Resources.getString("/Common/ViewAsObjectMenuText")
                        }, 
                        {
                            id: "menuConsoleAddToWatch",
                            type: Plugin.ContextMenu.MenuItemType.command,
                            label: Plugin.Resources.getString("/Common/AddToWatch")
                        }, 
                        {
                            id: "separator",
                            type: Plugin.ContextMenu.MenuItemType.separator
                        }, 
                        {
                            id: "menuConsoleCopy",
                            type: Plugin.ContextMenu.MenuItemType.command,
                            label: Plugin.Resources.getString("/Common/CopyMenuText")
                        }, 
                        {
                            id: "menuConsoleCopyItem",
                            type: Plugin.ContextMenu.MenuItemType.command,
                            label: Plugin.Resources.getString("/Common/CopyItemMenuText")
                        }, 
                        {
                            id: "menuConsoleCopyAll",
                            type: Plugin.ContextMenu.MenuItemType.command,
                            label: Plugin.Resources.getString("/Common/CopyAllMenuText")
                        }, 
                        {
                            id: "separator",
                            type: Plugin.ContextMenu.MenuItemType.separator
                        }, 
                        {
                            id: "menuConsoleClear",
                            type: Plugin.ContextMenu.MenuItemType.command,
                            label: Plugin.Resources.getString("/Common/ClearMenuText")
                        }, 
                        {
                            id: "separator",
                            type: Plugin.ContextMenu.MenuItemType.separator
                        }, 
                        {
                            id: "menuConsoleFilterErrors",
                            type: Plugin.ContextMenu.MenuItemType.checkbox,
                            label: Plugin.Resources.getString("/Common/FilterErrorsMenuText")
                        }, 
                        {
                            id: "menuConsoleFilterWarnings",
                            type: Plugin.ContextMenu.MenuItemType.checkbox,
                            label: Plugin.Resources.getString("/Common/FilterWarningsMenuText")
                        }, 
                        {
                            id: "menuConsoleFilterMessages",
                            type: Plugin.ContextMenu.MenuItemType.checkbox,
                            label: Plugin.Resources.getString("/Common/FilterMessagesMenuText")
                        }, 
                        {
                            id: "menuConsoleFilterLog",
                            type: Plugin.ContextMenu.MenuItemType.checkbox,
                            label: Plugin.Resources.getString("/Common/FilterLogMenuText")
                        }, 
                        {
                            id: "menuConsoleFilterAll",
                            type: Plugin.ContextMenu.MenuItemType.checkbox,
                            label: Plugin.Resources.getString("/Common/FilterDisplayAllMenuText")
                        }
                    ];
                    this._console = console;
                    this._listview = listview;
                    this.initialize();
                }
                ContextMenuController.prototype.initialize = function () {
                    var _this = this;
                    this._outputArea = document.getElementById("outputArea");
                    this._outputArea.addEventListener("contextmenu", function (e) {
                        return _this.onOutputAreaContextMenu(e);
                    });
                    this._outputArea.addEventListener("keydown", function (e) {
                        return _this.onOutputAreaContextMenuByKey(e);
                    });
                };
                ContextMenuController.prototype.onOutputAreaContextMenuByKey = function (event) {
                    this._console.onConsoleBeforeMenuLoaded();
                    var shiftKey = event.shiftKey && !event.ctrlKey && !event.altKey;
                    if(event.keyCode === Common.KeyCodes.F10 && shiftKey) {
                        this.showContextMenu(0, 0);
                        event.preventDefault();
                        event.stopImmediatePropagation();
                    }
                    this._console.onConsoleMenuLoaded();
                    return true;
                };
                ContextMenuController.prototype.onOutputAreaContextMenu = function (e) {
                    this._console.onConsoleBeforeMenuLoaded();
                    this.showContextMenu(e.clientX, e.clientY);
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    this._console.onConsoleMenuLoaded();
                    return false;
                };
                ContextMenuController.prototype.showContextMenu = function (x, y) {
                    var _this = this;
                    var selectedRow = null;
                    this._selectedItem = null;
                    this._selectedText = toolwindowHelpers.getSelectedText();
                    if(x <= 0 || y <= 0) {
                        x = 0;
                        y = 0;
                        if(document.activeElement) {
                            this._selectedItem = this._listview.getSelectedItem();
                            if(this._selectedItem) {
                                selectedRow = this._listview.getSelectedRow();
                                if(selectedRow) {
                                    var rect = selectedRow.getBoundingClientRect();
                                    x = rect.left + 20;
                                    y = rect.top + rect.height / 2;
                                }
                            }
                        }
                    } else {
                        this._selectedItem = this._listview.getSelectedItem();
                        selectedRow = this._listview.getSelectedRow();
                    }
                    if(!this._contextMenu) {
                        this._menuItems[menuOutputAreaItems.menuConsoleViewAsHtml].disabled = function () {
                            return !_this.CanViewAsHtml();
                        };
                        this._menuItems[menuOutputAreaItems.menuConsoleViewAsObject].disabled = function () {
                            return !_this.CanViewAsObject();
                        };
                        this._menuItems[menuOutputAreaItems.menuConsoleAddToWatch].disabled = function () {
                            return !_this.CanAddToWatch();
                        };
                        this._menuItems[menuOutputAreaItems.menuConsoleAddToWatch].hidden = function () {
                            return !_this.HasAddToWatch();
                        };
                        this._menuItems[menuOutputAreaItems.menuConsoleCopy].disabled = function () {
                            return !(_this._selectedText);
                        };
                        this._menuItems[menuOutputAreaItems.menuConsoleCopyItem].disabled = function () {
                            return !(_this._selectedItem !== null);
                        };
                        this._menuItems[menuOutputAreaItems.menuConsoleCopyAll].disabled = function () {
                            return !(_this._listview.getItemCount() > 0);
                        };
                        this._menuItems[menuOutputAreaItems.menuConsoleClear].disabled = function () {
                            return !(_this._listview.getUnfilteredItemCount() > 0);
                        };
                        this._menuItems[menuOutputAreaItems.menuConsoleFilterErrors].checked = function () {
                            return _this._console.notificationFilters.errors;
                        };
                        this._menuItems[menuOutputAreaItems.menuConsoleFilterWarnings].checked = function () {
                            return _this._console.notificationFilters.warnings;
                        };
                        this._menuItems[menuOutputAreaItems.menuConsoleFilterMessages].checked = function () {
                            return _this._console.notificationFilters.messages;
                        };
                        this._menuItems[menuOutputAreaItems.menuConsoleFilterLog].checked = function () {
                            return _this._console.notificationFilters.log;
                        };
                        this._menuItems[menuOutputAreaItems.menuConsoleFilterAll].checked = function () {
                            return (_this._console.notificationFilters.errors && _this._console.notificationFilters.warnings && _this._console.notificationFilters.messages && _this._console.notificationFilters.log);
                        };
                        this._contextMenu = Plugin.ContextMenu.create(this._menuItems, this._menuId, null, null, function (menuId, menuItem) {
                            return _this.onMenuItemClicked(menuId, menuItem.id, _this._selectedItem, selectedRow, _this._selectedText);
                        });
                    }
                    if(selectedRow) {
                        this._contextMenu.attach(selectedRow);
                    }
                    this._contextMenu.show(parseInt(x.toFixed(0)), parseInt(y.toFixed(0)));
                };
                ContextMenuController.prototype.CanViewAsHtml = function () {
                    if(this._selectedItem && this._selectedItem instanceof Common.ObjectView.TreeViewOutputItem) {
                        var item = (this._selectedItem);
                        return (item.viewableTypeFlags & Common.ObjectView.ViewableTypeFlags.html) === Common.ObjectView.ViewableTypeFlags.html;
                    }
                    return false;
                };
                ContextMenuController.prototype.CanViewAsObject = function () {
                    if(this._selectedItem && this._selectedItem instanceof Common.ObjectView.TreeViewOutputItem) {
                        var item = (this._selectedItem);
                        return (item.viewableTypeFlags & Common.ObjectView.ViewableTypeFlags.object) === Common.ObjectView.ViewableTypeFlags.object;
                    }
                    return false;
                };
                ContextMenuController.prototype.CanAddToWatch = function () {
                    return this._selectedItem && this._selectedItem.getWatchExpression() != undefined;
                };
                ContextMenuController.prototype.HasAddToWatch = function () {
                    return this._console.hasAddToWatch();
                };
                ContextMenuController.prototype.onMenuItemClicked = function (menuId, itemId, selectedItem, selectedRow, selectedText) {
                    if(menuId === this._menuId) {
                        var menuItems = this._menuItems;
                        switch(itemId) {
                            case menuItems[menuOutputAreaItems.menuConsoleViewAsHtml].id:
                                if(selectedItem && selectedItem instanceof Common.ObjectView.TreeViewOutputItem) {
                                    this._console.evaluateItemAsType(selectedItem, Common.ObjectView.ViewableTypeFlags.html);
                                }
                                break;
                            case menuItems[menuOutputAreaItems.menuConsoleViewAsObject].id:
                                if(selectedItem && selectedItem instanceof Common.ObjectView.TreeViewOutputItem) {
                                    this._console.evaluateItemAsType(selectedItem, Common.ObjectView.ViewableTypeFlags.object);
                                }
                                break;
                            case menuItems[menuOutputAreaItems.menuConsoleAddToWatch].id:
                                if(selectedItem) {
                                    var watchExpression = selectedItem.getWatchExpression();
                                    if(watchExpression != undefined) {
                                        this._console.addToWatch(watchExpression);
                                    }
                                }
                                break;
                            case menuItems[menuOutputAreaItems.menuConsoleCopy].id:
                                this._console.copySelectionToClipboard(selectedText);
                                break;
                            case menuItems[menuOutputAreaItems.menuConsoleCopyItem].id:
                                this._console.copyItemToClipboard(selectedItem);
                                break;
                            case menuItems[menuOutputAreaItems.menuConsoleCopyAll].id:
                                this._console.copyAll();
                                break;
                            case menuItems[menuOutputAreaItems.menuConsoleClear].id:
                                this._console.clear();
                                break;
                            case menuItems[menuOutputAreaItems.menuConsoleFilterErrors].id:
                                this._console.toggleFilter(Common.ObjectView.TreeViewUtils.consoleFilterId.error);
                                break;
                            case menuItems[menuOutputAreaItems.menuConsoleFilterWarnings].id:
                                this._console.toggleFilter(Common.ObjectView.TreeViewUtils.consoleFilterId.warning);
                                break;
                            case menuItems[menuOutputAreaItems.menuConsoleFilterMessages].id:
                                this._console.toggleFilter(Common.ObjectView.TreeViewUtils.consoleFilterId.message);
                                break;
                            case menuItems[menuOutputAreaItems.menuConsoleFilterLog].id:
                                this._console.toggleFilter(Common.ObjectView.TreeViewUtils.consoleFilterId.log);
                                break;
                            case menuItems[menuOutputAreaItems.menuConsoleFilterAll].id:
                                this._console.toggleFilter(Common.ObjectView.TreeViewUtils.consoleFilterId.all, true);
                                break;
                            default:
                                break;
                        }
                    }
                };
                return ContextMenuController;
            })();
            Console.ContextMenuController = ContextMenuController;            
        })(Tools.Console || (Tools.Console = {}));
        var Console = Tools.Console;
    })(F12.Tools || (F12.Tools = {}));
    var Tools = F12.Tools;
})(F12 || (F12 = {}));
//@ sourceMappingURL=menus.js.map

// console.ts
var F12;
(function (F12) {
    "use strict";
    (function (Tools) {
        (function (Console) {
            var ConsoleWindow = (function () {
                function ConsoleWindow(hostBridge, diagnosticsBridge) {
                    var _this = this;
                    this._traceWriter = new Common.TraceWriter();
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Window_Create_Start);
                    toolwindowHelpers.registerErrorComponent("Console", this.onError.bind(this));
                    this._proxy = new Proxy(hostBridge, diagnosticsBridge);
                    this._hostBridge = hostBridge;
                    this._diagnosticsBridge = diagnosticsBridge;
                    this._intellisenseContext = new Common.Intellisense.IntellisenseContext(new Common.Intellisense.InputElementTextEditorBridge(), new Common.Intellisense.IntellisenseMenu("intellisenseListBox", null, null, null, this, this), new Console.ConsoleIntellisenseProvider(this._proxy, this));
                    this._outputList = document.getElementById("outputList");
                    this._listview = new Common.ObjectView.ObjectTreeView(this._outputList, function (item) {
                        return _this.onListViewToggle(item);
                    }, null, null, function (item, row, cell) {
                        return _this.onListViewClick(item, row, cell);
                    });
                    this._inputControl = new Console.Controls.InputControl(function (command) {
                        return _this.processInput(command);
                    }, this._intellisenseContext, function () {
                        return _this._listview.resize();
                    });
                    this._contextMenuController = new Console.ContextMenuController(this, this._listview);
                    this._isInitialHandshake = true;
                    this._contextInfo = null;
                    this._notificationCounts = {
                        errors: 0,
                        warnings: 0,
                        messages: 0
                    };
                    this._notificationFilters = {
                        errors: true,
                        warnings: true,
                        messages: true,
                        log: true
                    };
                    this._isShowingLog = this._notificationFilters.log;
                    this._inputItems = [];
                    this._inputItemsMap = {
                    };
                    this._countItemsMap = {
                    };
                    this._outputItems = [];
                    this._groupStack = [
                        new Common.ObjectView.TreeViewGroupItem()
                    ];
                    this._consoleOutputCallback = function (outputObj) {
                        return _this.onConsoleOutput(outputObj);
                    };
                    this.initialize();
                    if(Plugin.F12) {
                        Plugin.F12.Communications.addEventListener("onUnhandledException", function (e) {
                            var info = e[0];
                            _this.writeError(info.messageId, info.messageText, info.fileName, info.lineNumber, info.columnNumber);
                        });
                    } else {
                        this._hostBridge.addEventListener("scriptError", function (e) {
                            _this.writeError(e.messageId, e.messageText, e.fileName, e.lineNumber, e.columnNumber);
                        });
                    }
                    this._hostBridge.addEventListener("toggleFilter", function (e) {
                        return _this.toggleFilter(e.filterIndex);
                    });
                    this._proxy.initializeProxy(function (msg) {
                        return _this.onMessage(msg);
                    }, function () {
                        return _this.onAttach();
                    }, function () {
                        return _this.onDetach();
                    }, function () {
                        return _this.onBreak();
                    });
                    toolwindowHelpers.initializeToolWindow(this._hostBridge);
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Window_Create_Stop);
                }
                Object.defineProperty(ConsoleWindow.prototype, "onConsoleUpdated", {
                    get: function () {
                        return this._onConsoleUpdated;
                    },
                    set: function (callback) {
                        this._onConsoleUpdated = callback;
                        this._listview.onUpdated = callback;
                    },
                    enumerable: true,
                    configurable: true
                });
                Object.defineProperty(ConsoleWindow.prototype, "onConsoleBeforeRendering", {
                    get: function () {
                        return this._onConsoleBeforeRendering;
                    },
                    set: function (callback) {
                        this._onConsoleBeforeRendering = callback;
                    },
                    enumerable: true,
                    configurable: true
                });
                Object.defineProperty(ConsoleWindow.prototype, "onConsoleRendered", {
                    get: function () {
                        return this._onConsoleRendered;
                    },
                    set: function (callback) {
                        this._onConsoleRendered = callback;
                    },
                    enumerable: true,
                    configurable: true
                });
                Object.defineProperty(ConsoleWindow.prototype, "onConsoleReady", {
                    get: function () {
                        return this._onConsoleReady;
                    },
                    set: function (callback) {
                        this._onConsoleReady = callback;
                    },
                    enumerable: true,
                    configurable: true
                });
                Object.defineProperty(ConsoleWindow.prototype, "onConsoleBreak", {
                    get: function () {
                        return this._onConsoleBreak;
                    },
                    set: function (callback) {
                        this._onConsoleBreak = callback;
                    },
                    enumerable: true,
                    configurable: true
                });
                Object.defineProperty(ConsoleWindow.prototype, "traceWriter", {
                    get: function () {
                        return this._traceWriter;
                    },
                    enumerable: true,
                    configurable: true
                });
                ConsoleWindow.prototype.initialize = function () {
                    var _this = this;
                    this._warningSection = document.getElementById("warningSection");
                    this._clearButton = new Common.Controls.Button(document.getElementById("clearButton"));
                    this._errorsButton = new Common.Controls.ToggleButton(document.getElementById("errorsButton"));
                    this._errorsButton.selected = this._notificationFilters.errors;
                    this._warningsButton = new Common.Controls.ToggleButton(document.getElementById("warningsButton"));
                    this._warningsButton.selected = this._notificationFilters.warnings;
                    this._messagesButton = new Common.Controls.ToggleButton(document.getElementById("messagesButton"));
                    this._messagesButton.selected = this._notificationFilters.messages;
                    this._clearButton.click = function () {
                        return _this.clear();
                    };
                    this._errorsButton.selectedChanged = function (selected) {
                        return _this.updateNotificationFilter();
                    };
                    this._warningsButton.selectedChanged = function (selected) {
                        return _this.updateNotificationFilter();
                    };
                    this._messagesButton.selectedChanged = function (selected) {
                        return _this.updateNotificationFilter();
                    };
                    this._inputControl.disable();
                    if(!Plugin.F12) {
                        var toggleButton = document.getElementById("toggleButton");
                        toggleButton.addEventListener("keydown", function (e) {
                            if(e.keyCode === Common.KeyCodes.TAB && !e.altKey && !e.ctrlKey && !e.shiftKey) {
                                _this._errorsButton.rootElement.focus();
                                e.preventDefault();
                                return false;
                            }
                        });
                        this._errorsButton.rootElement.addEventListener("keydown", function (e) {
                            if(e.keyCode === Common.KeyCodes.TAB && !e.altKey && !e.ctrlKey && e.shiftKey) {
                                toggleButton.focus();
                                e.preventDefault();
                                return false;
                            }
                        });
                    }
                    document.addEventListener("click", function (e) {
                        if(e.target instanceof HTMLElement) {
                            var target = (e.target);
                            if(target.classList.contains("BPT-FileLink")) {
                                _this.openTargetElementFileLink(target);
                            } else if(target.classList.contains("BPT-HelpLink")) {
                                _this.openTargetElementHelpLink(target);
                            }
                        }
                    }, true);
                    document.addEventListener("keydown", function (e) {
                        var handled = false;
                        var target = document.activeElement;
                        if(target) {
                            if(e.keyCode === Common.KeyCodes.F1) {
                                var helpLink = target.querySelector(".BPT-HelpLink");
                                if(helpLink) {
                                    _this.openTargetElementHelpLink(helpLink);
                                    e.preventDefault();
                                }
                                handled = true;
                            } else if(e.keyCode === Common.KeyCodes.ENTER) {
                                var fileLink = target.querySelector(".BPT-FileLink");
                                if(!fileLink && target.nextElementSibling) {
                                    fileLink = target.nextElementSibling.querySelector(".BPT-FileLink");
                                }
                                if(fileLink) {
                                    _this.openTargetElementFileLink(fileLink);
                                    e.preventDefault();
                                }
                                handled = true;
                            }
                        }
                        if(!handled && Plugin.F12) {
                            _this.notifyOnKeydown(e);
                        }
                    }, true);
                    if(Plugin.F12) {
                        var hostInfoChanged = function (info) {
                            var spacer = document.querySelector(".shellButtonSpacer");
                            var scaledControlAreaWidth = info.controlAreaWidth * (screen.logicalXDPI / screen.deviceXDPI);
                            spacer.style.width = scaledControlAreaWidth + "px";
                        };
                        Plugin.F12.addEventListener("hostinfochanged", function (e) {
                            return hostInfoChanged(e);
                        });
                        hostInfoChanged(Plugin.F12.getHostInfo());
                        Plugin.F12.addEventListener("browsershortcut", function (e) {
                            if((e.ctrlKey && !e.altKey && !e.shiftKey && e.keyCode === Common.KeyCodes.O) || (e.ctrlKey && e.shiftKey && !e.altKey && e.keyCode === Common.KeyCodes.P)) {
                                _this.notifyOnKeydown(e);
                            }
                        });
                    }
                    var clearLabel = toolwindowHelpers.loadString("ClearButtonText");
                    this._clearButton.rootElement.setAttribute("title", clearLabel);
                    var toolLabelText = toolwindowHelpers.loadString("ConsoleToolLabelText");
                    (document.getElementById("toolLabel")).innerText = toolLabelText;
                    (document.getElementById("warningMessageText")).innerText = toolLabelText;
                    this.updateAllNotificationCounts();
                    this.resetFilter();
                    this._listview.onBeforeRendering = function () {
                        _this.onConsoleBeforeRenderingHandler();
                    };
                    this._listview.onRendered = function () {
                        _this.onConsoleRenderedHandler();
                    };
                    this._listview.onBeforeItemToggle = function () {
                        _this.onConsoleBeforeItemToggled();
                    };
                    this._listview.onItemToggled = function () {
                        _this.onConsoleItemToggled();
                    };
                    this._listview.onBeforeScroll = function () {
                        _this.onConsoleBeforeScroll();
                    };
                    this._listview.onScrollCompleted = function () {
                        _this.onConsoleScrolled();
                    };
                };
                ConsoleWindow.prototype.notifyOnKeydown = function (e) {
                    if(Plugin.F12) {
                        Plugin.F12.notifyOnKeydown(e.keyCode, (e.altKey ? Common.KeyFlags.KeyFlags_Alt : Common.KeyFlags.KeyFlags_None) | (e.ctrlKey ? Common.KeyFlags.KeyFlags_Ctrl : Common.KeyFlags.KeyFlags_None) | (e.shiftKey ? Common.KeyFlags.KeyFlags_Shift : Common.KeyFlags.KeyFlags_None));
                    }
                };
                ConsoleWindow.prototype.openTargetElementFileLink = function (target) {
                    var url = target.getAttribute("data-linkUrl");
                    var line = target.getAttribute("data-linkLine");
                    var col = target.getAttribute("data-linkCol");
                    var lineNumber = 0;
                    if(line) {
                        lineNumber = parseInt(line, 10);
                    }
                    var colNumber = 0;
                    if(col) {
                        colNumber = parseInt(col, 10);
                    }
                    try  {
                        url = decodeURI(url);
                        this._hostBridge.openDocumentLink(url, lineNumber, colNumber);
                    } catch (ex) {
                    }
                };
                ConsoleWindow.prototype.openTargetElementHelpLink = function (target) {
                    var keyword = target.getAttribute("data-linkKeyword");
                    this._hostBridge.openF1HelpLink(keyword);
                };
                ConsoleWindow.prototype.attachButtonEvents = function (button, callback) {
                    button.addEventListener("click", function (e) {
                        callback(e);
                    });
                    button.addEventListener("keydown", function (e) {
                        if(e.keyCode === Common.KeyCodes.ENTER || e.keyCode === Common.KeyCodes.SPACE) {
                            callback(e);
                            e.preventDefault();
                        }
                    });
                };
                ConsoleWindow.prototype.onAttach = function () {
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Attach_Start);
                    this.onClearHost();
                    this._isInitialHandshake = true;
                    try  {
                        this._hostBridge.start();
                        this._diagnosticsBridge.loadScriptInProc("../Common/port.js");
                        this._diagnosticsBridge.loadScriptInProc("../Common/remoteHelpers.js");
                        this._diagnosticsBridge.loadScriptInProc("../Common/ObjectView/treeViewUtilities.js");
                        this._diagnosticsBridge.loadScriptInProc("../Common/ObjectView/treeViewRemoteHelpers.js");
                        this._diagnosticsBridge.loadScriptInProc("../Common/Intellisense/intellisenseRemoteHelpers.js");
                        this._diagnosticsBridge.loadScriptInProc("remote.js");
                        this._diagnosticsBridge.loadScriptInProc("remoteMain.js");
                    } catch (e) {
                    }
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Attach_Stop);
                };
                ConsoleWindow.prototype.onDetach = function () {
                    this.showNotification(Common.ObjectView.TreeViewNotifyType.info, toolwindowHelpers.loadString("OnDetach"));
                };
                ConsoleWindow.prototype.onBreak = function () {
                    if(this.onConsoleBreak) {
                        this.onConsoleBreak();
                    }
                };
                ConsoleWindow.prototype.onMessage = function (msg) {
                    var _this = this;
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Message_Start);
                    window.msWriteProfilerMark("ConsoleWindow:BeginOnMessage");
                    if(msg.data === "DocumentNotYetReady") {
                        window.setTimeout(function () {
                            try  {
                                _this._proxy.remotePort.postMessage("InitializeDocument");
                            } catch (e) {
                                return;
                            }
                        }, 100);
                    } else if(msg.data.substr(0, 10) === "Handshake:") {
                        var connectionInfo = JSON.parse(msg.data.substring(10));
                        this.onHandshake(connectionInfo);
                        toolwindowHelpers.codeMarker(toolwindowHelpers.codeMarkers.perfBrowserTools_DiagnosticsToolWindowsConsoleReady);
                        if(this._onConsoleReady) {
                            this._onConsoleReady();
                        }
                    } else {
                        this._proxy.fireCallbacks(msg.data);
                    }
                    window.msWriteProfilerMark("ConsoleWindow:EndOnMessage");
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Message_Stop);
                };
                ConsoleWindow.prototype.onError = function (message, file, line, additionalInfo) {
                    try  {
                        if(file) {
                            var parts = file.split("/");
                            if(parts.length > 0) {
                                file = parts[parts.length - 1];
                            }
                        }
                        var errorMessage = toolwindowHelpers.loadString("ConsoleScriptError") + "\r\n" + toolwindowHelpers.loadString("ScriptErrorMessage", [
                            message
                        ]) + "\r\n" + toolwindowHelpers.loadString("ScriptErrorFile", [
                            file
                        ]) + "\r\n" + toolwindowHelpers.loadString("ScriptErrorLine", [
                            line
                        ]) + "\r\n" + additionalInfo;
                        this.showNotification(Common.ObjectView.TreeViewNotifyType.error, errorMessage);
                    } catch (ex) {
                    }
                };
                ConsoleWindow.prototype.onHandshake = function (connectionInfo) {
                    var _this = this;
                    if(this._isInitialHandshake) {
                        this._isInitialHandshake = false;
                        this.showNotification(Common.ObjectView.TreeViewNotifyType.info, toolwindowHelpers.loadString("OnAttach"));
                        this._proxy.callRemote("registerConsoleCallbacks", [
                            function (outputObj) {
                                return _this.onConsoleOutput(outputObj);
                            }, 
                            function (notifyObject) {
                                return _this.onConsoleNotification(notifyObject);
                            }, 
                            function () {
                                return _this.onRemoteCleared();
                            }                        ]);
                    }
                    this._inputControl.enable();
                    this._warningSection.style.display = "none";
                    this._outputList.style.height = "100%";
                    if(connectionInfo.docMode < 9) {
                        (document.getElementById("warningMessageText")).innerText = toolwindowHelpers.loadString("ConsoleUnsupportedDocumentModeError", connectionInfo.docMode);
                        this._warningSection.style.display = "block";
                        this._outputList.style.height = "calc(100% - " + this._warningSection.clientHeight + "px)";
                    }
                    this._contextInfo = connectionInfo.contextInfo;
                    this._countItemsMap = {
                    };
                };
                ConsoleWindow.prototype.addItemToListView = function (item, linkedTo, linkAsSibling) {
                    var currentGroup = this._groupStack[this._groupStack.length - 1];
                    if(this._groupStack.length === 1 || this._listview.isItemExpanded(currentGroup) || currentGroup.isFirstUIChildNeeded()) {
                        if(linkedTo && currentGroup.isItemInGroup(linkedTo)) {
                            this._listview.addItems([
                                item
                            ], linkedTo, linkAsSibling);
                        } else {
                            this._listview.addItems([
                                item
                            ], currentGroup, false, true);
                        }
                        if(this._listview.isAutoScrollToItemEnabled(item)) {
                            this._listview.selectItem(item, false);
                            this._listview.scrollToBottom();
                        }
                    }
                    currentGroup.addChild(item);
                    if(this._onConsoleUpdated) {
                        this._onConsoleUpdated([
                            item
                        ], linkedTo);
                    }
                };
                ConsoleWindow.prototype.onInput = function (command, onCompleteCallback) {
                    if(!this._proxy.remotePort) {
                        this.showNotification(Common.ObjectView.TreeViewNotifyType.warn, toolwindowHelpers.loadString("NotAttached"));
                        return -1;
                    }
                    if((typeof command) !== "string") {
                        return -1;
                    }
                    if(command && (/\S/).test(command)) {
                        if(command === "console.test_exception") {
                            throw ("Test Exception");
                        }
                        this.traceWriter.raiseEvent(Common.TraceEvents.Console_Input_Start);
                        var inputItem = new Common.ObjectView.TreeViewInputItem(command, onCompleteCallback);
                        this._inputItemsMap[inputItem.id] = inputItem;
                        this.addItemToListView(inputItem);
                        window.msWriteProfilerMark("ConsoleWindow:BeginPostInput");
                        if(this._proxy.atBreakpoint) {
                            this._proxy.executeBreakModeCommand("processInput", inputItem.consoleItemId, command, this._consoleOutputCallback);
                        } else {
                            this._proxy.callRemote("processInput", [
                                inputItem.id, 
                                command
                            ], this._consoleOutputCallback);
                        }
                        window.msWriteProfilerMark("ConsoleWindow:EndPostInput");
                        this.traceWriter.raiseEvent(Common.TraceEvents.Console_Input_Stop);
                        this._clearButton.disabled = false;
                        return inputItem.consoleItemId;
                    }
                    return -1;
                };
                ConsoleWindow.prototype.onOutput = function (item) {
                    if(!item) {
                        return;
                    }
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Output_Start);
                    var matchingInputItem = null;
                    if(this._inputItemsMap.hasOwnProperty(item.matchingInputId)) {
                        matchingInputItem = this._inputItemsMap[item.matchingInputId];
                    }
                    this.addItemToListView(item, matchingInputItem, true);
                    if(item instanceof Common.ObjectView.TreeViewNotifyItem) {
                        var notifyItem = item;
                        switch(notifyItem.notifyType) {
                            case Common.ObjectView.TreeViewNotifyType.assert:
                            case Common.ObjectView.TreeViewNotifyType.error:
                                this._notificationCounts.errors++;
                                break;
                            case Common.ObjectView.TreeViewNotifyType.info:
                                this._notificationCounts.messages++;
                                break;
                            case Common.ObjectView.TreeViewNotifyType.warn:
                                this._notificationCounts.warnings++;
                                break;
                        }
                        this.updateNotificationCounts(notifyItem.notifyType);
                    }
                    this._clearButton.disabled = false;
                    if(matchingInputItem) {
                        matchingInputItem.executeCallback(item);
                    }
                    toolwindowHelpers.codeMarker(toolwindowHelpers.codeMarkers.perfBrowserTools_DiagnosticsToolWindowsConsoleEvalEnd);
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Output_Stop);
                };
                ConsoleWindow.prototype.onConsoleOutput = function (outputObject) {
                    if(!outputObject) {
                        this.showNotification(Common.ObjectView.TreeViewNotifyType.error, toolwindowHelpers.loadString("ConsoleObjectNotFoundError"));
                        return;
                    }
                    if(Plugin.F12) {
                        Plugin.F12.Communications.fireEvent("consoleOutput", (F12).Host.Impl.PluginId.Debugger);
                    }
                    var outputItem;
                    if(outputObject.detailedType !== "htmlElement") {
                        var matchingInputItem;
                        var watchExpression;
                        if(outputObject.inputId && this._inputItemsMap.hasOwnProperty(outputObject.inputId)) {
                            matchingInputItem = this._inputItemsMap[outputObject.inputId];
                            watchExpression = "(" + matchingInputItem.getWatchExpression() + ")";
                        }
                        outputItem = new Common.ObjectView.TreeViewObjectItem(outputObject, null, watchExpression);
                    } else {
                        outputItem = new Common.ObjectView.TreeViewHtmlItem(outputObject);
                    }
                    this.onOutput(outputItem);
                };
                ConsoleWindow.prototype.onConsoleNotification = function (notifyObject) {
                    if(notifyObject.notifyType === Common.ObjectView.TreeViewUtils.consoleNotifyType.internalMessage) {
                        switch(notifyObject.message.key) {
                            case Common.ObjectView.TreeViewUtils.consoleInternalMessage.startGroup:
                                this.startGroup(notifyObject.message.name);
                                break;
                            case Common.ObjectView.TreeViewUtils.consoleInternalMessage.startGroupCollapsed:
                                this.startGroup(notifyObject.message.name, true);
                                break;
                            case Common.ObjectView.TreeViewUtils.consoleInternalMessage.endGroup:
                                this.endGroup();
                                break;
                            case Common.ObjectView.TreeViewUtils.consoleInternalMessage.displayTraceStyles:
                                this.displayTraceStyles(notifyObject.message.viewableObject);
                                break;
                        }
                    } else if(notifyObject.notifyType === "count") {
                        this.addOrUpdateCountItem(notifyObject);
                    } else {
                        var notifyItem = new Common.ObjectView.TreeViewNotifyItem(notifyObject);
                        this.onOutput(notifyItem);
                    }
                };
                ConsoleWindow.prototype.addOrUpdateCountItem = function (notifyObject) {
                    var newCountItem = new Common.ObjectView.TreeViewCountItem(notifyObject);
                    var name = notifyObject.message.name;
                    if(name === undefined || name === null) {
                        name = "__DefaultCounterIndex__";
                    }
                    if(this._countItemsMap.hasOwnProperty(name)) {
                        this._countItemsMap[name].value = newCountItem.value;
                        this._listview.refresh();
                        if(this._onConsoleUpdated) {
                            this._onConsoleUpdated([
                                this._countItemsMap[name]
                            ]);
                        }
                    } else {
                        this._countItemsMap[name] = newCountItem;
                        this.onOutput(newCountItem);
                    }
                };
                ConsoleWindow.prototype.onClearHost = function () {
                    this._listview.clear();
                    this._inputItems = [];
                    this._inputItemsMap = {
                    };
                    this._outputItems = [];
                    this._groupStack = [
                        new Common.ObjectView.TreeViewGroupItem()
                    ];
                    this._countItemsMap = {
                    };
                    this._proxy.callRemote("clearConsoleData");
                    this._clearButton.disabled = true;
                    this._notificationCounts = {
                        errors: 0,
                        warnings: 0,
                        messages: 0
                    };
                    this.updateAllNotificationCounts();
                };
                ConsoleWindow.prototype.onRemoteCleared = function () {
                    this.onClearHost();
                };
                ConsoleWindow.prototype.onListViewClick = function (item, row, cell) {
                    if(cell.classList.contains("Console-ExpandableLines") || cell.classList.contains("Console-ExpandableString")) {
                        this.traceWriter.raiseEvent(Common.TraceEvents.Console_HtmlLines_Expand_Start);
                        if(item instanceof Common.ObjectView.TreeViewItem) {
                            var expanded = (item).expandLines();
                            if(expanded) {
                                this._listview.updateItemLines(item, 1);
                            }
                        }
                        this.traceWriter.raiseEvent(Common.TraceEvents.Console_HtmlLines_Expand_Stop);
                    }
                };
                ConsoleWindow.prototype.startGroup = function (title, isCollapsed) {
                    var currentGroup = this._groupStack[this._groupStack.length - 1];
                    if(this._groupStack.length > 1 && !this._listview.isItemExpanded(currentGroup)) {
                        isCollapsed = true;
                    }
                    var newGroup = new Common.ObjectView.TreeViewGroupItem(title, isCollapsed);
                    this.addItemToListView(newGroup, currentGroup);
                    this._groupStack.push(newGroup);
                };
                ConsoleWindow.prototype.endGroup = function () {
                    if(this._groupStack.length > 1) {
                        this._groupStack.pop();
                    }
                };
                ConsoleWindow.prototype.displayTraceStyles = function (styles) {
                    var outputItem = new Common.ObjectView.TreeViewTraceStylesItem({
                        inputId: "-1",
                        isExpandable: (styles && styles.length > 0),
                        consoleType: "consoleItemOutput",
                        detailedType: "object",
                        isHtmlViewableType: false,
                        name: "",
                        value: styles,
                        uid: "0"
                    });
                    this.onOutput(outputItem);
                };
                ConsoleWindow.prototype.showNotification = function (type, message) {
                    var notifyObject = {
                        inputId: "-1",
                        notifyType: Common.ObjectView.TreeViewNotifyItem.getNotifyTypeString(type),
                        message: message
                    };
                    this.onConsoleNotification(notifyObject);
                };
                ConsoleWindow.prototype.updateAllNotificationCounts = function () {
                    this.updateNotificationCounts(Common.ObjectView.TreeViewNotifyType.error);
                    this.updateNotificationCounts(Common.ObjectView.TreeViewNotifyType.info);
                    this.updateNotificationCounts(Common.ObjectView.TreeViewNotifyType.warn);
                };
                ConsoleWindow.prototype.updateNotificationCounts = function (type) {
                    var label;
                    switch(type) {
                        case Common.ObjectView.TreeViewNotifyType.assert:
                        case Common.ObjectView.TreeViewNotifyType.error:
                            (this._errorsButton.rootElement.lastElementChild).innerText = this._notificationCounts.errors.toString();
                            label = toolwindowHelpers.loadString((this._notificationCounts.errors === 1 ? "SingleError" : "MultiError"), this._notificationCounts.errors);
                            this._errorsButton.tooltip = label;
                            break;
                        case Common.ObjectView.TreeViewNotifyType.info:
                            (this._messagesButton.rootElement.lastElementChild).innerText = this._notificationCounts.messages.toString();
                            label = toolwindowHelpers.loadString((this._notificationCounts.messages === 1 ? "SingleMessage" : "MultiMessage"), this._notificationCounts.messages);
                            this._messagesButton.tooltip = label;
                            break;
                        case Common.ObjectView.TreeViewNotifyType.warn:
                            (this._warningsButton.rootElement.lastElementChild).innerText = this._notificationCounts.warnings.toString();
                            label = toolwindowHelpers.loadString((this._notificationCounts.warnings === 1 ? "SingleWarning" : "MultiWarning"), this._notificationCounts.warnings);
                            this._warningsButton.tooltip = label;
                            break;
                        default:
                            break;
                    }
                };
                ConsoleWindow.prototype.updateNotificationFilter = function () {
                    var resetFilter = false;
                    var showingErrors = this._errorsButton.selected;
                    if(this._notificationFilters.errors !== showingErrors) {
                        this._notificationFilters.errors = showingErrors;
                        resetFilter = true;
                    }
                    var showingWarnings = this._warningsButton.selected;
                    if(this._notificationFilters.warnings !== showingWarnings) {
                        this._notificationFilters.warnings = showingWarnings;
                        resetFilter = true;
                    }
                    var showingMessages = this._messagesButton.selected;
                    if(this._notificationFilters.messages !== showingMessages) {
                        this._notificationFilters.messages = showingMessages;
                        resetFilter = true;
                    }
                    var showingLog = this._isShowingLog;
                    if(this._notificationFilters.log !== showingLog) {
                        this._notificationFilters.log = showingLog;
                        resetFilter = true;
                    }
                    if(resetFilter) {
                        this.resetFilter();
                    }
                };
                ConsoleWindow.prototype.resetFilter = function () {
                    var _this = this;
                    this._listview.setFilter(function (item) {
                        return _this.notificationFilter(item);
                    });
                };
                ConsoleWindow.prototype.onListViewToggle = function (item) {
                    var _this = this;
                    var objectItem = item;
                    if(objectItem.isExpandable) {
                        objectItem.getChildren(this._proxy, function (children) {
                            _this._listview.addItems(children, item);
                            if(_this._onConsoleUpdated) {
                                _this._onConsoleUpdated(children, item);
                            }
                        });
                    }
                };
                ConsoleWindow.prototype.copySelectionToClipboard = function (selectedText) {
                    var selectedText = selectedText || toolwindowHelpers.getSelectedText();
                    if(selectedText) {
                        var compactText = selectedText.replace(/[\r\n]+/g, "\r\n");
                        clipboardData.setData("Text", compactText);
                    }
                };
                ConsoleWindow.prototype.copyItemToClipboard = function (item) {
                    var text = item.getCopyText();
                    clipboardData.setData("Text", text);
                };
                ConsoleWindow.prototype.notificationFilter = function (item) {
                    if(item instanceof Common.ObjectView.TreeViewNotifyItem) {
                        var consoleItem = item;
                        if((consoleItem.notifyType === Common.ObjectView.TreeViewNotifyType.error && !this._notificationFilters.errors) || (consoleItem.notifyType === Common.ObjectView.TreeViewNotifyType.assert && !this._notificationFilters.errors) || (consoleItem.notifyType === Common.ObjectView.TreeViewNotifyType.warn && !this._notificationFilters.warnings) || (consoleItem.notifyType === Common.ObjectView.TreeViewNotifyType.info && !this._notificationFilters.messages) || (consoleItem.notifyType === Common.ObjectView.TreeViewNotifyType.log && !this._notificationFilters.log)) {
                            return false;
                        }
                    }
                    return true;
                };
                ConsoleWindow.prototype.copyAll = function () {
                    var _this = this;
                    var text = this._groupStack[0].getCopyText("", function (item) {
                        return _this.notificationFilter(item);
                    });
                    clipboardData.setData("Text", text);
                };
                ConsoleWindow.prototype.evaluateItemAsType = function (item, viewType) {
                    var _this = this;
                    return item.evaluateAsType(this._proxy, viewType, function (outputObj) {
                        return _this.onConsoleOutput(outputObj);
                    });
                };
                ConsoleWindow.prototype.addToWatch = function (name) {
                    (Plugin).F12.Debugger.addToWatch(name);
                };
                ConsoleWindow.prototype.hasAddToWatch = function () {
                    return (typeof ((Plugin).F12) != "undefined" && typeof ((Plugin).F12.Debugger) != "undefined" && typeof ((Plugin).F12.Debugger.addToWatch) != "undefined");
                };
                ConsoleWindow.prototype.processInput = function (command, onCompleteCallback) {
                    toolwindowHelpers.codeMarker(toolwindowHelpers.codeMarkers.perfBrowserTools_DiagnosticsToolWindowsConsoleEvalBegin);
                    return this.onInput(command, onCompleteCallback);
                };
                ConsoleWindow.prototype.writeError = function (messageId, messageText, fileUrl, lineNumber, columnNumber) {
                    lineNumber += 1;
                    columnNumber += 1;
                    if(messageId) {
                        messageText = messageId + ": " + messageText;
                    }
                    var notifyObject = {
                        inputId: "-1",
                        notifyType: Common.ObjectView.TreeViewNotifyItem.getNotifyTypeString(Common.ObjectView.TreeViewNotifyType.error),
                        message: {
                            messageId: messageId,
                            message: messageText,
                            fileUrl: fileUrl,
                            lineNumber: lineNumber,
                            columnNumber: columnNumber
                        }
                    };
                    this.onConsoleNotification(notifyObject);
                };
                ConsoleWindow.prototype.toggleFilter = function (filterIndex, displayAllShouldDefaultToOn) {
                    if((typeof displayAllShouldDefaultToOn) !== "boolean") {
                        displayAllShouldDefaultToOn = false;
                    }
                    if(filterIndex === Common.ObjectView.TreeViewUtils.consoleFilterId.all) {
                        var onCount = (this._notificationFilters.errors ? 1 : 0) + (this._notificationFilters.warnings ? 1 : 0) + (this._notificationFilters.messages ? 1 : 0) + (this._notificationFilters.log ? 1 : 0);
                        if(onCount === 4 || (onCount > 0 && !displayAllShouldDefaultToOn)) {
                            this._errorsButton.selected = false;
                            this._warningsButton.selected = false;
                            this._messagesButton.selected = false;
                            this._isShowingLog = false;
                            this._notificationFilters = {
                                errors: false,
                                warnings: false,
                                messages: false,
                                log: false
                            };
                        } else {
                            this._errorsButton.selected = true;
                            this._warningsButton.selected = true;
                            this._messagesButton.selected = true;
                            this._isShowingLog = true;
                            this._notificationFilters = {
                                errors: true,
                                warnings: true,
                                messages: true,
                                log: true
                            };
                        }
                        this.resetFilter();
                    } else {
                        switch(filterIndex) {
                            case Common.ObjectView.TreeViewUtils.consoleFilterId.error:
                                this._errorsButton.selected = !this._errorsButton.selected;
                                break;
                            case Common.ObjectView.TreeViewUtils.consoleFilterId.warning:
                                this._warningsButton.selected = !this._warningsButton.selected;
                                break;
                            case Common.ObjectView.TreeViewUtils.consoleFilterId.message:
                                this._messagesButton.selected = !this._messagesButton.selected;
                                break;
                            case Common.ObjectView.TreeViewUtils.consoleFilterId.log:
                                this._isShowingLog = !this._isShowingLog;
                                break;
                            default:
                                return;
                        }
                        this.updateNotificationFilter();
                    }
                };
                ConsoleWindow.prototype.clear = function () {
                    this.onClearHost();
                    this._inputControl.focusOnInput();
                };
                Object.defineProperty(ConsoleWindow.prototype, "notificationFilters", {
                    get: function () {
                        return this._notificationFilters;
                    },
                    enumerable: true,
                    configurable: true
                });
                Object.defineProperty(ConsoleWindow.prototype, "listView", {
                    get: function () {
                        return this._listview;
                    },
                    enumerable: true,
                    configurable: true
                });
                Object.defineProperty(ConsoleWindow.prototype, "inputControl", {
                    get: function () {
                        return this._inputControl;
                    },
                    enumerable: true,
                    configurable: true
                });
                Object.defineProperty(ConsoleWindow.prototype, "intellisenseContext", {
                    get: function () {
                        return this._intellisenseContext;
                    },
                    enumerable: true,
                    configurable: true
                });
                Object.defineProperty(ConsoleWindow.prototype, "atBreakpoint", {
                    get: function () {
                        return this._proxy.atBreakpoint;
                    },
                    enumerable: true,
                    configurable: true
                });
                ConsoleWindow.prototype.onConsoleBeforeMenuLoaded = function () {
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Context_Menu_Loading_Start);
                };
                ConsoleWindow.prototype.onConsoleMenuLoaded = function () {
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Context_Menu_Loading_Stop);
                };
                ConsoleWindow.prototype.onConsoleBeforeRenderingHandler = function () {
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Output_Render_Start);
                    if(this._onConsoleBeforeRendering) {
                        this._onConsoleBeforeRendering();
                    }
                };
                ConsoleWindow.prototype.onConsoleRenderedHandler = function () {
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Output_Render_Stop);
                    if(this._onConsoleRendered) {
                        this._onConsoleRendered();
                    }
                };
                ConsoleWindow.prototype.onConsoleBeforeItemToggled = function () {
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Item_Toggle_Start);
                };
                ConsoleWindow.prototype.onConsoleItemToggled = function () {
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Item_Toggle_Stop);
                };
                ConsoleWindow.prototype.onConsoleBeforeScroll = function () {
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Scroll_Start);
                };
                ConsoleWindow.prototype.onConsoleScrolled = function () {
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Scroll_Stop);
                };
                ConsoleWindow.prototype.fireBuildListBoxStartEvent = function () {
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Intellisense_ListBox_Build_Start);
                };
                ConsoleWindow.prototype.fireBuildListBoxEndEvent = function () {
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Intellisense_ListBox_Build_Stop);
                };
                ConsoleWindow.prototype.fireResetListBoxStartEvent = function () {
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Intellisense_ListBox_Reset_Start);
                };
                ConsoleWindow.prototype.fireResetListBoxEndEvent = function () {
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Intellisense_ListBox_Reset_Stop);
                };
                ConsoleWindow.prototype.fireSetFilterStartEvent = function () {
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Intellisense_Menu_Filter_Start);
                };
                ConsoleWindow.prototype.fireSetFilterEndEvent = function () {
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Intellisense_Menu_Filter_Stop);
                };
                ConsoleWindow.prototype.fireUpdateLayoutStartEvent = function () {
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Intellisense_Menu_Layout_Start);
                };
                ConsoleWindow.prototype.fireUpdateLayoutEndEvent = function () {
                    this.traceWriter.raiseEvent(Common.TraceEvents.Console_Intellisense_Menu_Layout_Stop);
                };
                return ConsoleWindow;
            })();
            Console.ConsoleWindow = ConsoleWindow;            
        })(Tools.Console || (Tools.Console = {}));
        var Console = Tools.Console;
    })(F12.Tools || (F12.Tools = {}));
    var Tools = F12.Tools;
})(F12 || (F12 = {}));
//@ sourceMappingURL=console.js.map

// app.ts
var __extends = this.__extends || function (d, b) {
    function __() { this.constructor = d; }
    __.prototype = b.prototype;
    d.prototype = new __();
};
var F12;
(function (F12) {
    "use strict";
    (function (Tools) {
        (function (Console) {
            var ConsoleApp = (function (_super) {
                __extends(ConsoleApp, _super);
                function ConsoleApp() {
                    _super.apply(this, arguments);

                }
                ConsoleApp.prototype.onStartup = function () {
                    var _this = this;
                    window.setImmediate(function () {
                        toolwindowHelpers.registerThemeChange(_this.hostBridge, [
                            "console.css", 
                            "../common/ObjectView/objectTreeView.css"
                        ], true);
                    });
                    Plugin.addEventListener("pluginready", function () {
                        _this.console = new Console.ConsoleWindow(_this.hostBridge, _this.diagnosticsBridge);
                        if(_this.onConsoleAppLoaded) {
                            _this.onConsoleAppLoaded();
                        }
                    });
                };
                return ConsoleApp;
            })(Common.App);            
            Console.App = new ConsoleApp();
        })(Tools.Console || (Tools.Console = {}));
        var Console = Tools.Console;
    })(F12.Tools || (F12.Tools = {}));
    var Tools = F12.Tools;
})(F12 || (F12 = {}));
//@ sourceMappingURL=app.js.map


// SIG // Begin signature block
// SIG // MIIaqQYJKoZIhvcNAQcCoIIamjCCGpYCAQExCzAJBgUr
// SIG // DgMCGgUAMGcGCisGAQQBgjcCAQSgWTBXMDIGCisGAQQB
// SIG // gjcCAR4wJAIBAQQQEODJBs441BGiowAQS9NQkAIBAAIB
// SIG // AAIBAAIBAAIBADAhMAkGBSsOAwIaBQAEFCcLaFS3S20L
// SIG // ZZ5suXoJVuEK7b8loIIVgjCCBMMwggOroAMCAQICEzMA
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
// SIG // BgEEAYI3AgEVMCMGCSqGSIb3DQEJBDEWBBSwtvL6aHhu
// SIG // X4/HTr3ukXyY0ChZfjBMBgorBgEEAYI3AgEMMT4wPKAi
// SIG // gCAAQwBvAG4AcwBvAGwAZQBNAGUAcgBnAGUAZAAuAGoA
// SIG // c6EWgBRodHRwOi8vbWljcm9zb2Z0LmNvbTANBgkqhkiG
// SIG // 9w0BAQEFAASCAQBPofbFomWVZ7FqqII7PNO1bpcPk0Jf
// SIG // Fs2c/dSy1F5kcZrMv3CPw/c3Oc3uTn8/+owkTxJ7ifua
// SIG // w2Z2aOSA8laiJxuDXtvstJ/x1jndZ5pVmtQMx44xiuww
// SIG // Fef2ZHKRwGrpraM1Sz/s9BNV0IIktCOewYnpoUIIhVQB
// SIG // QTbgAnu5ChWoJ5LN5xd5vK+HLKr9cHBvhHhKVCTfsS0u
// SIG // aeBp1STIP78nq2cNqx0UBpUxVJxScrAJOtc6HRskhk7b
// SIG // m79sszFQkx8VN8nRmF4KSTcgDfFTiVzk6HBRTEQjJG3n
// SIG // 9KfjoBmwnWzSnFZksD7hd4EXCAUU9ImsL4Jq4rXugDid
// SIG // AvrPoYICKDCCAiQGCSqGSIb3DQEJBjGCAhUwggIRAgEB
// SIG // MIGOMHcxCzAJBgNVBAYTAlVTMRMwEQYDVQQIEwpXYXNo
// SIG // aW5ndG9uMRAwDgYDVQQHEwdSZWRtb25kMR4wHAYDVQQK
// SIG // ExVNaWNyb3NvZnQgQ29ycG9yYXRpb24xITAfBgNVBAMT
// SIG // GE1pY3Jvc29mdCBUaW1lLVN0YW1wIFBDQQITMwAAACs5
// SIG // MkjBsslI8wAAAAAAKzAJBgUrDgMCGgUAoF0wGAYJKoZI
// SIG // hvcNAQkDMQsGCSqGSIb3DQEHATAcBgkqhkiG9w0BCQUx
// SIG // DxcNMTMxMDA1MDg1MTExWjAjBgkqhkiG9w0BCQQxFgQU
// SIG // jC8EEPS2gEUZ03Ccv7733AaYuDkwDQYJKoZIhvcNAQEF
// SIG // BQAEggEAKG6pb560xuBU7PSCr03vaSe1NP71aI5sYZ8Z
// SIG // Pyo2SJqsNDWkygFaNzOsByTa1Z6OmgDByF59KN4fA8sz
// SIG // Pi4plh9QQSDhQFXST6AZmHBaup46HiL8v+lSTpFSNHy/
// SIG // IKq9xz559Zn7tcK91cYS4U2B31JhQn6jKtJgvMJv/pxR
// SIG // 0l+Ni0szjPoUWTNYNDM61cO+wvvPji0ejxUNbEp3WPeS
// SIG // nXgmZ9LXrhNGzoqInvB+alD3yICUITOJG7gw0JsyR4YK
// SIG // KGI10T0O2CxYW0O/cJNrThYjm4j0o0CTWAqlsNCHwYNQ
// SIG // 7WygmuGB5o01JLdseICSSzxyIB62rMDDlAp+zdjLeg==
// SIG // End signature block
