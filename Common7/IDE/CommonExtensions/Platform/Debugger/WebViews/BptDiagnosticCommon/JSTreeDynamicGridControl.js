var Common;
(function (Common) {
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
        KeyCodes.F = 70;
        KeyCodes.K = 75;
        KeyCodes.M = 77;
        KeyCodes.O = 79;
        KeyCodes.V = 86;
        KeyCodes.X = 88;
        KeyCodes.Y = 89;
        KeyCodes.Z = 90;
        KeyCodes.MENU = 93;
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
    function blockBrowserAccelerators() {
        document.addEventListener("keydown", function (e) {
            if(e.keyCode === Common.KeyCodes.F5 || e.keyCode === Common.KeyCodes.F6 || (e.keyCode === Common.KeyCodes.F10 && e.shiftKey) || (e.keyCode === Common.KeyCodes.F && e.ctrlKey)) {
                e.preventDefault();
                e.stopPropagation();
                return false;
            }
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
})(Common || (Common = {}));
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
var __extends = this.__extends || function (d, b) {
    function __() { this.constructor = d; }
    __.prototype = b.prototype;
    d.prototype = new __();
};
var Common;
(function (Common) {
    (function (Controls) {
        (function (Grid) {
            (function (Utility) {
                var TreeNodeSort = (function () {
                    function TreeNodeSort() { }
                    TreeNodeSort.stableReverse = function stableReverse(array, comparer) {
                        var result = [];
                        for(var index = array.length - 1; index >= 0; index--) {
                            var firstDiffIndex = index - 1;
                            for(; firstDiffIndex >= 0; firstDiffIndex--) {
                                if(0 !== comparer(array[firstDiffIndex], array[index])) {
                                    break;
                                }
                            }
                            for(var equalIndex = firstDiffIndex + 1; equalIndex <= index; equalIndex++) {
                                result.push(array[equalIndex]);
                            }
                            index = firstDiffIndex + 1;
                        }
                        for(var index = 0; index < result.length; index++) {
                            array[index] = result[index];
                        }
                    };
                    TreeNodeSort.defaultComparer = function defaultComparer(column, order, rowA, rowB) {
                        var v1 = rowA[column.index], v2 = rowB[column.index];
                        if(typeof v1 === "undefined" || v1 === null) {
                            if(typeof v2 === "undefined" || v2 === null) {
                                return 0;
                            } else {
                                return -1;
                            }
                        }
                        return v1.toLocaleUpperCase().localeCompare(v2.toLocaleUpperCase());
                    };
                    TreeNodeSort.sortComparer = function sortComparer(sortOrder, sortColumns, rowA, rowB) {
                        for(var i = 0; i < sortOrder.length; i++) {
                            var orderInfo = sortOrder[i];
                            var column = sortColumns[i];
                            var comparer = column.comparer || Utility.TreeNodeSort.defaultComparer;
                            var result = comparer(column, orderInfo.order, rowA, rowB);
                            if(result === 0) {
                                continue;
                            } else if(orderInfo.order === "desc") {
                                return -result;
                            } else {
                                return result;
                            }
                        }
                        return 0;
                    };
                    return TreeNodeSort;
                })();
                Utility.TreeNodeSort = TreeNodeSort;                
            })(Grid.Utility || (Grid.Utility = {}));
            var Utility = Grid.Utility;
            var TreeInfo = (function () {
                function TreeInfo(gridData, expandStates, toggleFunction) {
                    this.gridData = gridData;
                    this.expandStates = expandStates;
                    this.toggleFunction = toggleFunction;
                }
                return TreeInfo;
            })();
            Grid.TreeInfo = TreeInfo;            
            var ColumnInfo = (function () {
                function ColumnInfo(index, text, tooltip, width, canSortBy, getColumnValue, getCellCSSClass, comparer, defaultSortOrder) {
                    this.index = index;
                    this.text = text;
                    this.tooltip = tooltip;
                    this.width = width;
                    this.canSortBy = canSortBy;
                    this.getColumnValue = getColumnValue;
                    this.getCellCSSClass = getCellCSSClass;
                    this.comparer = comparer;
                    this.hasHTMLContent = false;
                    this.defaultSortOrder = defaultSortOrder || "asc";
                }
                return ColumnInfo;
            })();
            Grid.ColumnInfo = ColumnInfo;            
            var SortOrderInfo = (function () {
                function SortOrderInfo(index, order) {
                    this.index = index;
                    this.order = order;
                }
                return SortOrderInfo;
            })();
            Grid.SortOrderInfo = SortOrderInfo;            
            var TreeNode = (function () {
                function TreeNode(data, expandState) {
                    this.data = data;
                    this.expandState = expandState;
                    this.children = [];
                }
                return TreeNode;
            })();
            Grid.TreeNode = TreeNode;            
            var GutterOptions = (function () {
                function GutterOptions(icon, checkbox) {
                    this.icon = icon;
                    this.checkbox = checkbox;
                }
                return GutterOptions;
            })();
            Grid.GutterOptions = GutterOptions;            
            var GridOptions = (function () {
                function GridOptions(childDataCallback, columns, sortOrders, editCellCallback) {
                    this.childDataCallback = childDataCallback;
                    this.columns = columns;
                    this.sortOrders = sortOrders;
                    this.allowMultiSelect = false;
                    this.allowSortOnMultiColumns = false;
                    this.asyncInit = true;
                    this.autoSort = true;
                    this.coreCssClass = "grid";
                    this.cssClass = "";
                    this.canvasClass = "grid-canvas";
                    this.headerElementClass = "grid-header";
                    this.headerColumnElementClass = "grid-header-column";
                    this.rowClass = "grid-row";
                    this.rowNormalClass = "grid-row-normal";
                    this.rowSelectedClass = "grid-row-selected";
                    this.rowSelectedBlurClass = "grid-row-selected-blur";
                    this.rowCurrentClass = "grid-row-current";
                    this.cellClass = "grid-cell";
                    this.expandStates = [];
                    this.extendViewportBy = 3;
                    this.gutter = new GutterOptions();
                    this.header = true;
                    this.height = "100%";
                    this.initialSelection = false;
                    this.keepSelection = false;
                    this.payloadSize = 200;
                    this.source = null;
                    this.editCellCallback = editCellCallback;
                    this.overflowColumn = false;
                }
                return GridOptions;
            })();
            Grid.GridOptions = GridOptions;            
            var RowIndexInfo = (function () {
                function RowIndexInfo(rowIndex, dataIndex) {
                    this.rowIndex = rowIndex;
                    this.dataIndex = dataIndex;
                }
                return RowIndexInfo;
            })();
            Grid.RowIndexInfo = RowIndexInfo;            
            var Size = (function () {
                function Size(width, height) {
                    this.width = width;
                    this.height = height;
                }
                return Size;
            })();            
            var Range = (function () {
                function Range(start, end) {
                    this.start = start;
                    this.end = end;
                }
                return Range;
            })();            
            var ColumnSizing = (function () {
                function ColumnSizing(active, index, originalWidth, origin) {
                    this.active = active;
                    this.index = index;
                    this.originalWidth = originalWidth;
                    this.origin = origin;
                }
                return ColumnSizing;
            })();            
            var GridControl = (function (_super) {
                __extends(GridControl, _super);
                function GridControl(root, options) {
                                _super.call(this, root);
                    this._options = options;
                    this._canvas = null;
                    this._contentSpacer = null;
                    this._element = null;
                    this._focus = null;
                    this._gutter = null;
                    this._gutterHeader = null;
                    this._header = null;
                    this._headerCanvas = null;
                    this._dataSource = [];
                    this._rows = {
                    };
                    this._columns = [];
                    this._expandStates = null;
                    this._expandedCount = 0;
                    this._sortOrder = [];
                    this._rowInfoMap = {
                    };
                    this._editCellCallback = null;
                    this._selectedRows = null;
                    this._selectionStart = -1;
                    this._selectionCount = 0;
                    this._selectedIndex = -1;
                    this._active = false;
                    this._activeAriaId = null;
                    this._getChildDataCallback = null;
                    this._canvasHeight = 300;
                    this._canvasWidth = 300;
                    this._contentSize = null;
                    this._measurements = {
                    };
                    this._count = 0;
                    this._indentIndex = 0;
                    this._indentLevels = null;
                    this._visibleRange = [];
                    this._columnSizing = null;
                    this._sizingElement = null;
                    this._copyInProgress = false;
                    this._resetScroll = false;
                    this._ignoreScroll = false;
                    this._scrollTop = 0;
                    this._scrollLeft = 0;
                    this._cancelable = null;
                    this.initialize();
                }
                GridControl.TYPE_NAME = "GridControl";
                GridControl.MAX_COPY_SIZE = 1000;
                GridControl.PAYLOAD_SIZE = 200;
                GridControl.EVENT_SELECTED_INDEX_CHANGED = "selectedIndexChanged";
                GridControl.EVENT_ROW_EXPANDED_COLLAPSED = "rowExpandedCollapsed";
                GridControl.INDENT_PER_LEVEL = 16;
                GridControl.ASCENDING_ARROW = "5";
                GridControl.DESCENDING_ARROW = "6";
                GridControl.prototype.initialize = function () {
                    this._element = document.createElement("div");
                    this._element.className = this._options.coreCssClass;
                    this._element.style.height = this._options.height;
                    this.rootElement.appendChild(this._element);
                    this._buildDom();
                    this._contentSize = new Size(300, 400);
                    this._takeMeasurements();
                    this._getChildDataCallback = this._options.childDataCallback || null;
                    this._editCellCallback = this._options.editCellCallback || null;
                    if(this._options.asyncInit) {
                        window.setTimeout(function () {
                            this._attachEvents();
                        }.bind(this), 10);
                    } else {
                        this._attachEvents();
                    }
                    this.initializeDataSource();
                };
                GridControl.prototype.findClosestElement = function (element, selector) {
                    var stop = this._element.parentNode;
                    var closest = element;
                    while(closest && closest !== stop) {
                        if(closest.msMatchesSelector(selector)) {
                            return closest;
                        }
                        closest = closest.parentNode;
                    }
                    return closest;
                };
                GridControl.prototype.fireCustomEvent = function (element, eventName, args) {
                    var customEvent = document.createEvent("Event");
                    customEvent.initEvent(eventName, true, true);
                    (customEvent).customData = args;
                    element.dispatchEvent(customEvent);
                };
                GridControl.prototype.createElementWithClass = function (tagName, className) {
                    var element = document.createElement(tagName);
                    if(className) {
                        element.className = className;
                    }
                    return element;
                };
                GridControl.prototype.createDelegate = function (instance, method, data) {
                    return function () {
                        if(typeof (data) === "undefined") {
                            return method.apply(instance, arguments);
                        } else {
                            var args = Array.prototype.slice.apply(arguments, [
                                0
                            ]);
                            if(data instanceof Array) {
                                args = args.concat(data);
                            } else {
                                args.push(data);
                            }
                            return method.apply(instance, args);
                        }
                    };
                };
                GridControl.expand = function expand(states) {
                    var result = [];
                    if(states.length > 0) {
                        var stack = [];
                        var currState = {
                            level: 1,
                            origCount: states.length,
                            remainingCount: states.length
                        };
                        stack.push(currState);
                        var i = 0;
                        while(i < states.length) {
                            result.push(currState.level);
                            currState.remainingCount--;
                            while(currState.remainingCount === 0) {
                                stack.pop();
                                if(stack.length == 0) {
                                    if(i === (states.length - 1)) {
                                        break;
                                    } else {
                                        throw new Error("invalid descendant counts, nesting not possible");
                                    }
                                }
                                var newState = stack[stack.length - 1];
                                newState.remainingCount -= currState.origCount;
                                currState = newState;
                                if(currState.remainingCount < 0) {
                                    throw new Error("invalid descendant counts, cannot convert to indentation levels");
                                }
                            }
                            var nextCount = Math.abs(states[i]);
                            if(nextCount > 0) {
                                var nextItem = {
                                    level: result[result.length - 1] + 1,
                                    origCount: nextCount,
                                    remainingCount: nextCount
                                };
                                stack.push(nextItem);
                                currState = nextItem;
                            }
                            i++;
                        }
                        if(stack.length > 0) {
                            throw new Error("invalid descendant counts, more input expected");
                        }
                    }
                    return result;
                };
                GridControl.addItemsToTree = function addItemsToTree(dataSource, expandStates, start, count, parentNode) {
                    var end = Math.min(start + count, dataSource.length);
                    for(var i = start; i < end; i++) {
                        var node = new TreeNode(dataSource[i], expandStates[i]);
                        var childrenCount = Math.abs(node.expandState);
                        if(childrenCount > 0) {
                            GridControl.addItemsToTree(dataSource, expandStates, i + 1, childrenCount, node);
                            i += childrenCount;
                        }
                        parentNode.children.push(node);
                    }
                };
                GridControl.walkTree = function walkTree(tree, visit) {
                    if(visit) {
                        visit(tree);
                        var numChildren = 0;
                        var children = tree.children;
                        if(children && (numChildren = children.length)) {
                            for(var i = 0; i < numChildren; i++) {
                                var item = children[i];
                                GridControl.walkTree(item, visit);
                            }
                        }
                    }
                };
                GridControl.makeElementUnselectable = function makeElementUnselectable(element) {
                    element.setAttribute("unselectable", "on");
                    var elements = element.querySelectorAll("*");
                    for(var i = 0; i < elements.length; i++) {
                        var e = elements[i];
                        switch(e.tagName) {
                            case "IFRAME":
                            case "TEXTAREA":
                            case "INPUT":
                            case "SELECT":
                                break;
                            default:
                                e.setAttribute("unselectable", "on");
                        }
                    }
                };
                GridControl.toDecimalLocaleString = function toDecimalLocaleString(value, includeGroupSeparators, cultureInfo) {
                    var zeroPad = function (str, count, left) {
                        for(var l = str.length; l < count; l++) {
                            str = (left ? ('0' + str) : (str + '0'));
                        }
                        return str;
                    };
                    var exponent, nf, split, numberString = value.toString(), right = "";
                    if(cultureInfo) {
                        nf = cultureInfo.numberFormat;
                    } else {
                        nf = Sys.CultureInfo.CurrentCulture.NumberFormat;
                    }
                    split = numberString.split(/e/i);
                    numberString = split[0];
                    exponent = (split.length > 1 ? parseInt(split[1], 10) : 0);
                    split = numberString.split('.');
                    numberString = split[0];
                    right = split.length > 1 ? split[1] : "";
                    if(exponent > 0) {
                        right = zeroPad(right, exponent, false);
                        numberString += right.slice(0, exponent);
                        right = right.substr(exponent);
                    } else if(exponent < 0) {
                        exponent = -exponent;
                        numberString = zeroPad(numberString, exponent + 1, true);
                        right = numberString.slice(-exponent, numberString.length) + right;
                        numberString = numberString.slice(0, -exponent);
                    }
                    if(right.length > 0) {
                        right = nf.NumberDecimalSeparator + right;
                    }
                    if(includeGroupSeparators === true) {
                        var groupSizes = nf.NumberGroupSizes, sep = nf.NumberGroupSeparator, curSize = groupSizes[0], curGroupIndex = 1, stringIndex = numberString.length - 1, ret = "";
                        while(stringIndex >= 0) {
                            if(curSize === 0 || curSize > stringIndex) {
                                if(ret.length > 0) {
                                    return numberString.slice(0, stringIndex + 1) + sep + ret + right;
                                } else {
                                    return numberString.slice(0, stringIndex + 1) + right;
                                }
                            }
                            if(ret.length > 0) {
                                ret = numberString.slice(stringIndex - curSize + 1, stringIndex + 1) + sep + ret;
                            } else {
                                ret = numberString.slice(stringIndex - curSize + 1, stringIndex + 1);
                            }
                            stringIndex -= curSize;
                            if(curGroupIndex < groupSizes.length) {
                                curSize = groupSizes[curGroupIndex];
                                curGroupIndex++;
                            }
                        }
                        return numberString.slice(0, stringIndex + 1) + sep + ret + right;
                    } else {
                        return numberString + right;
                    }
                };
                GridControl.convertValueToDisplayString = function convertValueToDisplayString(value, format) {
                    if(value != null) {
                        if(typeof value === "string") {
                            return value;
                        } else if(value instanceof Date) {
                            return value.localeFormat(format || "G");
                        } else if(typeof value === "number") {
                            if(format) {
                                return value.localeFormat(format);
                            } else {
                                return GridControl.toDecimalLocaleString(value);
                            }
                        } else if(typeof value === "boolean") {
                            return value ? "True" : "False";
                        } else {
                            return value.toString();
                        }
                    }
                    return "";
                };
                GridControl.prototype._getId = function () {
                    return GridControl.TYPE_NAME;
                };
                GridControl.prototype.getSelectionCount = function () {
                    return this._selectionCount;
                };
                GridControl.prototype.getElement = function () {
                    return this._element;
                };
                GridControl.prototype._enhance = function (element) {
                    this._buildDom();
                };
                GridControl.prototype._buildDom = function () {
                    var fragment = document.createDocumentFragment();
                    var gutterOptions = this._options.gutter;
                    var gutterVisible = gutterOptions && (gutterOptions.icon || gutterOptions.checkbox);
                    this._focus = document.createElement("div");
                    this._focus.className = "grid-focus";
                    this._focus.setAttribute("tabIndex", "0");
                    this._focus.setAttribute("role", "grid");
                    fragment.appendChild(this._focus);
                    this._canvas = document.createElement("div");
                    this._canvas.className = this._options.canvasClass;
                    this._contentSpacer = document.createElement("div");
                    this._contentSpacer.className = "grid-content-spacer";
                    this._canvas.appendChild(this._contentSpacer);
                    if(this._options.header) {
                        this._element.classList.add("has-header");
                        this._header = document.createElement("div");
                        this._header.className = this._options.headerElementClass;
                        this._headerCanvas = document.createElement("div");
                        this._headerCanvas.className = "grid-header-canvas";
                        this._header.appendChild(this._headerCanvas);
                        fragment.appendChild(this._header);
                    }
                    if(gutterVisible) {
                        this._element.classList.add("has-gutter");
                        this._gutter = document.createElement("div");
                        this._gutter.className = "grid-gutter";
                        this._canvas.appendChild(this._gutter);
                        if(this._header) {
                            this._gutterHeader = document.createElement("div");
                            this._gutterHeader.className = "grid-gutter-header";
                            this._header.appendChild(this._gutterHeader);
                        }
                    }
                    fragment.appendChild(this._canvas);
                    this._element.appendChild(fragment);
                };
                GridControl.prototype._attachEvents = function () {
                    window.addEventListener("resize", this.createDelegate(this, this._onContainerResize));
                    this._element.addEventListener("mousedown", this.createDelegate(this, this._onContainerMouseDown));
                    this._focus.addEventListener("keydown", this.createDelegate(this, this._onKeyDown));
                    this._focus.addEventListener("focus", this.createDelegate(this, this._onFocus));
                    this._focus.addEventListener("blur", this.createDelegate(this, this._onBlur));
                    this._canvas.addEventListener("mousedown", this.createDelegate(this, this._onRowMouseDown));
                    this._canvas.addEventListener("dblclick", this.createDelegate(this, this._onEditCell));
                    this._canvas.addEventListener("scroll", this.createDelegate(this, this._onCanvasScroll));
                    this._canvas.addEventListener("selectstart", function () {
                        return false;
                    });
                    if(this._header) {
                        this._header.addEventListener("mousedown", this.createDelegate(this, this._onHeaderMouseDown));
                        this._header.addEventListener("mouseup", this.createDelegate(this, this._onHeaderMouseUp));
                        this._header.addEventListener("click", this.createDelegate(this, this._onHeaderClick));
                        this._header.addEventListener("dblclick", this.createDelegate(this, this._onHeaderDblClick));
                    }
                    if(this._gutter) {
                        this._gutter.addEventListener("click", this.createDelegate(this, this._onGutterClick));
                        this._gutter.addEventListener("mouseover", function (e) {
                            var row = this.findClosestElement(e.target, ".grid-gutter-row");
                            if(row) {
                                row.classList.add("grid-gutter-row-hover");
                            }
                        }.bind(this));
                        this._gutter.addEventListener("mouseout", function (e) {
                            var row = this.findClosestElement(e.target, ".grid-gutter-row");
                            if(row) {
                                row.classList.remove("grid-gutter-row-hover");
                            }
                        }.bind(this));
                    }
                };
                GridControl.prototype._mergeExpandStates = function (parentIndex, oldExpandStates, newExpandStates) {
                    var netIncreaseInExpandStates = newExpandStates.length - 1;
                    oldExpandStates.splice(parentIndex + 1, 1);
                    for(var i = 0; i <= netIncreaseInExpandStates; i++) {
                        oldExpandStates.splice(parentIndex + i + 1, 0, newExpandStates[i]);
                    }
                    var countSinceLastParent = 0;
                    for(var i = parentIndex; i >= 0; i--) {
                        var origValue = oldExpandStates[i];
                        if(Math.abs(origValue) > countSinceLastParent) {
                            if(origValue < 0) {
                                oldExpandStates[i] = origValue - netIncreaseInExpandStates;
                            } else {
                                oldExpandStates[i] = origValue + netIncreaseInExpandStates;
                            }
                            countSinceLastParent = 0;
                        } else {
                            countSinceLastParent++;
                        }
                    }
                };
                GridControl.prototype._takeMeasurements = function () {
                    var cssClass = this._options.coreCssClass;
                    if(this._options.cssClass) {
                        cssClass += " " + this._options.cssClass;
                    }
                    var measurementContainer = this.createElementWithClass("div", cssClass);
                    measurementContainer.style.position = "absolute";
                    measurementContainer.style.left = "-5000px";
                    measurementContainer.style.top = "-5000px";
                    measurementContainer.style.width = "1000px";
                    measurementContainer.style.height = "500px";
                    document.body.appendChild(measurementContainer);
                    var row = this.createElementWithClass("div", this._options.rowClass);
                    row.classList.add(this._options.rowNormalClass);
                    measurementContainer.appendChild(row);
                    var cell = this.createElementWithClass("div", this._options.cellClass);
                    cell.style.width = "100px";
                    cell.innerText = "1";
                    row.appendChild(cell);
                    this._measurements.rowHeight = row.offsetHeight;
                    this._measurements.cellOffset = cell.offsetWidth - 100;
                    cell.innerText = "1\n1";
                    this._measurements.textLineHeight = row.offsetHeight - this._measurements.rowHeight;
                    var textUnit = this.createElementWithClass("div");
                    textUnit.style.overflow = "hidden";
                    textUnit.style.width = "1em";
                    textUnit.style.height = "1ex";
                    cell.appendChild(textUnit);
                    this._measurements.unitEx = textUnit.offsetHeight;
                    var gutter = this.createElementWithClass("div", "grid-gutter");
                    gutter.appendChild(this.createElementWithClass("div", "grid-gutter-row grid-gutter-row-selected"));
                    measurementContainer.appendChild(gutter);
                    if(this._gutter) {
                        this._measurements.gutterWidth = gutter.clientWidth;
                    } else {
                        this._measurements.gutterWidth = 0;
                    }
                    measurementContainer.style.overflow = "scroll";
                    this._measurements.scrollbarWidth = measurementContainer.offsetWidth - measurementContainer.clientWidth;
                    document.body.removeChild(measurementContainer);
                };
                GridControl.prototype.initializeDataSource = function () {
                    var canvas;
                    if(this._resetScroll) {
                        this._ignoreScroll = true;
                        try  {
                            canvas = this._canvas;
                            canvas.scrollTop = 0;
                            canvas.scrollLeft = 0;
                            this._scrollLeft = 0;
                            this._scrollTop = 0;
                            this._resetScroll = false;
                        }finally {
                            this._ignoreScroll = false;
                        }
                    }
                    this.setDataSource(this._options.source, this._options.expandStates, this._options.columns, this._options.sortOrders);
                    if(this.getExpandedCount() > 0) {
                        if(this._options.keepSelection && this._selectedIndex >= 0) {
                            this._selectRow(Math.min(this._selectedIndex, this.getExpandedCount() - 1));
                        } else {
                            this._selectRow(this._options.initialSelection !== false ? 0 : -1);
                        }
                    } else {
                        this.setSelectedRowIndex(-1);
                    }
                };
                GridControl.prototype.activateWithDynamicData = function (count) {
                    this.setDataSource([], [], this._options.columns, null);
                    this._count = count;
                    this._expandedCount = count;
                    this._expandStates = [
                        0
                    ];
                };
                GridControl.prototype.setDataSource = function (source, expandStates, columns, sortOrder, selectedIndex) {
                    var _this = this;
                    var i, l, count;
                    this._dataSource = source || [];
                    this._count = count = this._dataSource.length;
                    if(expandStates) {
                        this._expandStates = expandStates;
                        this._indentLevels = GridControl.expand(expandStates);
                    } else {
                        this._indentLevels = null;
                        this._expandStates = null;
                    }
                    this._expandedCount = count;
                    this._updateRanges();
                    this._columns = [];
                    if(columns) {
                        var defaultGetCellContents = function (rowInfo, dataIndex, expandedState, level, column, indentIndex, columnOrder) {
                            return _this._drawCell(rowInfo, dataIndex, expandedState, level, column, indentIndex, columnOrder);
                        };
                        var defaultGetHeaderCellContents = function (column, columnOrder) {
                            return _this._drawHeaderCellValue(column, columnOrder);
                        };
                        var defaultGetColumnValue = function (dataIndex, columnIndex, columnOrder) {
                            return _this.getColumnValue(dataIndex, columnIndex, columnOrder);
                        };
                        for(i = 0 , l = columns.length; i < l; i++) {
                            var column = columns[i];
                            column.index = typeof (column.index) !== "undefined" ? column.index : String(i);
                            column.canSortBy = column.canSortBy !== false;
                            column.canMove = column.canMove !== false;
                            column.width = typeof (column.width) !== "undefined" ? column.width : 100;
                            column.getCellContents = column.getCellContents || defaultGetCellContents;
                            column.getHeaderCellContents = column.getHeaderCellContents || defaultGetHeaderCellContents;
                            column.getColumnValue = column.getColumnValue || defaultGetColumnValue;
                            this._columns.push(column);
                        }
                    }
                    this._sortOrder = [];
                    if(sortOrder) {
                        for(i = 0 , l = sortOrder.length; i < l; i++) {
                            var columnSortOrder = sortOrder[i];
                            if(columnSortOrder.order !== "desc") {
                                columnSortOrder.order = "asc";
                            }
                            this._sortOrder.push(columnSortOrder);
                        }
                    }
                    this._clearSelection();
                    this._determineIndentIndex();
                    if(this._options.asyncInit) {
                        window.setTimeout(function () {
                            return _this._layoutAfterSetDataSource(selectedIndex);
                        }, 0);
                    } else {
                        this._layoutAfterSetDataSource(selectedIndex);
                    }
                };
                GridControl.prototype._layoutAfterSetDataSource = function (selectedIndex) {
                    this.layout();
                    this._ensureSelectedIndex(selectedIndex);
                };
                GridControl.prototype._adjustForDynamicData = function (newRows, newExpandStates, parentIndex) {
                    this._dataSource.splice(parentIndex + 1, 1);
                    for(var i = 0; i < newRows.length; i++) {
                        this._dataSource.splice(parentIndex + i + 1, 0, newRows[i]);
                    }
                    this._mergeExpandStates(parentIndex, this._expandStates, newExpandStates);
                    var count = this._dataSource.length;
                    this._count = count;
                    if(this._expandStates) {
                        this._indentLevels = GridControl.expand(this._expandStates);
                    } else {
                        this._indentLevels = null;
                    }
                    this._expandedCount = count;
                    this._updateRanges();
                    this._clearSelection();
                    this._determineIndentIndex();
                    this.layout();
                };
                GridControl.prototype._ensureSelectedIndex = function (index) {
                    var oldSelectedIndex = this._selectedIndex;
                    if(typeof index === "number") {
                        this._selectedIndex = index;
                    }
                    if(this._selectedIndex >= 0) {
                        if(this._count <= this._selectedIndex) {
                            this._selectedIndex = this._count - 1;
                        }
                        if(this._selectedIndex !== oldSelectedIndex) {
                            this._addSelection(this._selectedIndex);
                        }
                    }
                };
                GridControl.prototype.getRowInfo = function (dataIndex) {
                    return this._rows[dataIndex];
                };
                GridControl.prototype.getRowData = function (dataIndex) {
                    return this._dataSource[dataIndex];
                };
                GridControl.prototype.getColumns = function () {
                    return this._columns || [];
                };
                GridControl.prototype.getSortOrder = function () {
                    return this._sortOrder || [];
                };
                GridControl.prototype._determineIndentIndex = function () {
                    var _columns = this._columns, i, l;
                    for(i = 0 , l = _columns.length; i < l; i++) {
                        if(_columns[i].indent) {
                            this._indentIndex = i;
                            return;
                        }
                    }
                    this._indentIndex = 0;
                };
                GridControl.prototype._getDataIndex = function (visibleIndex) {
                    var i, l, lastIndex = -1, ranges = this._visibleRange, range;
                    if(visibleIndex < 0) {
                        return -1;
                    }
                    for(i = 0 , l = ranges.length; i < l; i++) {
                        range = ranges[i];
                        lastIndex += range.end - range.start + 1;
                        if(visibleIndex <= lastIndex) {
                            return range.end - lastIndex + visibleIndex;
                        }
                    }
                    return visibleIndex;
                };
                GridControl.prototype._getRowIndex = function (dataIndex) {
                    var i, l, result = 0, ranges = this._visibleRange, range;
                    for(i = 0 , l = ranges.length; i < l; i++) {
                        range = ranges[i];
                        if(dataIndex >= range.start) {
                            if(dataIndex <= range.end) {
                                return result + dataIndex - range.start;
                            }
                        } else {
                            break;
                        }
                        result += range.end - range.start + 1;
                    }
                    return -Math.max(0, result - 1);
                };
                GridControl.prototype._updateRanges = function () {
                    var i = 0, first = 0, l = this._count, newRanges = [], count = 0;
                    if(this._expandStates) {
                        while(i < l) {
                            var state = this._expandStates[i];
                            if(state < 0) {
                                newRanges[newRanges.length] = new Range(first, i);
                                count += (i - first) + 1;
                                i += 1 - state;
                                first = i;
                            } else {
                                i++;
                            }
                        }
                        if(first < l) {
                            newRanges[newRanges.length] = new Range(first, l - 1);
                            count += (l - first);
                        }
                    } else {
                        count = l;
                        newRanges[newRanges.length] = new Range(0, count);
                    }
                    this._expandedCount = count;
                    this._visibleRange = newRanges;
                };
                GridControl.prototype.expandNode = function (dataIndex) {
                    var _this = this;
                    if(this._dataSource[dataIndex + 1].isPlaceholder) {
                        this._getChildDataCallback(this._dataSource[dataIndex], function (dynamicData) {
                            if(dynamicData !== null) {
                                _this._adjustForDynamicData(dynamicData.itemsWithPlaceholders, dynamicData.expandStates, dataIndex);
                            }
                        });
                    }
                    if(this._expandStates) {
                        var state = this._getExpandState(dataIndex);
                        if(state < 0) {
                            this._expandStates[dataIndex] = -state;
                            this._updateRanges();
                            var row = this._rows[dataIndex];
                            if(row) {
                                row.isDirty = true;
                            }
                            this._onExpandedCollapsed(true);
                        }
                    }
                };
                GridControl.prototype.collapseNode = function (dataIndex) {
                    if(this._expandStates) {
                        var state = this._expandStates[dataIndex];
                        if(state > 0) {
                            this._expandStates[dataIndex] = -state;
                            this._updateRanges();
                            var row = this._rows[dataIndex];
                            if(row) {
                                row.isDirty = true;
                            }
                            this._onExpandedCollapsed(false);
                        }
                    }
                };
                GridControl.prototype.expandAllNodes = function () {
                    var i = 0, l = this._count, states = this._expandStates, result = false, rows = this._rows;
                    if(states) {
                        while(i < l) {
                            var state = states[i];
                            if(state < 0) {
                                states[i] = -state;
                                result = true;
                                var row = rows[i];
                                if(row) {
                                    row.isDirty = true;
                                }
                            }
                            i++;
                        }
                        if(result) {
                            this._updateRanges();
                            this._onExpandedCollapsed(true);
                        }
                    }
                    return result;
                };
                GridControl.prototype.collapseAllNodes = function () {
                    var i = 0, l = this._count, states = this._expandStates, result = false, rows = this._rows;
                    if(states) {
                        while(i < l) {
                            var state = states[i];
                            if(state > 0) {
                                states[i] = -state;
                                result = true;
                                var row = rows[i];
                                if(row) {
                                    row.isDirty = true;
                                }
                            }
                            i++;
                        }
                        if(result) {
                            this._updateRanges();
                            this._onExpandedCollapsed(false);
                        }
                    }
                    return result;
                };
                GridControl.prototype.expandAll = function () {
                    var _this = this;
                    this._updateExpansionStateAndRedraw(function () {
                        return _this.expandAllNodes();
                    });
                };
                GridControl.prototype.collapseAll = function () {
                    var _this = this;
                    this._updateExpansionStateAndRedraw(function () {
                        return _this.collapseAllNodes();
                    });
                };
                GridControl.prototype._updateExpansionStateAndRedraw = function (action) {
                    var dataIndex, oldSelectedIndex = this._selectedIndex;
                    if(oldSelectedIndex >= 0) {
                        dataIndex = this._getDataIndex(oldSelectedIndex);
                    }
                    action();
                    if(oldSelectedIndex >= 0) {
                        this._clearSelection();
                        this._addSelection(Math.abs(this._getRowIndex(dataIndex)));
                    }
                    this._layoutContentSpacer();
                    this._redraw();
                };
                GridControl.prototype.tryToggle = function (expand, shiftKey) {
                    var state;
                    if(!this._expandStates || this._selectedIndex < 0 || this.getExpandedCount() <= 0) {
                        return false;
                    }
                    var dataIndex = this._getDataIndex(this._selectedIndex);
                    var row = this._rows[dataIndex];
                    if(!row) {
                        return false;
                    }
 {
                        state = this._getExpandState(dataIndex);
                        if(state !== 0) {
                            if(expand) {
                                if(state < 0) {
                                    this.expandNode(dataIndex);
                                } else {
                                    return false;
                                }
                            } else {
                                if(state > 0) {
                                    this.collapseNode(dataIndex);
                                } else {
                                    return false;
                                }
                            }
                            this._clearSelection();
                            this._addSelection(this._selectedIndex);
                            this._layoutContentSpacer();
                            this._redraw();
                            return true;
                        }
                    }
                    return false;
                };
                GridControl.prototype._getVisibleRowIndices = function () {
                    var top = this._scrollTop, bottom = top + this._canvasHeight;
                    return this.calculateVisibleRowIndices(top, bottom);
                };
                GridControl.prototype.calculateVisibleRowIndices = function (top, bottom) {
                    var count = this.getExpandedCount() - 1, rh = this._measurements.rowHeight;
                    return {
                        first: Math.min(count, Math.max(0, Math.ceil(top / rh))),
                        last: Math.min(count, Math.floor(bottom / rh) - 1)
                    };
                };
                GridControl.prototype._getRowIntoView = function (rowIndex, force) {
                    if(force) {
                        var index = Math.max(0, Math.min(rowIndex || 0, this.getExpandedCount() - 1));
                        this._canvas.scrollTop = this.getRowTop(index);
                        return true;
                    }
                    var visibleIndices = this._getVisibleRowIndices();
                    var firstIndex = visibleIndices.first;
                    var lastIndex = visibleIndices.last;
                    var count = lastIndex - firstIndex;
                    if(rowIndex < firstIndex || rowIndex > lastIndex) {
                        if(this._selectedIndex > firstIndex) {
                            firstIndex = Math.max(rowIndex - count, 0);
                        } else {
                            firstIndex = Math.max(0, Math.min(rowIndex + count, this.getExpandedCount() - 1) - count);
                        }
                        this._canvas.scrollTop = this.getRowTop(firstIndex);
                        return true;
                    }
                    return false;
                };
                GridControl.prototype.getSelectedRowIntoView = function (force) {
                    return this._getRowIntoView(this._selectedIndex, force);
                };
                GridControl.prototype._getRowIntoViewCenter = function (rowIndex) {
                    var scrollTop = this.getRowTop(rowIndex);
                    scrollTop = scrollTop - this._canvasHeight / 2;
                    var maxScrollTop = this._canvas.scrollHeight - this._canvasHeight;
                    if(scrollTop > maxScrollTop) {
                        scrollTop = maxScrollTop;
                    }
                    var minScrollTop = 0;
                    if(scrollTop < minScrollTop) {
                        scrollTop = minScrollTop;
                    }
                    if(this._canvas.scrollTop != scrollTop) {
                        this._canvas.scrollTop = scrollTop;
                        return true;
                    }
                    return false;
                };
                GridControl.prototype.getSelectedRowIntoViewCenter = function () {
                    return this._getRowIntoViewCenter(this._selectedIndex);
                };
                GridControl.prototype.cacheRows = function (aboveRange, visibleRange, belowRange) {
                };
                GridControl.prototype._updateViewport = function (includeNonDirtyRows) {
                    var resultCount = this._count, above = [], below = [], visible = [], states = this._expandStates || [], maxIndex = this.getExpandedCount() - 1;
                    var visibleIndices = this._getVisibleRowIndices();
                    var firstIndex = visibleIndices.first;
                    var lastIndex = visibleIndices.last;
                    firstIndex = Math.max(0, firstIndex - this._options.extendViewportBy);
                    lastIndex = Math.min(maxIndex, lastIndex + this._options.extendViewportBy);
                    var cachingStart = Math.max(0, firstIndex - this._options.payloadSize);
                    var cachingEnd = Math.min(maxIndex, lastIndex + this._options.payloadSize);
                    var dataIndex = this._getDataIndex(cachingStart);
                    var lastVisible = firstIndex;
                    for(var i = cachingStart; i <= cachingEnd && dataIndex < resultCount; i++) {
                        if(i < firstIndex) {
                            above[above.length] = new RowIndexInfo(i, dataIndex);
                        } else if(i > lastIndex) {
                            below[below.length] = new RowIndexInfo(i, dataIndex);
                        } else {
                            visible[visible.length] = new RowIndexInfo(i, dataIndex);
                            lastVisible = i;
                        }
                        var nodeState = states[dataIndex];
                        if(nodeState < 0) {
                            dataIndex += (1 - nodeState);
                        } else {
                            dataIndex++;
                        }
                    }
                    this.cacheRows(above, visible, below);
                    this._drawRows(visible, includeNonDirtyRows);
                };
                GridControl.prototype._cleanUpRows = function () {
                    var rows = this._rows, hasGutter = this._gutter, dataIndex;
                    for(dataIndex in rows) {
                        var row = rows[dataIndex];
                        if(row.row.parentElement) {
                            row.row.parentElement.removeChild(row.row);
                        }
                        if(hasGutter && row.gutterRow.parentElement) {
                            row.gutterRow.parentElement.removeChild(row.gutterRow);
                        }
                    }
                    this._rows = {
                    };
                };
                GridControl.prototype._drawRows = function (visibleRange, includeNonDirtyRows) {
                    var states = this._expandStates, expandedState = 0, level = 0, hasGutter = this._gutter, canvasDom = this._canvas, gutterCanvasDom, updateRow;
                    var fragment = document.createDocumentFragment();
                    var gutterFragment = null;
                    if(hasGutter) {
                        gutterCanvasDom = this._gutter;
                        gutterFragment = document.createDocumentFragment();
                    }
                    var existingRows = this._rows;
                    var newRows = {
                    };
                    this._rows = newRows;
                    var visibleRowCount = visibleRange.length;
                    for(var i = 0; i < visibleRowCount; i++) {
                        var range = visibleRange[i];
                        var rowIndex = range.rowIndex;
                        var dataIndex = range.dataIndex;
                        var row = existingRows[dataIndex];
                        if(row) {
                            updateRow = (row.rowIndex !== rowIndex);
                            if(updateRow) {
                                row.rowIndex = rowIndex;
                            } else {
                                updateRow = row.isDirty;
                                delete row.isDirty;
                            }
                            if(includeNonDirtyRows) {
                                updateRow = true;
                            }
                            delete existingRows[dataIndex];
                        } else {
                            updateRow = true;
                            var rowElement = this.createElementWithClass("div", this._options.rowClass);
                            rowElement.classList.add(this._options.rowNormalClass);
                            rowElement.id = "row_" + this._getId() + "_" + rowIndex;
                            fragment.appendChild(rowElement);
                            var rowInfo = {
                                rowIndex: rowIndex,
                                dataIndex: dataIndex,
                                row: rowElement
                            };
                            if(hasGutter) {
                                var gutterRowElement = this.createElementWithClass("div", "grid-gutter-row grid-gutter-row-normal");
                                gutterFragment.appendChild(gutterRowElement);
                                this._rowInfoMap[gutterRowElement.uniqueID] = rowInfo;
                                rowInfo.gutterRow = gutterRowElement;
                            }
                            this._rowInfoMap[rowElement.uniqueID] = rowInfo;
                            row = rowInfo;
                        }
                        newRows[dataIndex] = row;
                        if(updateRow) {
                            if(states) {
                                expandedState = this._getExpandState(dataIndex);
                                level = this.indentLevel(dataIndex);
                            }
                            this._updateRow(row, rowIndex, dataIndex, expandedState, level);
                        }
                    }
                    for(var existingRowIdx in existingRows) {
                        row = existingRows[existingRowIdx];
                        if(hasGutter) {
                            delete this._rowInfoMap[row.gutterRow.uniqueID];
                            row.gutterRow.parentElement.removeChild(row.gutterRow);
                        }
                        delete this._rowInfoMap[row.row.uniqueID];
                        row.row.parentElement.removeChild(row.row);
                    }
                    canvasDom.appendChild(fragment);
                    if(hasGutter) {
                        gutterCanvasDom.appendChild(gutterFragment);
                    }
                };
                GridControl.prototype.updateRow = function (rowIndex, dataIndex) {
                    var expandedState = 0, level = 0;
                    if(typeof dataIndex === "undefined" || dataIndex < 0) {
                        dataIndex = this._getDataIndex(rowIndex);
                    } else if(typeof rowIndex === "undefined" || rowIndex < 0) {
                        rowIndex = this._getRowIndex(dataIndex);
                    }
                    var rowInfo = this._rows[dataIndex];
                    if(rowInfo) {
                        if(this._expandStates) {
                            expandedState = this._getExpandState(dataIndex);
                            level = this.indentLevel(dataIndex);
                        }
                        this._updateRow(rowInfo, rowIndex, dataIndex, expandedState, level);
                    }
                };
                GridControl.prototype._updateRow = function (rowInfo, rowIndex, dataIndex, expandedState, level) {
                    var indentIndex = this._indentIndex;
                    if(this._gutter) {
                        var gutterOptions = this._options.gutter;
                        var gutterRow = rowInfo.gutterRow;
                        var gutterRowElem = gutterRow.firstElementChild;
                        gutterRowElem.style.top = this.getRowTop(rowIndex) + "px";
                        gutterRowElem.style.left = "0px";
                        gutterRowElem.style.width = (this._measurements.gutterWidth) + "px";
                        gutterRowElem.style.height = (this._measurements.rowHeight) + "px";
                        if(gutterOptions.checkbox) {
                            var gutterCheckbox = this.createElementWithClass("input", "checkbox " + (gutterOptions.checkbox.cssClass || ""));
                            gutterCheckbox.setAttribute("type", "checkbox");
                            var gutterCheckboxCellElem = this.createElementWithClass("div", "grid-gutter-cell grid-gutter-checkbox");
                            gutterCheckboxCellElem.appendChild(gutterCheckbox[0]);
                            gutterRowElem.appendChild(gutterCheckboxCellElem);
                        }
                        if(gutterOptions.icon) {
                            var gutterIconCss = "grid-gutter-cell grid-gutter-icon ";
                            if(typeof gutterOptions.icon.cssClass !== "undefined") {
                                gutterIconCss += gutterOptions.icon.cssClass + " ";
                            }
                            if(typeof gutterOptions.icon.index !== "undefined") {
                                gutterIconCss += (this.getColumnValue(dataIndex, gutterOptions.icon.index, -1) || "") + " ";
                            }
                            if(gutterOptions.icon.ownerDraw !== false) {
                                gutterIconCss += (this._getGutterIconClass(rowIndex, dataIndex, expandedState, level) || "");
                            }
                            var gutterIconElem = this.createElementWithClass("div", gutterIconCss);
                            gutterRowElem.appendChild(gutterIconElem);
                        }
                        this._drawGutterCell(rowInfo, rowIndex, dataIndex, expandedState, level);
                    }
                    var rowElement = rowInfo.row;
                    rowElement.innerHTML = "";
                    rowElement.style.top = this.getRowTop(rowIndex) + "px";
                    rowElement.style.left = this._measurements.gutterWidth + "px";
                    rowElement.style.height = (this._measurements.rowHeight) + "px";
                    if(this._options.overflowColumn === false) {
                        rowElement.style.width = isNaN(this._contentSize.width) ? "" : (this._contentSize.width + 2) + "px";
                    } else {
                        rowElement.style.minWidth = isNaN(this._contentSize.width) ? "" : (this._contentSize.width + 2) + "px";
                    }
                    var columns = this._columns;
                    for(var i = 0, l = columns.length; i < l; i++) {
                        var column = columns[i];
                        if(column.hidden) {
                            continue;
                        }
                        var cellElement = column.getCellContents(rowInfo, dataIndex, expandedState, level, column, indentIndex, i);
                        if(cellElement) {
                            rowElement.appendChild(cellElement);
                        }
                    }
                    GridControl.makeElementUnselectable(rowElement);
                    if(this._gutter) {
                        GridControl.makeElementUnselectable(gutterRowElem);
                    }
                    this._updateRowSelectionStyle(rowInfo, this._selectedRows, this._selectedIndex);
                };
                GridControl.prototype._getGutterIconClass = function (rowIndex, dataIndex, expandedState, level) {
                    return "";
                };
                GridControl.prototype._drawGutterCell = function (rowInfo, rowIndex, dataIndex, expandedState, level) {
                };
                GridControl._setTooltip = function _setTooltip(element, value, height) {
                    var tooltip = {
                        content: value.replace(/[<>]/g, function ($0, $1, $2) {
                            return ($0 === "<") ? "&lt;" : "&gt;";
                        }),
                        height: height
                    };
                    tooltip.content = this._textSplit(tooltip.content, 64);
                    element.setAttribute("data-plugin-vs-tooltip", JSON.stringify(tooltip));
                };
                GridControl._textSplit = function _textSplit(str, limit) {
                    if(str.indexOf("<br/>") >= 0) {
                        return str;
                    }
                    if(str.length <= limit) {
                        return str;
                    }
                    var breakPositon = str.lastIndexOf(" ", limit);
                    if(breakPositon !== -1) {
                        str = str.substring(0, breakPositon) + "<br/>" + str.substring(breakPositon + 1);
                    } else {
                        breakPositon = limit;
                        str = str.substring(0, breakPositon) + "<br/>" + str.substring(breakPositon);
                    }
                    var next = breakPositon + "<br/>".length;
                    return str.substring(0, next) + this._textSplit(str.substring(next), limit);
                };
                GridControl.prototype.getColumnPixelIndent = function (level) {
                    return level * GridControl.INDENT_PER_LEVEL;
                };
                GridControl.prototype.addTreeIconWithIndent = function (cellElement, expandedState, level, column) {
                    var indent = (this.getColumnPixelIndent(level) - 13);
                    column.indentOffset = indent;
                    if(expandedState !== 0) {
                        var treeIcon = this.createElementWithClass("div", "icon grid-tree-icon");
                        treeIcon.style.left = indent + "px";
                        cellElement.appendChild(treeIcon);
                        if(expandedState > 0) {
                            treeIcon.classList.add("icon-tree-expanded");
                        } else {
                            treeIcon.classList.add("icon-tree-collapsed");
                        }
                    }
                    cellElement.style.textIndent = this.getColumnPixelIndent(level) + "px";
                };
                GridControl.prototype._drawCell = function (rowInfo, dataIndex, expandedState, level, column, indentIndex, columnOrder) {
                    var width = column.width || 20, href;
                    var cellElement = this.createElementWithClass("div", this._options.cellClass);
                    cellElement.style.width = isNaN(width) ? String(width) : width + "px";
                    if(typeof column.hrefIndex !== "undefined") {
                        href = this.getColumnValue(dataIndex, column.hrefIndex, -1);
                    }
                    var value = this.getColumnText(dataIndex, column, columnOrder);
                    GridControl._setTooltip(cellElement, column.hasHTMLContent ? "" : value, 65);
                    if(href) {
                        var link = document.createElement("a");
                        link.setAttribute("href", href);
                        link.innerText = value;
                        cellElement.appendChild(link);
                    } else {
                        if(value) {
                            if(column.hasHTMLContent) {
                                cellElement.innerHTML = value;
                            } else {
                                cellElement.innerText = value;
                            }
                        } else {
                            cellElement.innerHTML = "&nbsp;";
                        }
                    }
                    if(columnOrder === indentIndex && level > 0) {
                        this.addTreeIconWithIndent(cellElement, expandedState, level, column);
                    }
                    if(column.getCellCSSClass) {
                        var cellStyle = column.getCellCSSClass(dataIndex, column.index, columnOrder, this._dataSource);
                        if(cellStyle) {
                            var styles = cellStyle.trim().split(" ");
                            for(var index = 0; index < styles.length; index++) {
                                cellElement.classList.add(styles[index]);
                            }
                        }
                    }
                    if(column.rowCss) {
                        cellElement.classList.add(column.rowCss);
                    }
                    return cellElement;
                };
                GridControl.prototype._drawHeader = function () {
                    var columns = this._columns, sortOrder = this._sortOrder;
                    if(this._header) {
                        var fragment = document.createDocumentFragment();
                        for(var i = 0, l = columns.length; i < l; i++) {
                            var column = columns[i];
                            if(column.hidden) {
                                continue;
                            }
                            var headerElement = this.createElementWithClass("div", this._options.headerColumnElementClass);
                            GridControl._setTooltip(headerElement, column.tooltip, 65);
                            headerElement.style.width = (column.width || 20) + "px";
                            (headerElement)._data = {
                                columnIndex: i,
                                header: true
                            };
                            var seperatorElement = this.createElementWithClass("div", "separator");
                            if(column.fixed) {
                                seperatorElement.style.cursor = "auto";
                            }
                            (seperatorElement)._data = {
                                columnIndex: i,
                                separator: true
                            };
                            headerElement.appendChild(seperatorElement);
                            var titleSortDiv = this.createElementWithClass("div", "grid-header-column-title-sort-handle-container");
                            headerElement.appendChild(titleSortDiv);
                            var headerCellElement = column.getHeaderCellContents(column, i);
                            if(column.headerCss) {
                                headerCellElement.classList.add(column.headerCss);
                            }
                            if(column.tooltip) {
                                GridControl._setTooltip(headerCellElement, column.tooltip, 65);
                            }
                            titleSortDiv.appendChild(headerCellElement);
                            var sortElement = this.createElementWithClass("div", "sort-handle");
                            sortOrder.forEach(function (element, index, array) {
                                if(element.index === column.index) {
                                    if(element.order === "asc") {
                                        sortElement.innerHTML = GridControl.ASCENDING_ARROW;
                                    } else if(element.order === "desc") {
                                        sortElement.innerHTML = GridControl.DESCENDING_ARROW;
                                    }
                                    return false;
                                }
                            });
                            titleSortDiv.appendChild(sortElement);
                            fragment.appendChild(headerElement);
                        }
                        this._headerCanvas.innerHTML = "";
                        this._headerCanvas.appendChild(fragment);
                        GridControl.makeElementUnselectable(this._header);
                    }
                };
                GridControl.prototype._drawHeaderCellValue = function (column, columnOrder) {
                    var cellElement = document.createElement("div");
                    cellElement.classList.add("title");
                    if(column.hasHTMLContent) {
                        cellElement.innerHTML = column.text || "&nbsp;";
                    } else {
                        cellElement.innerText = column.text || "";
                    }
                    if(columnOrder === this._indentIndex && !(typeof this._indentLevels === "undefined" || this._indentLevels === null)) {
                        cellElement.classList.add("indented-title");
                    }
                    return cellElement;
                };
                GridControl.prototype._layoutContentSpacer = function () {
                    var width = 0, columns = this._columns;
                    for(var i = 0, l = columns.length; i < l; i++) {
                        if(columns[i].hidden) {
                            continue;
                        }
                        width += (columns[i].width || 20) + this._measurements.cellOffset;
                    }
                    width = width + 2;
                    var height = Math.max(1, this.getTotalDataHeight());
                    this._contentSpacer.style.width = width + "px";
                    this._contentSpacer.style.height = height + "px";
                    if(this._gutter) {
                        this._gutter.style.height = height + "px";
                    }
                    this._ignoreScroll = true;
                    try  {
                        var scrollTop = Math.max(0, Math.min(this._scrollTop, height - this._canvasHeight));
                        if(scrollTop !== this._scrollTop) {
                            this._scrollTop = scrollTop;
                            this._canvas.scrollTop = scrollTop;
                        }
                        var scrollLeft = Math.max(0, Math.min(this._scrollLeft, width - this._canvasWidth));
                        if(scrollLeft !== this._scrollLeft) {
                            this._scrollLeft = scrollLeft;
                            this._canvas.scrollLeft = scrollLeft;
                        }
                    }finally {
                        this._ignoreScroll = false;
                    }
                    this._contentSize.width = width;
                    this._contentSize.height = height;
                };
                GridControl.prototype._layoutHeader = function () {
                    if(this._header) {
                        this._headerCanvas.style.left = this._measurements.gutterWidth - this._scrollLeft + "px";
                    }
                    if(this._gutter) {
                        this._gutter.style.left = this._scrollLeft + "px";
                    }
                };
                GridControl.prototype.layout = function () {
                    this._measureCanvasSize();
                    this._cleanUpRows();
                    this._fixScrollPos();
                    this._layoutContentSpacer();
                    this._updateViewport();
                    this._layoutHeader();
                    this._drawHeader();
                };
                GridControl.prototype._fixScrollPos = function () {
                    var oldIgnoreScroll = this._ignoreScroll;
                    this._ignoreScroll = true;
                    try  {
                        this._canvas.scrollLeft = this._scrollLeft;
                        this._canvas.scrollTop = this._scrollTop;
                    }finally {
                        this._ignoreScroll = oldIgnoreScroll;
                    }
                };
                GridControl.prototype.redraw = function () {
                    this._fixScrollPos();
                    this._redraw(true);
                };
                GridControl.prototype._redraw = function (includeNonDirtyRows) {
                    this._layoutHeader();
                    this._updateViewport(includeNonDirtyRows);
                };
                GridControl.prototype.getColumnValue = function (dataIndex, columnIndex, columnOrder) {
                    return this._dataSource[dataIndex][columnIndex];
                };
                GridControl.prototype.getColumnText = function (dataIndex, column, columnOrder) {
                    var text;
                    var value = column.getColumnValue(dataIndex, column.index, columnOrder, this._dataSource);
                    if(typeof value !== "string") {
                        text = GridControl.convertValueToDisplayString(value, column.format);
                    } else {
                        text = value;
                    }
                    column.maxLength = Math.max(column.maxLength || 0, text.length);
                    return text;
                };
                GridControl.prototype._getExpandState = function (dataIndex) {
                    var result = 0;
                    if(this._expandStates) {
                        if(typeof (this._expandStates[dataIndex]) === "number") {
                            result = this._expandStates[dataIndex];
                        }
                    }
                    return result;
                };
                GridControl.prototype._selectRow = function (rowIndex, dataIndex, options) {
                    var ctrl = options && options.ctrl, shift = options && options.shift, rightClick = options && options.rightClick;
                    if(ctrl) {
                        this._addSelection(rowIndex, dataIndex, {
                            toggle: true
                        });
                    } else if(shift) {
                        this._clearSelection();
                        this._addSelectionRange(rowIndex, dataIndex);
                    } else if(rightClick) {
                        if(!this._selectedRows || !(this._selectedRows.hasOwnProperty(rowIndex))) {
                            this._clearSelection();
                            this._addSelection(rowIndex, dataIndex);
                        } else {
                            this._selectedIndex = rowIndex;
                            this._updateAriaAttribute();
                        }
                    } else {
                        this._clearSelection();
                        this._addSelection(rowIndex, dataIndex);
                    }
                };
                GridControl.prototype._selectAll = function () {
                    if(this._count > 0 && this._options.allowMultiSelect !== false) {
                        this._clearSelection();
                        this._selectionStart = 0;
                        var prevIndex = Math.max(0, this._selectedIndex);
                        this._addSelectionRange(this._count - 1, undefined, {
                            doNotFireEvent: true
                        });
                        this._selectedIndex = prevIndex;
                        this._updateSelectionStyles();
                        this._selectionChanged();
                    }
                };
                GridControl.prototype.getSelectedRowIndex = function () {
                    return this._selectedIndex;
                };
                GridControl.prototype.setSelectedRowIndex = function (selectedRowIndex) {
                    this._clearSelection();
                    this._addSelection(selectedRowIndex);
                };
                GridControl.prototype.getSelectedDataIndex = function () {
                    return this._getDataIndex(this._selectedIndex);
                };
                GridControl.prototype.getSelectedDataIndices = function () {
                    var index, rows = this._selectedRows, indices = [];
                    if(rows) {
                        for(index in rows) {
                            indices[indices.length] = rows[index];
                        }
                    }
                    return indices;
                };
                GridControl.prototype.ensureDataIndexExpanded = function (dataIndex) {
                    var rowIndex = this._getRowIndex(dataIndex);
                    while(rowIndex < 0 || (dataIndex > 0 && rowIndex === 0)) {
                        this.expandNode(this._getDataIndex(-rowIndex));
                        rowIndex = this._getRowIndex(dataIndex);
                    }
                    return rowIndex;
                };
                GridControl.prototype.setSelectedDataIndex = function (dataIndex, expandNodes) {
                    var rowIndex = expandNodes ? this.ensureDataIndexExpanded(dataIndex) : this._getRowIndex(dataIndex);
                    this.setSelectedRowIndex(rowIndex);
                };
                GridControl.prototype._clearSelection = function () {
                    this._selectionCount = 0;
                    this._selectedRows = null;
                };
                GridControl.prototype._addSelection = function (rowIndex, dataIndex, options) {
                    var keepSelectionStart = options && options.keepSelectionStart, doNotFireEvent = options && options.doNotFireEvent, toggle = options && options.toggle;
                    if(this._options.allowMultiSelect === false) {
                        keepSelectionStart = false;
                        this._clearSelection();
                    }
                    if(!this._selectedRows) {
                        this._selectedRows = {
                        };
                    }
                    if(rowIndex >= 0) {
                        var add = true;
                        if(!(this._selectedRows.hasOwnProperty(rowIndex))) {
                            this._selectionCount++;
                        } else if(toggle) {
                            add = false;
                            this._selectionCount = Math.max(0, this._selectionCount - 1);
                            delete this._selectedRows[rowIndex];
                        }
                        if(typeof (dataIndex) !== "number") {
                            dataIndex = this._getDataIndex(rowIndex);
                        }
                        if(add) {
                            this._selectedRows[rowIndex] = dataIndex;
                        }
                        this._selectedIndex = rowIndex;
                        this._updateAriaAttribute();
                        if(this._selectionStart < 0 || !keepSelectionStart) {
                            this._selectionStart = rowIndex;
                        }
                    } else {
                        dataIndex = -1;
                        this._selectedIndex = -1;
                    }
                    if(!doNotFireEvent) {
                        this._updateSelectionStyles();
                        this._selectionChanged();
                        this._selectedIndexChanged(this._selectedIndex, dataIndex);
                    }
                    if(rowIndex >= 0) {
                        this.onSelectRow(rowIndex);
                    }
                };
                GridControl.prototype._addSelectionRange = function (rowIndex, dataIndex, options) {
                    var doNotFireEvent = options && options.doNotFireEvent, prevSelectedDataIndex = -1, selectedDataIndex;
                    if(this._options.allowMultiSelect === false) {
                        this._addSelection(rowIndex, dataIndex);
                    } else {
                        if(this._selectedRows) {
                            prevSelectedDataIndex = this._selectedRows[this._selectedIndex];
                        }
                        if(this._selectionStart < 0) {
                            this._selectionStart = rowIndex;
                        }
                        var start = Math.min(this._selectionStart, rowIndex);
                        var end = Math.max(this._selectionStart, rowIndex);
                        if(typeof (dataIndex) !== "number" || start !== rowIndex) {
                            dataIndex = this._getDataIndex(start);
                        }
                        for(var i = start; i <= end; i++) {
                            this._addSelection(i, dataIndex, {
                                keepSelectionStart: true,
                                doNotFireEvent: true
                            });
                            if(i === rowIndex) {
                                selectedDataIndex = dataIndex;
                            }
                            var nodeState = this._getExpandState(dataIndex);
                            if(nodeState < 0) {
                                dataIndex += (1 - nodeState);
                            } else {
                                dataIndex++;
                            }
                        }
                        this._selectedIndex = rowIndex;
                        this._updateAriaAttribute();
                        if(!doNotFireEvent) {
                            this._updateSelectionStyles();
                            this._selectionChanged();
                            if(prevSelectedDataIndex !== selectedDataIndex) {
                                this._selectedIndexChanged(this._selectedIndex, selectedDataIndex);
                            }
                        }
                    }
                };
                GridControl.prototype._updateAriaAttribute = function () {
                    if(this._active) {
                        var dataIndex = this._getDataIndex(this._selectedIndex);
                        if(dataIndex >= 0) {
                            var rowInfo = this.getRowInfo(dataIndex);
                            if(rowInfo && rowInfo.row) {
                                var id = rowInfo.row.getAttribute("id");
                                if(id !== this._activeAriaId) {
                                    this._focus.setAttribute("aria-activedescendant", id);
                                    this._activeAriaId = id;
                                }
                            }
                        }
                    }
                };
                GridControl.prototype._updateSelectionStyles = function () {
                    var _this = this;
                    if(this._delayedUpdateCookie) {
                        window.clearTimeout(this._delayedUpdateCookie);
                    }
                    this._delayedUpdateCookie = window.setTimeout(function () {
                        var dataIndex, selectedRows = _this._selectedRows, focusIndex = _this._selectedIndex, rows = _this._rows;
                        for(dataIndex in rows) {
                            var rowInfo = rows[dataIndex];
                            _this._updateRowSelectionStyle(rowInfo, selectedRows, focusIndex);
                        }
                    }, 10);
                };
                GridControl.prototype._selectionChanged = function () {
                    this.selectionChanged(this._selectedIndex, this._selectionCount, this._selectedRows);
                    this.fireCustomEvent(this._element, "selectionchanged", [
                        {
                            selectedIndex: this._selectedIndex,
                            selectedCount: this._selectionCount,
                            selectedRows: this._selectedRows
                        }
                    ]);
                };
                GridControl.prototype.selectionChanged = function (selectedIndex, selectedCount, selectedRows) {
                };
                GridControl.prototype._selectedIndexChanged = function (selectedRowIndex, selectedDataIndex) {
                    this.selectedIndexChanged(selectedRowIndex, selectedDataIndex);
                    this.fireCustomEvent(this._element, GridControl.EVENT_SELECTED_INDEX_CHANGED, [
                        selectedRowIndex, 
                        selectedDataIndex
                    ]);
                };
                GridControl.prototype.selectedIndexChanged = function (selectedRowIndex, selectedDataIndex) {
                };
                GridControl.prototype._updateRowSelectionStyle = function (rowInfo, selectedRows, focusIndex) {
                    var rowIndex = rowInfo.rowIndex;
                    var rowElement = rowInfo.row;
                    var gutterElement = rowInfo.gutterRow;
                    rowElement.classList.remove(this._options.rowSelectedClass);
                    rowElement.classList.remove(this._options.rowSelectedBlurClass);
                    rowElement.classList.remove(this._options.rowCurrentClass);
                    if(gutterElement) {
                        gutterElement.classList.remove("grid-gutter-row-selected");
                        gutterElement.classList.remove("grid-gutter-row-selected-blur");
                        gutterElement.classList.remove("grid-gutter-row-current");
                        gutterElement.querySelector("input.checkbox").setAttribute("checked", String(false));
                    }
                    if(selectedRows && selectedRows.hasOwnProperty(rowIndex)) {
                        if(gutterElement) {
                            gutterElement.querySelector("input.checkbox").setAttribute("checked", String(true));
                        }
                        if(this._active) {
                            rowElement.classList.add(this._options.rowSelectedClass);
                            if(gutterElement) {
                                gutterElement.classList.add("grid-gutter-row-selected");
                            }
                        } else {
                            rowElement.classList.add(this._options.rowSelectedBlurClass);
                            if(gutterElement) {
                                gutterElement.classList.add("grid-gutter-row-selected-blur");
                            }
                        }
                    }
                    if(rowIndex === focusIndex) {
                        rowElement.classList.add(this._options.rowCurrentClass);
                        if(gutterElement) {
                            gutterElement.classList.add("grid-gutter-row-current");
                        }
                    }
                };
                GridControl.prototype.focus = function (timeout) {
                    var focusableElement = this._focus;
                    var doSetFocus = function () {
                        try  {
                            focusableElement.focus();
                        } catch (ex) {
                        }
                    };
                    if(typeof timeout === "undefined") {
                        doSetFocus();
                    } else {
                        window.setTimeout(function () {
                            doSetFocus();
                        }, timeout);
                    }
                };
                GridControl.prototype._onContainerMouseDown = function (e) {
                    var targetElement = e.target;
                    if(targetElement.classList.contains("grid-edit-box")) {
                        return;
                    }
                    this.focus(10);
                };
                GridControl.prototype._measureCanvasSize = function () {
                    this._canvasHeight = this._canvas.clientHeight;
                    this._canvasWidth = this._canvas.clientWidth;
                };
                GridControl.prototype._onContainerResize = function (e) {
                    this.layout();
                };
                GridControl.prototype._setupMoveEvents = function () {
                    document.addEventListener("mousemove", this.createDelegate(this, this._onDocumentMouseMove));
                    document.addEventListener("mouseup", this.createDelegate(this, this._onDocumentMouseUp));
                };
                GridControl.prototype._clearMoveEvents = function () {
                    document.removeEventListener("mousemove", null, true);
                    document.removeEventListener("mouseup", null, true);
                };
                GridControl.prototype._onDocumentMouseMove = function (e) {
                    var columnSizing = this._columnSizing;
                    if(columnSizing && columnSizing.active === true) {
                        var delta = e.pageX - columnSizing.origin;
                        var newWidth = Math.max(15, columnSizing.originalWidth + delta);
                        var column = this._columns[columnSizing.index];
                        column.width = newWidth;
                        this._applyColumnSizing(columnSizing.index);
                        this._moveSizingElement(columnSizing.index);
                    }
                };
                GridControl.prototype._onDocumentMouseUp = function (e) {
                    var _this = this;
                    window.setTimeout(function () {
                        _this._tryFinishColumnSizing(false);
                    }, 0);
                    return false;
                };
                GridControl.prototype._onHeaderMouseDown = function (e) {
                    if(e.which !== 1) {
                        return true;
                    }
                    var separator = this.findClosestElement(e.target, ".separator");
                    if(separator && (separator)._data) {
                        var columnIndex = (separator)._data.columnIndex;
                        var column = this._columns[columnIndex];
                        if(!column.fixed) {
                            this._columnSizing = new ColumnSizing(true, columnIndex, column.width, e.pageX);
                            this._moveSizingElement(columnIndex);
                            this._setupMoveEvents();
                            e.stopImmediatePropagation();
                            e.preventDefault();
                            return false;
                        }
                    }
                };
                GridControl.prototype._onHeaderMouseUp = function (e) {
                    return false;
                };
                GridControl.prototype._onHeaderClick = function (e) {
                    var headerColumn = this.findClosestElement(e.target, "." + this._options.headerColumnElementClass);
                    if(headerColumn) {
                        if(!this._columnSizing) {
                            var separator = this.findClosestElement(e.target, ".separator");
                            if(separator && (separator)._data) {
                                return false;
                            } else if((headerColumn)._data) {
                                var columnIndex = (headerColumn)._data.columnIndex;
                                var column = this._columns[columnIndex];
                                if(column.canSortBy && !column.fixed) {
                                    this._sortBy(column, e.shiftKey);
                                }
                            }
                        }
                    }
                };
                GridControl.prototype._onHeaderDblClick = function (e) {
                    var separator = this.findClosestElement(e.target, ".separator");
                    if(separator && (separator)._data) {
                        this._tryFinishColumnSizing(true);
                        var columnIndex = (separator)._data.columnIndex;
                        var column = this._columns[columnIndex];
                        var maxLength = Math.max(column.maxLength || 0, 3);
                        var ratio = 1.1 + 0.7 * Math.exp(-maxLength / 20);
                        var originalWidth = column.width;
                        column.width = (column.indentOffset || 0) + Math.round(maxLength * ratio * this._measurements.unitEx);
                        this._applyColumnSizing(columnIndex, originalWidth, true);
                        return false;
                    }
                };
                GridControl.prototype._moveSizingElement = function (columnIndex) {
                    var left = this._measurements.gutterWidth;
                    if(!this._sizingElement) {
                        if(columnIndex < 0) {
                            return;
                        }
                        this._sizingElement = this.createElementWithClass("div", "grid-column-sizing");
                        this._canvas.appendChild(this._sizingElement);
                    }
                    this._sizingElement.style.height = (this._canvas.clientHeight - 1) + "px";
                    this._sizingElement.style.top = this._scrollTop + "px";
                    if(columnIndex < 0) {
                        this._sizingElement.style.left = "-5000px";
                        this._sizingElement.style.top = "-5000px";
                        this._sizingElement.style.height = 0 + "px";
                    } else {
                        var i = 0;
                        while(i <= columnIndex) {
                            var column = this._columns[i++];
                            if(!column.hidden) {
                                left += column.width;
                            }
                        }
                        this._sizingElement.style.left = (left - 1) + "px";
                    }
                };
                GridControl.prototype._getVisibleColumnIndex = function (columnIndex) {
                    var columnCounter = 0, visibleColumnIndex = 0, length = this._columns.length;
                    if(this._columns[columnIndex].hidden) {
                        return -1;
                    }
                    while(columnCounter < columnIndex) {
                        if(!this._columns[columnCounter].hidden) {
                            visibleColumnIndex++;
                        }
                        columnCounter++;
                    }
                    return visibleColumnIndex;
                };
                GridControl.prototype._applyColumnSizing = function (columnIndex, initialWidth, finish) {
                    var domColumnIndex = this._getVisibleColumnIndex(columnIndex) + 1, column = this._columns[columnIndex], columnSizeChanged = false;
                    initialWidth = initialWidth || -1;
                    if(column) {
                        columnSizeChanged = column.width !== initialWidth;
                        var columnDiv = this.rootElement.querySelector(".grid-header-canvas ." + this._options.headerColumnElementClass + ":nth-child(" + domColumnIndex + ")");
                        columnDiv.style.width = column.width + "px";
                    }
                    if(finish === true) {
                        if(columnSizeChanged) {
                            this.layout();
                        }
                        this._onColumnResize(column);
                    }
                };
                GridControl.prototype._onColumnResize = function (column) {
                    this.fireCustomEvent(this._element, "columnresize", [
                        column
                    ]);
                };
                GridControl.prototype._tryFinishColumnSizing = function (cancel) {
                    var columnSizing = this._columnSizing;
                    if(columnSizing) {
                        if(columnSizing.active === true) {
                            if(!cancel) {
                                this._applyColumnSizing(columnSizing.index, columnSizing.originalWidth, true);
                            }
                            this._moveSizingElement(-1);
                        }
                        this._columnSizing = null;
                        this._clearMoveEvents();
                    }
                };
                GridControl.prototype._getSortColumns = function (sortOrder) {
                    var columns = this._columns, sortColumns = [];
                    for(var i = 0, l = sortOrder.length; i < l; i++) {
                        var c;
                        var sc = sortOrder[i];
                        columns.forEach(function (element, index, array) {
                            if(element.index === sc.index) {
                                c = element;
                                return false;
                            }
                        });
                        sortColumns.push(c);
                    }
                    return sortColumns;
                };
                GridControl.prototype._sortBy = function (column, add) {
                    var sortOrder = this._sortOrder.slice(0), found = false;
                    if(column) {
                        for(var i = 0, l = sortOrder.length; i < l; i++) {
                            var sc = sortOrder[i];
                            if(sc.index === column.index) {
                                sortOrder.splice(i, 1);
                                found = true;
                                break;
                            }
                        }
                        var sc;
                        if(found) {
                            sc = new SortOrderInfo(sc.index, sc.order === "asc" ? "desc" : "asc");
                        } else {
                            sc = new SortOrderInfo(column.index, column.defaultSortOrder);
                        }
                        if(add && this._options.allowSortOnMultiColumns) {
                            sortOrder.push(sc);
                        } else {
                            sortOrder = [
                                sc
                            ];
                        }
                    }
                    var sortColumns = this._getSortColumns(sortOrder);
                    this._onSort(sortOrder, sortColumns);
                };
                GridControl.prototype._onSort = function (sortOrder, sortColumns) {
                    if(this.onSort(sortOrder, sortColumns) !== false) {
                        this.fireCustomEvent(this._element, "sort", [
                            {
                                sortOrder: sortOrder,
                                sortColumns: sortColumns
                            }
                        ]);
                    }
                };
                GridControl.prototype.onSort = function (sortOrder, sortColumns) {
                    if(this._options.autoSort) {
                        this._trySorting(sortOrder, sortColumns);
                        this._sortOrder = sortOrder;
                        this.layout();
                    }
                    return true;
                };
                GridControl.prototype._trySorting = function (sortOrder, sortColumns) {
                    var _this = this;
                    if(!sortColumns) {
                        sortColumns = this._getSortColumns(sortOrder);
                    }
                    var selectedDatas = [], sumOfSelectedRowIndices = 0;
                    for(var rowIndex in this._selectedRows) {
                        var dataIndex = this._selectedRows[rowIndex];
                        var data = this._dataSource[dataIndex];
                        if(data) {
                            selectedDatas.push(data);
                            sumOfSelectedRowIndices += parseInt(rowIndex);
                        }
                    }
                    var rootNode = new TreeNode(null, null);
                    GridControl.addItemsToTree(this._dataSource, this._expandStates, 0, this._dataSource.length, rootNode);
                    if(this._sortOrder && this._sortOrder.length === 1 && sortOrder.length === 1 && this._sortOrder[0] !== sortOrder[0] && this._sortOrder[0].index === sortOrder[0].index) {
                        if(this._sortOrder[0].order !== sortOrder[0].order) {
                            GridControl.walkTree(rootNode, function (node) {
                                Utility.TreeNodeSort.stableReverse(node.children, function (v1, v2) {
                                    return Utility.TreeNodeSort.sortComparer(sortOrder, sortColumns, v1.data, v2.data);
                                });
                            });
                        }
                    } else {
                        GridControl.walkTree(rootNode, function (node) {
                            node.children.sort(function (v1, v2) {
                                return Utility.TreeNodeSort.sortComparer(sortOrder, sortColumns, v1.data, v2.data);
                            });
                        });
                    }
                    this._dataSource = [];
                    this._expandStates = [];
                    for(var i = 0; i < rootNode.children.length; i++) {
                        GridControl.walkTree(rootNode.children[i], function (node) {
                            _this._dataSource.push(node.data);
                            _this._expandStates.push(node.expandState);
                        });
                    }
                    this._indentLevels = GridControl.expand(this._expandStates);
                    this._updateRanges();
                    if(this._selectionCount > 0) {
                        this._clearSelection();
                        var sumOfNewSelectedRowIndices = 0;
                        for(var i = 0; i < selectedDatas.length; i++) {
                            var dataIndex = this._dataSource.indexOf(selectedDatas[i]);
                            if(dataIndex >= 0) {
                                var dataRowIndex = this._getRowIndex(dataIndex);
                                this._addSelection(dataRowIndex, dataIndex);
                                sumOfNewSelectedRowIndices += dataRowIndex;
                            }
                        }
                        this._scrollTop += (sumOfNewSelectedRowIndices - sumOfSelectedRowIndices) / this._selectionCount * this._measurements.rowHeight;
                    }
                };
                GridControl.prototype._onCanvasScroll = function (e) {
                    var canvas = this._canvas;
                    this._resetScroll = true;
                    this._scrollLeft = canvas.scrollLeft;
                    this._scrollTop = canvas.scrollTop;
                    if(!this._ignoreScroll) {
                        this._redraw();
                    }
                    return false;
                };
                GridControl.prototype.getRowInfoFromEvent = function (e, selector) {
                    var element = this.findClosestElement(e.target, selector);
                    if(element) {
                        return this._rowInfoMap[element.uniqueID];
                    } else {
                        return null;
                    }
                };
                GridControl.prototype._getClickedCell = function (e) {
                    return this.findClosestElement(e.target, ".grid-cell");
                };
                GridControl.prototype._createEditCellBox = function (rowDataIndex, columnIndex, editElement, editCallback) {
                    var previousValue = editElement.innerText;
                    var editBox = this.createElementWithClass("input", "grid-edit-box");
                    editBox.setAttribute("type", "text");
                    editBox.setAttribute("value", previousValue);
                    function commitValue(e) {
                        var data = (editBox).value;
                        editElement.innerText = data;
                        if(editCallback) {
                            editCallback(data, rowDataIndex, columnIndex);
                            e.stopPropagation();
                            e.preventDefault();
                            return false;
                        }
                    }
                    editBox.addEventListener("focusout", function (e) {
                        commitValue(e);
                    });
                    editBox.addEventListener("keydown", function (e) {
                        if(e.keyCode === Common.KeyCodes.ENTER) {
                            commitValue(e);
                        } else if(e.keyCode === Common.KeyCodes.ESCAPE) {
                            editElement.innerText = previousValue;
                            e.stopPropagation();
                            e.preventDefault();
                            return false;
                        }
                    });
                    editElement.innerHTML = "";
                    editElement.appendChild(editBox);
                    editBox.select();
                    editBox.focus();
                };
                GridControl.prototype._onEditCell = function (e) {
                    var targetElement = e.target;
                    if(!targetElement.classList.contains("grid-tree-icon")) {
                        var cellElement = this._getClickedCell(e);
                        if(cellElement && cellElement.classList.contains("grid-cell-editable")) {
                            var rowInfo = this.getRowInfoFromEvent(e, "." + this._options.rowClass);
                            if(rowInfo) {
                                var cells = rowInfo.row.children;
                                var totalCells = cells.length;
                                var columnIndex = -1;
                                for(var index = 0; index < totalCells; index++) {
                                    if(cellElement === cells[index]) {
                                        columnIndex = index;
                                    }
                                }
                                this._createEditCellBox(rowInfo.dataIndex, columnIndex, cellElement, this._editCellCallback);
                            }
                        }
                    }
                };
                GridControl.prototype._onRowMouseDown = function (e) {
                    var rowInfo = this.getRowInfoFromEvent(e, "." + this._options.rowClass);
                    if(rowInfo) {
                        var targetElement = e.target;
                        if(e.which === 1 && targetElement.classList.contains("grid-tree-icon")) {
                            this._onToggle(rowInfo);
                        } else {
                            this._selectRow(rowInfo.rowIndex, rowInfo.dataIndex, {
                                ctrl: e.ctrlKey,
                                shift: e.shiftKey,
                                rightClick: e.which === 3
                            });
                        }
                    }
                };
                GridControl.prototype._onGutterClick = function (e) {
                    var rowInfo = this.getRowInfoFromEvent(e, ".grid-gutter-row"), target;
                    if(rowInfo) {
                        if(!this._selectedRows || typeof (this._selectedRows[rowInfo.rowIndex]) !== "number") {
                            this._selectRow(rowInfo.rowIndex, rowInfo.dataIndex);
                        }
                    }
                };
                GridControl.prototype._onBlur = function (e) {
                    if(e) {
                        var targetElement = e.target;
                        if(targetElement.classList.contains("grid-edit-box")) {
                            e.stopPropagation();
                            return;
                        }
                    }
                    this._active = false;
                    this._updateSelectionStyles();
                };
                GridControl.prototype._onFocus = function (e) {
                    var targetElement = e.target;
                    if(targetElement.classList.contains("grid-edit-box")) {
                        e.stopEventPropagation();
                        return;
                    }
                    this._active = true;
                    this._updateSelectionStyles();
                    this._updateAriaAttribute();
                };
                GridControl.prototype._onKeyDown = function (e) {
                    var bounds = {
                        lo: -1,
                        hi: -1
                    }, keyCode = Common.KeyCodes, canvas = this._canvas;
                    if(this._copyInProgress) {
                        if(e.keyCode === keyCode.ESCAPE) {
                            if(this._cancelable) {
                                this._cancelable.cancel();
                            }
                        }
                        return false;
                    }
                    if(this._count > 0) {
                        bounds = {
                            lo: 0,
                            hi: this.getExpandedCount() - 1
                        };
                    }
                    if(this._selectedIndex < 0) {
                        this._addSelection(bounds.lo);
                    }
                    switch(e.keyCode) {
                        case Common.KeyCodes.A:
                            if(e.ctrlKey) {
                                this._selectAll();
                            } else {
                                return true;
                            }
                            break;
                        case Common.KeyCodes.C:
                            if(e.ctrlKey) {
                                this.onCtrlC();
                            }
                            break;
                        case Common.KeyCodes.ARROW_DOWN:
                            this._clearSelection();
                            if(e.ctrlKey) {
                                if(e.shiftKey) {
                                    this._addSelectionRange(bounds.hi);
                                } else {
                                    this._addSelection(bounds.hi);
                                }
                            } else {
                                if(e.shiftKey) {
                                    this._addSelectionRange(Math.min(this._selectedIndex + 1, bounds.hi));
                                } else {
                                    this._addSelection(Math.min(this._selectedIndex + 1, bounds.hi));
                                }
                            }
                            break;
                        case Common.KeyCodes.ARROW_UP:
                            this._clearSelection();
                            if(e.ctrlKey) {
                                if(e.shiftKey) {
                                    this._addSelectionRange(bounds.lo);
                                } else {
                                    this._addSelection(bounds.lo);
                                }
                            } else {
                                if(e.shiftKey) {
                                    this._addSelectionRange(Math.max(this._selectedIndex - 1, bounds.lo));
                                } else {
                                    this._addSelection(Math.max(this._selectedIndex - 1, bounds.lo));
                                }
                            }
                            break;
                        case Common.KeyCodes.PAGE_DOWN:
                        case Common.KeyCodes.PAGE_UP:
                            var span = canvas.clientHeight;
                            var rowsPerPage = Math.floor(span / this._measurements.rowHeight);
                            this._clearSelection();
                            if(e.keyCode === Common.KeyCodes.PAGE_DOWN) {
                                if(e.shiftKey) {
                                    this._addSelectionRange(Math.min(this._selectedIndex + rowsPerPage, bounds.hi));
                                } else {
                                    this._addSelection(Math.min(this._selectedIndex + rowsPerPage, bounds.hi));
                                }
                            } else {
                                if(e.shiftKey) {
                                    this._addSelectionRange(Math.max(this._selectedIndex - rowsPerPage, bounds.lo));
                                } else {
                                    this._addSelection(Math.max(this._selectedIndex - rowsPerPage, bounds.lo));
                                }
                            }
                            break;
                        case Common.KeyCodes.ARROW_RIGHT:
                            if(!this.tryToggle(true, e.shiftKey)) {
                                this._addSelection(Math.min(this._selectedIndex + 1, bounds.hi));
                            } else {
                                this._clearSelection();
                                this._addSelection(this._selectedIndex);
                            }
                            break;
                        case Common.KeyCodes.ARROW_LEFT:
                            if(!this.tryToggle(false, e.shiftKey)) {
                                this._addSelection(Math.max(this._selectedIndex - 1, bounds.lo));
                            } else {
                                this._clearSelection();
                                this._addSelection(this._selectedIndex);
                            }
                            break;
                        case Common.KeyCodes.HOME:
                            this._clearSelection();
                            if(e.shiftKey) {
                                this._addSelectionRange(bounds.lo);
                            } else {
                                this._addSelection(bounds.lo);
                            }
                            break;
                        case Common.KeyCodes.END:
                            this._clearSelection();
                            if(e.shiftKey) {
                                this._addSelectionRange(bounds.hi);
                            } else {
                                this._addSelection(bounds.hi);
                            }
                            break;
                    }
                    this.getSelectedRowIntoView();
                    e.preventDefault();
                    return false;
                };
                GridControl.prototype._onToggle = function (rowInfo) {
                    if(this._expandStates) {
                        var state = this._getExpandState(rowInfo.dataIndex);
                        if(state !== 0) {
                            if(state > 0) {
                                this.collapseNode(rowInfo.dataIndex);
                            } else if(state < 0) {
                                this.expandNode(rowInfo.dataIndex);
                            }
                            this._clearSelection();
                            this._addSelection(Math.min(rowInfo.rowIndex, this.getExpandedCount() - 1), rowInfo.dataIndex);
                            this._layoutContentSpacer();
                            this._redraw();
                        }
                    }
                };
                GridControl.prototype._onExpandedCollapsed = function (isExpanded) {
                    this.fireCustomEvent(this._element, GridControl.EVENT_ROW_EXPANDED_COLLAPSED, [
                        {
                            isExpanded: isExpanded
                        }
                    ]);
                };
                GridControl.prototype.getExpandStates = function () {
                    return this._expandStates;
                };
                GridControl.prototype.options = function () {
                    return this._options;
                };
                GridControl.prototype.getExpandedCount = function () {
                    return this._expandedCount;
                };
                GridControl.prototype.setCounts = function (n) {
                    this._expandedCount = n;
                    this._count = n;
                };
                GridControl.prototype.updateCounts = function (n) {
                    this._expandedCount += n;
                    this._count += n;
                };
                GridControl.prototype.getVisibleRowIndices = function () {
                    return this._getVisibleRowIndices();
                };
                GridControl.prototype.indentLevel = function (i) {
                    return this._indentLevels[i];
                };
                GridControl.prototype.setVisibleRange = function (range) {
                    this._visibleRange = range;
                };
                GridControl.prototype.addEventListenerToCanvas = function (eventString, caller, handler) {
                    this._canvas.addEventListener(eventString, this.createDelegate(caller, handler));
                };
                GridControl.prototype.onSelectRow = function (rowIndex) {
                };
                GridControl.prototype.widenRows = function (minWidth) {
                    var padding = 4;
                    for(var row in this._canvas.children) {
                        if(row === "0") {
                            continue;
                        }
                        if(this._canvas.children.hasOwnProperty(row) && (this._canvas.children[row]).children) {
                            var rowWidth = 0;
                            for(var cell in (this._canvas.children[row]).children) {
                                if((this._canvas.children[row]).children.hasOwnProperty(cell)) {
                                    rowWidth += (this._canvas.children[row]).children[cell].scrollWidth;
                                }
                            }
                            if(minWidth < rowWidth + padding) {
                                minWidth = rowWidth + padding;
                            }
                        }
                    }
                    for(var row in this._canvas.children) {
                        if(row === "0") {
                            continue;
                        }
                        if(this._canvas.children.hasOwnProperty(row) && (this._canvas.children[row]).children) {
                            var rowElement = this._canvas.children[row];
                            rowElement.style.width = minWidth + "px";
                        }
                    }
                };
                GridControl.prototype.canvasClientWidth = function () {
                    return this._canvas.clientWidth;
                };
                GridControl.prototype.markRowDirty = function (dataIndex) {
                    if(this._rows[dataIndex]) {
                        this._rows[dataIndex].isDirty = true;
                    }
                };
                GridControl.prototype.getMeasurements = function () {
                    return this._measurements;
                };
                GridControl.prototype.getRowTop = function (rowIndex) {
                    return (rowIndex * this._measurements.rowHeight);
                };
                GridControl.prototype.getTotalDataHeight = function () {
                    return this.getExpandedCount() * this._measurements.rowHeight;
                };
                GridControl.prototype.isActive = function () {
                    return this._active;
                };
                GridControl.prototype.getHeaderHeight = function () {
                    return this._options.header ? this._header.clientHeight : 0;
                };
                GridControl.prototype.onCtrlC = function () {
                };
                GridControl.prototype.isEmpty = function () {
                    for(var index in this._rows) {
                        var numIndex = parseInt(index);
                        if(this._rows.hasOwnProperty(numIndex)) {
                            return false;
                        }
                    }
                    return true;
                };
                GridControl.prototype.getCanvas = function () {
                    return this._canvas;
                };
                return GridControl;
            })(Controls.Control);
            Grid.GridControl = GridControl;            
        })(Controls.Grid || (Controls.Grid = {}));
        var Grid = Controls.Grid;
    })(Common.Controls || (Common.Controls = {}));
    var Controls = Common.Controls;
})(Common || (Common = {}));
var Common;
(function (Common) {
    (function (Controls) {
        (function (GridSplitterDirection) {
            GridSplitterDirection._map = [];
            GridSplitterDirection._map[0] = "Horizontal";
            GridSplitterDirection.Horizontal = 0;
            GridSplitterDirection._map[1] = "Vertical";
            GridSplitterDirection.Vertical = 1;
        })(Controls.GridSplitterDirection || (Controls.GridSplitterDirection = {}));
        var GridSplitterDirection = Controls.GridSplitterDirection;
        var GridSplitterControl = (function (_super) {
            __extends(GridSplitterControl, _super);
            function GridSplitterControl(splitterElement, minSize, callback) {
                        _super.call(this, splitterElement);
                this._direction = null;
                this._minSize = (typeof minSize === "number" && minSize > 0) ? minSize : GridSplitterControl._gridSplitterDefaultMinSize;
                this._callback = callback;
                if(!this.rootElement.contains(GridSplitterControl._gridSplitterClass)) {
                    this.rootElement.classList.add(GridSplitterControl._gridSplitterClass);
                }
                this._resizerDisplay = document.createElement("div");
                this._resizerDisplay.className = GridSplitterControl._gridSplitterClass + " " + GridSplitterControl._gridSplitterResizerClass;
                this._resizerDisplay.style.position = "relative";
                this._resizerDisplay.style.display = "none";
                this.rootElement.appendChild(this._resizerDisplay);
                this.rootElement.addEventListener("mousedown", this.onMouseDown.bind(this));
            }
            GridSplitterControl._gridSplitterClass = "gridSplitter";
            GridSplitterControl._gridSplitterResizerClass = "gridSplitter-Resizer";
            GridSplitterControl._gridSplitterVerticalClass = "gridSplitter-Vertical";
            GridSplitterControl._gridSplitterHorizontalClass = "gridSplitter-Horizontal";
            GridSplitterControl._gridSplitterDefaultMinSize = 100;
            Object.defineProperty(GridSplitterControl.prototype, "direction", {
                get: function () {
                    if(this._direction === null) {
                        this._direction = this.getSplitterDirection();
                    }
                    return this._direction;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(GridSplitterControl.prototype, "gridCSS", {
                get: function () {
                    if(!this._gridCSS) {
                        this._gridCSS = this.getParentGridCSS();
                    }
                    return this._gridCSS;
                },
                enumerable: true,
                configurable: true
            });
            GridSplitterControl.prototype.getSplitterDirection = function () {
                var direction;
                if(this.rootElement.classList.contains(GridSplitterControl._gridSplitterVerticalClass)) {
                    direction = GridSplitterDirection.Vertical;
                } else if(this.rootElement.classList.contains(GridSplitterControl._gridSplitterHorizontalClass)) {
                    direction = GridSplitterDirection.Horizontal;
                } else {
                    if(this.rootElement.clientWidth > this.rootElement.clientHeight) {
                        direction = GridSplitterDirection.Vertical;
                    } else {
                        direction = GridSplitterDirection.Horizontal;
                    }
                }
                if(direction == GridSplitterDirection.Vertical) {
                    this._gridIndex = parseInt(this.rootElement.currentStyle.msGridRow, 10) - 1;
                    this._resizerDisplay.className += " " + GridSplitterControl._gridSplitterClass + "-Vertical";
                } else {
                    this._gridIndex = parseInt(this.rootElement.currentStyle.msGridColumn, 10) - 1;
                    this._resizerDisplay.className += " " + GridSplitterControl._gridSplitterClass + "-Horizontal";
                }
                return direction;
            };
            GridSplitterControl.prototype.getParentGridCSS = function () {
                if(this.direction === GridSplitterDirection.Vertical) {
                    return this.rootElement.parentElement.currentStyle.msGridRows;
                } else {
                    return this.rootElement.parentElement.currentStyle.msGridColumns;
                }
            };
            GridSplitterControl.prototype.calculateGridInfo = function () {
                this._gridCSS = this.getParentGridCSS();
                if(!this._gridCSS) {
                    throw new Error(Plugin.Resources.getErrorString("JSPerf.1019"));
                }
                this._gridCSSParts = this._gridCSS.split(" ");
                if(this._gridCSSParts.length >= this._gridIndex && this._gridIndex > 0) {
                    var previous = this._gridCSSParts[this._gridIndex - 1];
                    var current = this._gridCSSParts[this._gridIndex];
                    if(previous.indexOf("fr") === -1 || current.indexOf("fr") === -1) {
                        throw new Error(Plugin.Resources.getErrorString("JSPerf.1020"));
                    }
                    this._gridCSSTotal = (parseFloat(previous) + parseFloat(current));
                } else {
                    throw new Error(Plugin.Resources.getErrorString("JSPerf.1021"));
                }
            };
            GridSplitterControl.prototype.onMouseMove = function (e) {
                var mousePosition = (this.direction === GridSplitterDirection.Vertical ? e.pageY : e.pageX);
                var previous = this.rootElement.previousElementSibling;
                var next = this.rootElement.nextElementSibling;
                var min = 0;
                var max = 0;
                if(this.direction === GridSplitterDirection.Vertical) {
                    min = previous.offsetTop + this._minSize;
                    max = next.offsetTop + next.offsetHeight - this._minSize;
                } else {
                    min = previous.offsetLeft + this._minSize;
                    max = next.offsetLeft + next.offsetWidth - this._minSize;
                }
                var newPostion = mousePosition;
                if(mousePosition < min) {
                    newPostion = min;
                } else if(mousePosition > max) {
                    newPostion = max;
                }
                this._endPosition = newPostion;
                var displayPosition = newPostion - this._startPosition;
                if(this.direction === GridSplitterDirection.Vertical) {
                    this._resizerDisplay.style.top = displayPosition + "px";
                } else {
                    this._resizerDisplay.style.left = displayPosition + "px";
                }
                e.stopImmediatePropagation();
                e.preventDefault();
            };
            GridSplitterControl.prototype.onMouseUp = function (e) {
                this._resizerDisplay.style.display = "none";
                this.rootElement.style.removeProperty("background-color");
                document.body.style.cursor = this._previousCursor;
                var sizePrevious = 0;
                var sizeCurrent = 0;
                if(this.direction === GridSplitterDirection.Vertical) {
                    sizePrevious = this.rootElement.previousElementSibling.clientHeight;
                    sizeCurrent = this.rootElement.nextElementSibling.clientHeight;
                } else {
                    sizePrevious = this.rootElement.previousElementSibling.clientWidth;
                    sizeCurrent = this.rootElement.nextElementSibling.clientWidth;
                }
                var changeInPosition = (this._endPosition - this._startPosition);
                var ratioCurrent = (sizeCurrent - changeInPosition) / (sizePrevious + sizeCurrent);
                if(ratioCurrent > 0 && ratioCurrent < 1) {
                    var newSizePrevious = (1 - ratioCurrent) * this._gridCSSTotal;
                    var newSizeCurrent = ratioCurrent * this._gridCSSTotal;
                    var newGridCSS = "";
                    for(var i = 0; i < this._gridCSSParts.length; i++) {
                        if(i === this._gridIndex - 1) {
                            newGridCSS += newSizePrevious + "fr";
                        } else if(i === this._gridIndex) {
                            newGridCSS += newSizeCurrent + "fr";
                        } else {
                            newGridCSS += this._gridCSSParts[i];
                        }
                        if(i < this._gridCSSParts.length - 1) {
                            newGridCSS += " ";
                        }
                    }
                    if(this.direction === GridSplitterDirection.Vertical) {
                        this.rootElement.parentElement.style.msGridRows = newGridCSS;
                    } else {
                        this.rootElement.parentElement.style.msGridColumns = newGridCSS;
                    }
                    this._gridCSS = newGridCSS;
                    if(this._callback && typeof (this._callback) == "function") {
                        this._callback();
                    }
                }
                document.removeEventListener("mousemove", this._mouseMoveListener, true);
                document.removeEventListener("mouseup", this._mouseUpListener, true);
                e.stopImmediatePropagation();
                e.preventDefault();
            };
            GridSplitterControl.prototype.onMouseDown = function (e) {
                this.calculateGridInfo();
                this._previousCursor = document.body.style.cursor;
                document.body.style.cursor = this.rootElement.currentStyle.cursor;
                this._startPosition = (this.direction === GridSplitterDirection.Vertical ? e.pageY : e.pageX);
                this.rootElement.style.backgroundColor = "transparent";
                this._resizerDisplay.style.display = "block";
                this._resizerDisplay.style.top = "0";
                this._resizerDisplay.style.left = "0";
                this._mouseMoveListener = this.onMouseMove.bind(this);
                this._mouseUpListener = this.onMouseUp.bind(this);
                document.addEventListener("mousemove", this._mouseMoveListener, true);
                document.addEventListener("mouseup", this._mouseUpListener, true);
                e.stopImmediatePropagation();
                e.preventDefault();
            };
            return GridSplitterControl;
        })(Common.Controls.Control);
        Controls.GridSplitterControl = GridSplitterControl;        
    })(Common.Controls || (Common.Controls = {}));
    var Controls = Common.Controls;
})(Common || (Common = {}));
var Common;
(function (Common) {
    (function (Controls) {
        (function (DynamicGrid) {
            var CacheNode = (function () {
                function CacheNode(value, gcGeneration) {
                    this.value = value;
                    this.gcGeneration = gcGeneration;
                }
                return CacheNode;
            })();            
            var ProxyArray = (function () {
                function ProxyArray(adaptor, gate, cacheSize) {
                    this.GCMaxGeneration = 10;
                    this._adaptor = adaptor;
                    this._gate = gate;
                    this._cacheSize = cacheSize;
                    this._size = 0;
                    this._dataSourceGeneration = 0;
                    this.flushCache();
                }
                ProxyArray.prototype.init = function (done) {
                    var _this = this;
                    this._adaptor._call(this._gate + "Count").done(function (count) {
                        _this._size = count;
                        done();
                    });
                };
                ProxyArray.prototype.adaptor = function () {
                    return this._adaptor;
                };
                ProxyArray.prototype.size = function () {
                    return this._size;
                };
                ProxyArray.prototype.flushCache = function () {
                    delete this._cache;
                    this._cache = [];
                    this._gcGeneration = 0;
                    this._objsInCurrentGCGeneration = 0;
                    this._dataSourceGeneration++;
                };
                ProxyArray.prototype.cache = function (indices, done) {
                    var _this = this;
                    var ask = [];
                    var needUpdate = false;
                    this.collectGarbage();
                    indices.every(function (index) {
                        if(_this._cache[index]) {
                            _this._cache[index].gcGeneration = _this._gcGeneration;
                            needUpdate = needUpdate || _this._cache[index].value === null;
                        } else {
                            needUpdate = true;
                            ask.push(index);
                        }
                        return true;
                    });
                    if(ask.length === 0) {
                        done(needUpdate);
                    } else {
                        for(var i = 0; i < ask.length; i++) {
                            this._cache[ask[i]] = new CacheNode(null, 0);
                        }
                        this._adaptor._call(this._gate, ask).done(function (values) {
                            for(var i = 0; i < ask.length; i++) {
                                if(_this._cache[ask[i]]) {
                                    delete _this._cache[ask[i]];
                                }
                                _this._cache[ask[i]] = new CacheNode(values[i], _this._gcGeneration);
                                _this._objsInCurrentGCGeneration++;
                            }
                            done(needUpdate);
                        });
                    }
                };
                ProxyArray.prototype.get = function (index, func) {
                    var _this = this;
                    var currentDS = this.dataSourceGeneration();
                    this.cache([
                        index
                    ], function (needUpdate) {
                        if(currentDS === _this.dataSourceGeneration() && _this._cache[index].value) {
                            func(_this._cache[index].value, needUpdate);
                        }
                    });
                };
                ProxyArray.prototype.isCached = function (index) {
                    if(this._cache[index]) {
                        return true;
                    }
                    return false;
                };
                ProxyArray.prototype.dataSourceGeneration = function () {
                    return this._dataSourceGeneration;
                };
                ProxyArray.prototype.collectGarbage = function () {
                    var keys = Object.keys(this._cache);
                    if(keys.length > this._cacheSize) {
                        this._gcGeneration = (this._gcGeneration + 1) % this.GCMaxGeneration;
                        for(var i = 0; i < keys.length; i++) {
                            if(this._cache[keys[i]].gcGeneration === this._gcGeneration) {
                                delete this._cache[keys[i]];
                            }
                        }
                    }
                    if(this._objsInCurrentGCGeneration > this._cacheSize / this.GCMaxGeneration) {
                        this._gcGeneration = (this._gcGeneration + 1) % this.GCMaxGeneration;
                        this._objsInCurrentGCGeneration = 0;
                    }
                };
                return ProxyArray;
            })();
            DynamicGrid.ProxyArray = ProxyArray;            
            var TreePath = (function () {
                function TreePath(path) {
                    this.path = path;
                    this.externalPath = false;
                }
                TreePath.prototype.at = function (i) {
                    if(i < 0 || i >= this.length()) {
                        throw Error("invalid index");
                    }
                    return this.path[i];
                };
                TreePath.prototype.length = function () {
                    return this.path.length;
                };
                TreePath.prototype.head = function () {
                    if(this.length() === 0) {
                        throw Error("path is empty");
                    }
                    return this.path[0];
                };
                TreePath.prototype.last = function () {
                    if(this.length() === 0) {
                        throw Error("path is empty");
                    }
                    return this.path[this.length() - 1];
                };
                TreePath.prototype.tail = function () {
                    if(this.length() === 0) {
                        throw Error("path is empty");
                    }
                    return new TreePath(this.path.slice(1, this.length()));
                };
                TreePath.prototype.chop = function () {
                    if(this.length() === 0) {
                        throw Error("path is empty");
                    }
                    return new TreePath(this.path.slice(0, this.length() - 1));
                };
                TreePath.prototype.concat = function (tp) {
                    this.path = this.path.concat(tp.path);
                };
                TreePath.prototype.toString = function () {
                    return this.path.toString();
                };
                return TreePath;
            })();
            DynamicGrid.TreePath = TreePath;            
            var GridTreeNode = (function () {
                function GridTreeNode(index, size, parent) {
                    this.index = index;
                    this.size = size;
                    this.children = [];
                    this.parent = parent || null;
                }
                GridTreeNode.prototype.totalSize = function () {
                    var total = this.size;
                    this.children.forEach(function (c) {
                        total += c.totalSize();
                    });
                    return total;
                };
                GridTreeNode.prototype.sort = function () {
                    this.children.sort(function (x, y) {
                        return x.index - y.index;
                    });
                };
                GridTreeNode.prototype.addChild = function (node) {
                    this.children.push(node);
                    this.sort();
                };
                GridTreeNode.prototype.remove = function () {
                    var _this = this;
                    var newChildren = [];
                    this.parent.children.forEach(function (c) {
                        if(c.index !== _this.index) {
                            newChildren.push(c);
                        }
                    });
                    this.parent.children = newChildren;
                    delete this;
                };
                GridTreeNode.prototype.find = function (path) {
                    var node = null;
                    if(path.length() === 0) {
                        node = this;
                    } else {
                        var head = path.head();
                        var tail = path.tail();
                        this.children.every(function (child) {
                            if(child.index === head) {
                                node = child.find(tail);
                            }
                            return !node;
                        });
                    }
                    return node;
                };
                GridTreeNode.prototype.findPathByRow = function (row) {
                    var childPath = null;
                    this.children.every(function (c) {
                        if(c.index >= row) {
                            return false;
                        }
                        var childSize = c.totalSize();
                        if(c.index < row && row <= c.index + childSize) {
                            childPath = c.findPathByRow(row - c.index - 1);
                            row = c.index;
                            return false;
                        } else {
                            row -= childSize;
                            return true;
                        }
                    });
                    var path = new TreePath([
                        row
                    ]);
                    if(childPath !== null) {
                        path.concat(childPath);
                    }
                    return path;
                };
                return GridTreeNode;
            })();            
            var ExpandedItemsTree = (function () {
                function ExpandedItemsTree(dataArray, updateView) {
                    this._dataArray = dataArray;
                    this._tree = new GridTreeNode(undefined, dataArray.size());
                    this._updateView = updateView;
                }
                ExpandedItemsTree.prototype.expand = function (path, size) {
                    var node = this._tree.find(path.chop());
                    if(node === null) {
                        throw Error("expand: invalid path " + path.path);
                    }
                    node.addChild(new GridTreeNode(path.last(), size, node));
                };
                ExpandedItemsTree.prototype.collapse = function (path) {
                    var node = this._tree.find(path);
                    if(node === null) {
                        throw Error("expand: invalid path " + path.path);
                    }
                    var size = node.totalSize();
                    node.remove();
                    return size;
                };
                ExpandedItemsTree.prototype.findPathByRow = function (row) {
                    return this._tree.findPathByRow(row);
                };
                ExpandedItemsTree.prototype.expansionStatus = function (treePath) {
                    var _this = this;
                    var expStatus = -1;
                    var node = this._tree.find(treePath);
                    if(node) {
                        expStatus = node.totalSize();
                    } else {
                        this._dataArray.get(treePath.path, function (row, needUpdate) {
                            if(needUpdate) {
                                _this.cacheViewWindow(treePath);
                                _this._updateView();
                                expStatus = 0;
                            } else if(row) {
                                expStatus = (row.SubItemsCount === 0) ? 0 : -1;
                            }
                        });
                    }
                    return expStatus;
                };
                ExpandedItemsTree.prototype.cacheViewWindow = function (treePath, done) {
                    var rowsCount = 0;
                    var parentPath = treePath.chop();
                    if(parentPath.length() === 0) {
                        rowsCount = this._dataArray.size();
                    } else {
                        var parent = this._tree.find(parentPath);
                        if(parent) {
                            rowsCount = parent.size;
                        }
                    }
                    var ViewWindowSize = 50;
                    var path = treePath.path.slice(0);
                    var from = Math.max(0, path[path.length - 1] - ViewWindowSize);
                    var to = Math.min(rowsCount - 1, path[path.length - 1] + ViewWindowSize);
                    var paths = [];
                    for(var i = from; i <= to; i++) {
                        path[path.length - 1] = i;
                        paths.push(path.slice(0));
                    }
                    if(paths.length > 0) {
                        this._dataArray.cache(paths, function (needUpdate) {
                            if(done) {
                                done(needUpdate);
                            }
                        });
                    }
                };
                ExpandedItemsTree.prototype.getValueAndCache = function (treePath, done) {
                    var _this = this;
                    if(this._dataArray.isCached(treePath.path)) {
                        this._dataArray.get(treePath.path, done);
                    } else {
                        this.cacheViewWindow(treePath, function (needUpdating) {
                            _this._dataArray.get(treePath.path, done);
                        });
                    }
                };
                return ExpandedItemsTree;
            })();            
            var DynamicGridViewer = (function (_super) {
                __extends(DynamicGridViewer, _super);
                function DynamicGridViewer(dataArray, root, options) {
                    var _this = this;
                                _super.call(this, root, options);
                    this.MaxRows = 50000;
                    if(options._contextMenuOptions) {
                        options._contextMenuOptions.forEach(function (contextMenuItem) {
                            if(contextMenuItem.callback) {
                                var oldContextMenuItemCallback = contextMenuItem.callback;
                                contextMenuItem.callback = function (menuId, menuItem) {
                                    oldContextMenuItemCallback(menuId, menuItem);
                                    _this.focus(10);
                                };
                            }
                        });
                        this._contextMenu = Plugin.ContextMenu.create(options._contextMenuOptions, null, null, null, function () {
                        });
                        this._contextMenuActive = false;
                        this._onDismissContextMenu = this._onDismissContextMenu.bind(this);
                        this._contextMenu.addEventListener("dismiss", this._onDismissContextMenu);
                    }
                    this._dataArray = dataArray;
                    this.activateWithDynamicData(dataArray.size());
                    this._expandedPaths = new ExpandedItemsTree(dataArray, function () {
                        _this.scheduleUpdate();
                    });
                    this._waitingForUpdate = false;
                }
                DynamicGridViewer.prototype.getExpandedCount = function () {
                    return Math.min(_super.prototype.getExpandedCount.call(this), this.MaxRows);
                };
                DynamicGridViewer.prototype.flush = function () {
                    var _this = this;
                    this._dataArray.flushCache();
                    delete this._expandedPaths;
                    this._expandedPaths = new ExpandedItemsTree(this._dataArray, function () {
                        _this.scheduleUpdate();
                    });
                };
                DynamicGridViewer.prototype.refresh = function () {
                    var _this = this;
                    this.flush();
                    this._dataArray.init(function () {
                        _this._firstLevelCount = _this._dataArray.size();
                        _this.setCounts(_this._firstLevelCount);
                        _this.scheduleUpdate();
                    });
                };
                DynamicGridViewer.prototype.adaptor = function () {
                    return this._dataArray.adaptor();
                };
                DynamicGridViewer.prototype.getColumnValue = function (treePath, columnIndex, columnOrder) {
                    var _this = this;
                    var row = null;
                    if(this._waitingForUpdate) {
                        return this.translateColumn(null, columnIndex);
                    }
                    if(treePath.externalPath) {
                        return this.translateExternalPathColumn(treePath, columnIndex);
                    }
                    this._dataArray.get(treePath.path, function (value, needUpdate) {
                        row = value;
                        if(needUpdate) {
                            _this.scheduleUpdate();
                        }
                    });
                    if(row) {
                        row.path = treePath;
                        return this.translateColumn(row, columnIndex);
                    } else {
                        this.cacheViewWindow(treePath, function (needUpdate) {
                            if(needUpdate) {
                                _this.scheduleUpdate();
                            }
                        });
                        return this.translateColumn(row, columnIndex);
                    }
                };
                DynamicGridViewer.prototype.translateColumn = function (row, index) {
                    return row && row[index] !== undefined ? row[index] : "";
                };
                DynamicGridViewer.prototype.translateExternalPathColumn = function (treePath, index) {
                    return "";
                };
                DynamicGridViewer.prototype._attachEvents = function () {
                    _super.prototype._attachEvents.call(this);
                    if(this._contextMenu) {
                        this.addEventListenerToCanvas("contextmenu", this, this._onContextMenu);
                    }
                };
                DynamicGridViewer.prototype._onFocus = function (e) {
                    if(this.getSelectionCount() === 0 && !this.isEmpty()) {
                        this.setSelectedRowIndex(0);
                    }
                    _super.prototype._onFocus.call(this, e);
                };
                DynamicGridViewer.prototype._onKeyDown = function (e) {
                    switch(e.keyCode) {
                        case Common.KeyCodes.TAB:
                            return false;
                            break;
                        case Common.KeyCodes.F10:
                            if(e.shiftKey) {
                                this._onContextMenu(e);
                                return false;
                            }
                            break;
                        case Common.KeyCodes.MENU:
                            this._onContextMenu(e);
                            return false;
                            break;
                    }
                    return _super.prototype._onKeyDown.call(this, e);
                };
                DynamicGridViewer.prototype._onBlur = function (e) {
                    if(!this._contextMenuActive) {
                        _super.prototype._onBlur.call(this, e);
                    }
                };
                DynamicGridViewer.prototype.initializeContextMenu = function (dataIndex) {
                    return true;
                };
                DynamicGridViewer.prototype.getRowTextString = function (dataIndex) {
                    var row = null;
                    this._dataArray.get(dataIndex, function (value, needUpdate) {
                        row = value;
                    });
                    if(!row) {
                        return null;
                    }
                    var i;
                    var columns = this.getColumns();
                    var rowText = this.translateColumn(row, columns[0].index);
                    for(i = 1; i < columns.length; i++) {
                        rowText = rowText + "\t" + this.translateColumn(row, columns[i].index);
                    }
                    return rowText;
                };
                DynamicGridViewer.prototype._onContextMenu = function (e) {
                    if(this._contextMenu) {
                        var rowInfo;
                        var xPos = 0;
                        var yPos = 0;
                        if(e.type === "contextmenu") {
                            rowInfo = this.getRowInfoFromEvent(e, ".grid-row");
                            xPos = (e).clientX;
                            yPos = (e).clientY;
                        } else if(e.type === "keydown" && this.isActive()) {
                            var selectedIndex = this.getSelectedDataIndex();
                            rowInfo = this.getRowInfo(selectedIndex);
                        }
                        if(!rowInfo) {
                            return;
                        }
                        if(this.initializeContextMenu(rowInfo.dataIndex)) {
                            this._clearSelection();
                            this._addSelection(rowInfo.rowIndex);
                            this._contextMenuActive = true;
                            this._contextMenu.show(xPos, yPos);
                        }
                    }
                };
                DynamicGridViewer.prototype._onDismissContextMenu = function () {
                    this._contextMenuActive = false;
                    this._onBlur(null);
                };
                DynamicGridViewer.prototype.cacheViewWindow = function (treePath, done) {
                    this._expandedPaths.cacheViewWindow(treePath, done);
                };
                DynamicGridViewer.prototype.getValue = function (treePath, done) {
                    this._expandedPaths.getValueAndCache(treePath, done);
                };
                DynamicGridViewer.prototype._updateViewport = function (includeNonDirtyRows) {
                    var visibleIndices = this.getVisibleRowIndices();
                    var firstIndex = visibleIndices.first;
                    var lastIndex = visibleIndices.last;
                    var visible = [];
                    firstIndex = Math.max(0, firstIndex - this.options().extendViewportBy);
                    lastIndex = Math.min(this.getExpandedCount() - 1, lastIndex + this.options().extendViewportBy);
                    for(var i = firstIndex; i <= lastIndex; i++) {
                        var path = this.findPathByRow(i);
                        if(i >= this.getExpandedCount() - 1 && this.getExpandedCount() < _super.prototype.getExpandedCount.call(this)) {
                            path.externalPath = true;
                        }
                        visible.push(new Common.Controls.Grid.RowIndexInfo(i, path));
                    }
                    this._drawRows(visible, includeNonDirtyRows);
                };
                DynamicGridViewer.prototype.findPathByRow = function (row) {
                    return this._expandedPaths.findPathByRow(row);
                };
                DynamicGridViewer.prototype._getDataIndex = function (visibleIndex) {
                    return this.findPathByRow(visibleIndex);
                };
                DynamicGridViewer.prototype._getExpandState = function (path) {
                    if(this._waitingForUpdate) {
                        return 0;
                    }
                    return this._expandedPaths.expansionStatus(path);
                };
                DynamicGridViewer.prototype.indentLevel = function (path) {
                    return path.length();
                };
                DynamicGridViewer.prototype.expandNode = function (treePath) {
                    var _this = this;
                    this._dataArray.get(treePath.path, function (row, needUpdate) {
                        _this._expandedPaths.expand(treePath, row.SubItemsCount);
                        _this.updateCounts(row.SubItemsCount);
                        _this.markRowDirty(treePath.path);
                        if(needUpdate) {
                            _this.scheduleUpdate();
                        }
                    });
                };
                DynamicGridViewer.prototype.collapseNode = function (path) {
                    this.updateCounts(-this._expandedPaths.collapse(path));
                    this.markRowDirty(path.path);
                    this.scheduleUpdate();
                };
                DynamicGridViewer.prototype.scheduleUpdate = function () {
                    var _this = this;
                    if(this._updateInterval) {
                        window.clearInterval(this._updateInterval);
                    }
                    this._waitingForUpdate = true;
                    this._updateInterval = window.setTimeout(function () {
                        _this._waitingForUpdate = false;
                        _this.layout();
                    }, 100);
                };
                DynamicGridViewer.prototype._updateRanges = function () {
                    this.setVisibleRange([
                        [
                            0, 
                            this.getExpandedCount()
                        ]
                    ]);
                };
                DynamicGridViewer.prototype.getFirstLevelCount = function () {
                    return this._firstLevelCount;
                };
                return DynamicGridViewer;
            })(Common.Controls.Grid.GridControl);
            DynamicGrid.DynamicGridViewer = DynamicGridViewer;            
            var DynamicGridViewerOptions = (function (_super) {
                __extends(DynamicGridViewerOptions, _super);
                function DynamicGridViewerOptions(contextMenuOptions, childDataCallback, columns, sortOrders, editCellCallback) {
                                _super.call(this, childDataCallback, columns, sortOrders, editCellCallback);
                    this._contextMenuOptions = contextMenuOptions;
                }
                return DynamicGridViewerOptions;
            })(Common.Controls.Grid.GridOptions);
            DynamicGrid.DynamicGridViewerOptions = DynamicGridViewerOptions;            
        })(Controls.DynamicGrid || (Controls.DynamicGrid = {}));
        var DynamicGrid = Controls.DynamicGrid;
    })(Common.Controls || (Common.Controls = {}));
    var Controls = Common.Controls;
})(Common || (Common = {}));

// SIG // Begin signature block
// SIG // MIIavwYJKoZIhvcNAQcCoIIasDCCGqwCAQExCzAJBgUr
// SIG // DgMCGgUAMGcGCisGAQQBgjcCAQSgWTBXMDIGCisGAQQB
// SIG // gjcCAR4wJAIBAQQQEODJBs441BGiowAQS9NQkAIBAAIB
// SIG // AAIBAAIBAAIBADAhMAkGBSsOAwIaBQAEFFNZX4KtOFJN
// SIG // 23a7Dh3WNjslGtmKoIIVgjCCBMMwggOroAMCAQICEzMA
// SIG // AAAz5SeGow5KKoAAAAAAADMwDQYJKoZIhvcNAQEFBQAw
// SIG // dzELMAkGA1UEBhMCVVMxEzARBgNVBAgTCldhc2hpbmd0
// SIG // b24xEDAOBgNVBAcTB1JlZG1vbmQxHjAcBgNVBAoTFU1p
// SIG // Y3Jvc29mdCBDb3Jwb3JhdGlvbjEhMB8GA1UEAxMYTWlj
// SIG // cm9zb2Z0IFRpbWUtU3RhbXAgUENBMB4XDTEzMDMyNzIw
// SIG // MDgyM1oXDTE0MDYyNzIwMDgyM1owgbMxCzAJBgNVBAYT
// SIG // AlVTMRMwEQYDVQQIEwpXYXNoaW5ndG9uMRAwDgYDVQQH
// SIG // EwdSZWRtb25kMR4wHAYDVQQKExVNaWNyb3NvZnQgQ29y
// SIG // cG9yYXRpb24xDTALBgNVBAsTBE1PUFIxJzAlBgNVBAsT
// SIG // Hm5DaXBoZXIgRFNFIEVTTjpGNTI4LTM3NzctOEE3NjEl
// SIG // MCMGA1UEAxMcTWljcm9zb2Z0IFRpbWUtU3RhbXAgU2Vy
// SIG // dmljZTCCASIwDQYJKoZIhvcNAQEBBQADggEPADCCAQoC
// SIG // ggEBAMreyhkPH5ZWgl/YQjLUCG22ncDC7Xw4q1gzrWuB
// SIG // ULiIIQpdr5ctkFrHwy6yTNRjdFj938WJVNALzP2chBF5
// SIG // rKMhIm0z4K7eJUBFkk4NYwgrizfdTwdq3CrPEFqPV12d
// SIG // PfoXYwLGcD67Iu1bsfcyuuRxvHn/+MvpVz90e+byfXxX
// SIG // WC+s0g6o2YjZQB86IkHiCSYCoMzlJc6MZ4PfRviFTcPa
// SIG // Zh7Hc347tHYXpqWgoHRVqOVgGEFiOMdlRqsEFmZW6vmm
// SIG // y0LPXVRkL4H4zzgADxBr4YMujT5I7ElWSuyaafTLDxD7
// SIG // BzRKYmwBjW7HIITKXNFjmR6OXewPpRZIqmveIS8CAwEA
// SIG // AaOCAQkwggEFMB0GA1UdDgQWBBQAWBs+7cXxBpO+MT02
// SIG // tKwLXTLwgTAfBgNVHSMEGDAWgBQjNPjZUkZwCu1A+3b7
// SIG // syuwwzWzDzBUBgNVHR8ETTBLMEmgR6BFhkNodHRwOi8v
// SIG // Y3JsLm1pY3Jvc29mdC5jb20vcGtpL2NybC9wcm9kdWN0
// SIG // cy9NaWNyb3NvZnRUaW1lU3RhbXBQQ0EuY3JsMFgGCCsG
// SIG // AQUFBwEBBEwwSjBIBggrBgEFBQcwAoY8aHR0cDovL3d3
// SIG // dy5taWNyb3NvZnQuY29tL3BraS9jZXJ0cy9NaWNyb3Nv
// SIG // ZnRUaW1lU3RhbXBQQ0EuY3J0MBMGA1UdJQQMMAoGCCsG
// SIG // AQUFBwMIMA0GCSqGSIb3DQEBBQUAA4IBAQAC/+OMA+rv
// SIG // fji5uXyfO1KDpPojONQDuGpZtergb4gD9G9RapU6dYXo
// SIG // HNwHxU6dG6jOJEcUJE81d7GcvCd7j11P/AaLl5f5KZv3
// SIG // QB1SgY52SAN+8psXt67ZWyKRYzsyXzX7xpE8zO8OmYA+
// SIG // BpE4E3oMTL4z27/trUHGfBskfBPcCvxLiiAFHQmJkTkH
// SIG // TiFO3mx8cLur8SCO+Jh4YNyLlM9lvpaQD6CchO1ctXxB
// SIG // oGEtvUNnZRoqgtSniln3MuOj58WNsiK7kijYsIxTj2hH
// SIG // R6HYAbDxYRXEF6Et4zpsT2+vPe7eKbBEy8OSZ7oAzg+O
// SIG // Ee/RAoIxSZSYnVFIeK0d1kC2MIIE7DCCA9SgAwIBAgIT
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
// SIG // L54/LlUWa8kTo/0xggSpMIIEpQIBATCBkDB5MQswCQYD
// SIG // VQQGEwJVUzETMBEGA1UECBMKV2FzaGluZ3RvbjEQMA4G
// SIG // A1UEBxMHUmVkbW9uZDEeMBwGA1UEChMVTWljcm9zb2Z0
// SIG // IENvcnBvcmF0aW9uMSMwIQYDVQQDExpNaWNyb3NvZnQg
// SIG // Q29kZSBTaWduaW5nIFBDQQITMwAAALARrwqL0Duf3QAB
// SIG // AAAAsDAJBgUrDgMCGgUAoIHCMBkGCSqGSIb3DQEJAzEM
// SIG // BgorBgEEAYI3AgEEMBwGCisGAQQBgjcCAQsxDjAMBgor
// SIG // BgEEAYI3AgEVMCMGCSqGSIb3DQEJBDEWBBQyIueI5hWa
// SIG // APFU9LWPFfE6BTiVBDBiBgorBgEEAYI3AgEMMVQwUqA4
// SIG // gDYASgBTAFQAcgBlAGUARAB5AG4AYQBtAGkAYwBHAHIA
// SIG // aQBkAEMAbwBuAHQAcgBvAGwALgBqAHOhFoAUaHR0cDov
// SIG // L21pY3Jvc29mdC5jb20wDQYJKoZIhvcNAQEBBQAEggEA
// SIG // Jn8zZNeyqDCjsmXwCmBC6/tO3dFOTH/UNy+5/5wNnhdN
// SIG // 4Xpm64dzTDvZHApeUCOMyVzFcJeylEkTaZgygqaj6SRc
// SIG // hY5pgvcPraO1p2+TWvrtzrTnskIcO0R/3sGj1iBN/LAG
// SIG // 8ZrvYbTztJ+yt+t7FKH4Q5P1wGt3k3LkWKWt/jZQNae6
// SIG // YrmakBsUp2x2By3VG4nfUBNMrphIUP3aPHBZfiJcOTYz
// SIG // 1hpHUPQXc+lgQ207wKr7TzrCTFlps6ln2dJ5f36gEQ9q
// SIG // boMx92DIXm5tUWWq2z573Ft+rMcUiCgOdKk5lWr6zVxh
// SIG // +Mhq6QLqljkUM3+VzabGU1sRLX+zGEuGUaGCAigwggIk
// SIG // BgkqhkiG9w0BCQYxggIVMIICEQIBATCBjjB3MQswCQYD
// SIG // VQQGEwJVUzETMBEGA1UECBMKV2FzaGluZ3RvbjEQMA4G
// SIG // A1UEBxMHUmVkbW9uZDEeMBwGA1UEChMVTWljcm9zb2Z0
// SIG // IENvcnBvcmF0aW9uMSEwHwYDVQQDExhNaWNyb3NvZnQg
// SIG // VGltZS1TdGFtcCBQQ0ECEzMAAAAz5SeGow5KKoAAAAAA
// SIG // ADMwCQYFKw4DAhoFAKBdMBgGCSqGSIb3DQEJAzELBgkq
// SIG // hkiG9w0BBwEwHAYJKoZIhvcNAQkFMQ8XDTEzMTAwNTA5
// SIG // MDUxMFowIwYJKoZIhvcNAQkEMRYEFKHCupChh6kX9YxP
// SIG // VbB1MAVnteH3MA0GCSqGSIb3DQEBBQUABIIBADV+Q+p8
// SIG // QmRIncs+xcHW49ABdMuCY/LdpBDEOG4xAEQAg3sRIEZF
// SIG // YkMe5lepwMMT0BFDLV+GFXKQ6VZ2JCWBAyJ3gmEDgALS
// SIG // 6kXfPRdSD1gcVN/eh0f+Rbp8PD1gaqcWpELHfjobWSWd
// SIG // 24nugPj1gYOfsX32Gz8SZAE/92mb7ofcavdAJ3uaalQ3
// SIG // EFyxWF4cQdvCKiK2Lza4a1VGKy9QjLOhmmr3FPJjmIse
// SIG // 2zFA5l0FQ6waYj8EkLq21RaeqEPK3Mi5S1fGfyT9s73R
// SIG // oruFKgWfjJrhg/cEhXkM8iiKQj8zf+tKngrwiKEnLuci
// SIG // 8yMe6b9mamDOqn+YRLhc9p+dtr0=
// SIG // End signature block
