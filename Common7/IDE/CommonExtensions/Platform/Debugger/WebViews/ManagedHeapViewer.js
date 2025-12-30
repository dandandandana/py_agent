var __extends = this.__extends || function (d, b) {
    function __() { this.constructor = d; }
    __.prototype = b.prototype;
    d.prototype = new __();
};
var Debugger;
(function (Debugger) {
    (function (ManagedMemoryAnalyzer) {
        (function (HeapViewer) {
            var RefGraphDirection;
            (function (RefGraphDirection) {
                RefGraphDirection._map = [];
                RefGraphDirection.Forward = 0;
                RefGraphDirection.Backward = 1;
            })(RefGraphDirection || (RefGraphDirection = {}));
            ;
            var RefGraphViewType;
            (function (RefGraphViewType) {
                RefGraphViewType._map = [];
                RefGraphViewType._map[0] = "Empty";
                RefGraphViewType.Empty = 0;
                RefGraphViewType._map[1] = "ObjectsView";
                RefGraphViewType.ObjectsView = 1;
                RefGraphViewType._map[2] = "TypesView";
                RefGraphViewType.TypesView = 2;
            })(RefGraphViewType || (RefGraphViewType = {}));
            ;
            var MemoryAnalyzerViewer = (function () {
                function MemoryAnalyzerViewer() {
                    var _this = this;
                    this._refsViewerCache = [
                        null, 
                        null
                    ];
                    this._typeRefsViewerCache = [
                        null, 
                        null
                    ];
                    this._adaptor = Plugin.Utilities.JSONMarshaler.attachToPublishedObject("Microsoft.VisualStudio.Debugger.ManagedMemorySnapshotDetailViewModelMarshaler", {
                    }, true);
                    document.addEventListener("keydown", function (e) {
                        if(e.keyCode === Common.KeyCodes.F1) {
                            _this._adaptor._call("ShowHelp");
                            e.preventDefault();
                            e.stopPropagation();
                            return false;
                        }
                    });
                    this._refGraphViewType = RefGraphViewType.Empty;
                    this._refGraphDirection = RefGraphDirection.Backward;
                    this._adaptor._call("ChangeGraphDirection", this._refGraphDirection);
                    this.updateRefGraphDirectionUIElements(false);
                    this._justMyCode = false;
                    this._collapseSmallObjects = false;
                    this.diffOnInstanceListChangedEventAsync = this.diffOnInstanceListChangedEventAsync.bind(this);
                    var NUMERIC_COLUMN_WIDTH = 150;
                    var TAG_COLUMN_WIDTH = 500;
                    this._typeColumns = [
                        new Common.Controls.Grid.ColumnInfo("TagName", Plugin.Resources.getString("Type"), Plugin.Resources.getString("TypeTooltip"), TAG_COLUMN_WIDTH, true), 
                        new Common.Controls.Grid.ColumnInfo("Count", Plugin.Resources.getString("Count"), Plugin.Resources.getString("CountTooltip"), NUMERIC_COLUMN_WIDTH, true, null, function () {
                            return "rightAlignedColumn";
                        }, null, "desc"), 
                        new Common.Controls.Grid.ColumnInfo("TotalSize", Plugin.Resources.getString("Size"), Plugin.Resources.getString("SizeTooltip"), NUMERIC_COLUMN_WIDTH, true, null, function () {
                            return "rightAlignedColumn";
                        }, null, "desc"), 
                        new Common.Controls.Grid.ColumnInfo("RetainedSize", Plugin.Resources.getString("RetainedSize"), Plugin.Resources.getString("RetainedSizeTooltip"), NUMERIC_COLUMN_WIDTH, true, null, function () {
                            return "rightAlignedColumn";
                        }, null, "desc")
                    ];
                    this._objectBackwardRefGraphColumns = [
                        new Common.Controls.Grid.ColumnInfo("Tag", Plugin.Resources.getString("Instance"), Plugin.Resources.getString("InstanceTooltip"), TAG_COLUMN_WIDTH, false), 
                        
                    ];
                    var objectTagColumnInfo = new Common.Controls.Grid.ColumnInfo("Tag", Plugin.Resources.getString("Instance"), Plugin.Resources.getString("InstanceTooltip"), TAG_COLUMN_WIDTH, false);
                    objectTagColumnInfo.getHeaderCellContents = function () {
                        return _this.drawForwardReferenceGraphHeaderCell("Instance");
                    };
                    this._objectForwardRefGraphColumns = [
                        objectTagColumnInfo, 
                        new Common.Controls.Grid.ColumnInfo("TotalSize", Plugin.Resources.getString("Size"), Plugin.Resources.getString("SizeTooltip"), NUMERIC_COLUMN_WIDTH, true, null, function () {
                            return "rightAlignedColumn";
                        }, null, "desc"), 
                        new Common.Controls.Grid.ColumnInfo("RetainedSize", Plugin.Resources.getString("RetainedSize"), Plugin.Resources.getString("RetainedSizeTooltip"), NUMERIC_COLUMN_WIDTH, true, null, function () {
                            return "rightAlignedColumn";
                        }, null, "desc")
                    ];
                    this._typeBackwardRefGraphColumns = [
                        new Common.Controls.Grid.ColumnInfo("Tag", Plugin.Resources.getString("Type"), Plugin.Resources.getString("TypeTooltip"), TAG_COLUMN_WIDTH, false), 
                        new Common.Controls.Grid.ColumnInfo("RetainedCount", Plugin.Resources.getString("TypeRefGraphRetainedCountColumn"), Plugin.Resources.getString("TypeRefGraphRetainedCountColumnTooltip"), NUMERIC_COLUMN_WIDTH, true, null, function () {
                            return "rightAlignedColumn";
                        }, null, "desc")
                    ];
                    var typeTagColumnInfo = new Common.Controls.Grid.ColumnInfo("Tag", Plugin.Resources.getString("Type"), Plugin.Resources.getString("TypeTooltip"), TAG_COLUMN_WIDTH, false);
                    typeTagColumnInfo.getHeaderCellContents = function () {
                        return _this.drawForwardReferenceGraphHeaderCell("Type");
                    };
                    this._typeForwardRefGraphColumns = [
                        typeTagColumnInfo, 
                        new Common.Controls.Grid.ColumnInfo("RefCount", Plugin.Resources.getString("TypeRefGraphRetainedCountColumn"), Plugin.Resources.getString("TypeRefGraphRetainedCountColumnTooltip"), NUMERIC_COLUMN_WIDTH, true, null, function () {
                            return "rightAlignedColumn";
                        }, null, "desc"), 
                        new Common.Controls.Grid.ColumnInfo("TotalSize", Plugin.Resources.getString("Size"), Plugin.Resources.getString("SizeTooltip"), NUMERIC_COLUMN_WIDTH, true, null, function () {
                            return "rightAlignedColumn";
                        }, null, "desc"), 
                        new Common.Controls.Grid.ColumnInfo("RetainedSize", Plugin.Resources.getString("RetainedSize"), Plugin.Resources.getString("RetainedSizeTooltip"), NUMERIC_COLUMN_WIDTH, true, null, function () {
                            return "rightAlignedColumn";
                        }, null, "desc")
                    ];
                    this._adaptor.addEventListener("activeInstanceListChanged", this.diffOnInstanceListChangedEventAsync);
                    this._adaptor.addEventListener("activeInstanceListChanged", function (eventArgs) {
                        _this.refreshDropDownAsync();
                    });
                    this._adaptor._call("DiffList").done(function (result) {
                        if(result) {
                            var COUNT_DIFF_COLUMN_INDEX = 1;
                            var TOTALSIZE_DIFF_COLUMN_INDEX = 2;
                            var RETAINEDSIZE_DIFF_COLUMN_INDEX = 3;
                            for(var key in result) {
                                if(result.hasOwnProperty(key)) {
                                    COUNT_DIFF_COLUMN_INDEX += 1;
                                    TOTALSIZE_DIFF_COLUMN_INDEX += 2;
                                    RETAINEDSIZE_DIFF_COLUMN_INDEX += 3;
                                    _this._typeColumns.splice(COUNT_DIFF_COLUMN_INDEX, 0, new Common.Controls.Grid.ColumnInfo("CountDiff" + result[key], Plugin.Resources.getString("CountDiff"), Plugin.Resources.getString("CountDiffTooltip"), NUMERIC_COLUMN_WIDTH, true, null, function () {
                                        return "rightAlignedColumn";
                                    }, null, "desc"));
                                    _this._typeColumns.splice(TOTALSIZE_DIFF_COLUMN_INDEX, 0, new Common.Controls.Grid.ColumnInfo("TotalSizeDiff" + result[key], Plugin.Resources.getString("TotalSizeDiff"), Plugin.Resources.getString("TotalSizeDiffTooltip"), NUMERIC_COLUMN_WIDTH, true, null, function () {
                                        return "rightAlignedColumn";
                                    }, null, "desc"));
                                    _this._typeColumns.splice(RETAINEDSIZE_DIFF_COLUMN_INDEX, 0, new Common.Controls.Grid.ColumnInfo("RetainedSizeDiff" + result[key], Plugin.Resources.getString("RetainedSizeDiff"), Plugin.Resources.getString("RetainedSizeDiffTooltip"), NUMERIC_COLUMN_WIDTH + 11, true, null, function () {
                                        return "rightAlignedColumn";
                                    }, null, "desc"));
                                    _this._typeBackwardRefGraphColumns.push(new Common.Controls.Grid.ColumnInfo("RetainedCountDiff" + result[key], Plugin.Resources.getString("TypeRefGraphRetainedCountDiffColumn"), Plugin.Resources.getString("TypeRefGraphRetainedCountDiffColumnTooltip"), NUMERIC_COLUMN_WIDTH, true, null, function () {
                                        return "rightAlignedColumn";
                                    }, null, "desc"));
                                    _this._typeForwardRefGraphColumns.splice(2, 0, new Common.Controls.Grid.ColumnInfo("RefCountDiff" + result[key], Plugin.Resources.getString("TypeRefGraphRetainedCountDiffColumn"), Plugin.Resources.getString("TypeRefGraphRetainedCountDiffColumnTooltip"), NUMERIC_COLUMN_WIDTH, true, null, function () {
                                        return "rightAlignedColumn";
                                    }, null, "desc"));
                                    _this._typeForwardRefGraphColumns.splice(4, 0, new Common.Controls.Grid.ColumnInfo("TotalSizeDiff" + result[key], Plugin.Resources.getString("TotalSizeDiff"), Plugin.Resources.getString("TotalSizeDiffTooltip"), NUMERIC_COLUMN_WIDTH, true, null, function () {
                                        return "rightAlignedColumn";
                                    }, null, "desc"));
                                    _this._typeForwardRefGraphColumns.splice(6, 0, new Common.Controls.Grid.ColumnInfo("RetainedSizeDiff" + result[key], Plugin.Resources.getString("RetainedSizeDiff"), Plugin.Resources.getString("RetainedSizeDiffTooltip"), NUMERIC_COLUMN_WIDTH, true, null, function () {
                                        return "rightAlignedColumn";
                                    }, null, "desc"));
                                    _this._activeDropDownName = key;
                                    _this.refreshDropDownAsync();
                                }
                            }
                        }
                        _this.initializeContextMenus();
                        _this.initializeUIElementsAsync();
                        _this.refreshUIAsync();
                    });
                }
                MemoryAnalyzerViewer.ProxyArrayCacheSize = 1000;
                MemoryAnalyzerViewer.copySelectedRowToClipboard = function copySelectedRowToClipboard(menuId, menuItem, targetId) {
                    if(MemoryAnalyzerViewer.dataForClipboard) {
                        window.clipboardData.setData('Text', MemoryAnalyzerViewer.dataForClipboard);
                    }
                };
                MemoryAnalyzerViewer.prototype.diffOnInstanceListChangedEventAsync = function (eventArgs) {
                    if(eventArgs.ChangedName === this._diffAttemptSnapshotId && (eventArgs.Type === 1 || eventArgs.Type === 2)) {
                        this._diffAttemptSnapshotId = null;
                        this.refreshDropDownAsync();
                    } else if(eventArgs.ChangedName === this._snapshotId && eventArgs.Type === 3) {
                        this._adaptor.removeEventListener("activeInstanceListChanged", this.diffOnInstanceListChangedEventAsync);
                        window.location.reload();
                    }
                };
                MemoryAnalyzerViewer.prototype.initializeViewSettingsMenu = function () {
                    var _this = this;
                    var menuItems = new Array();
                    menuItems[0] = {
                        id: "menuJustMyCode",
                        callback: function () {
                            _this.toggleJustMyCodeAsync();
                        },
                        label: Plugin.Resources.getString("ViewSettingsJustMyCodeMenuItem"),
                        type: Plugin.ContextMenu.MenuItemType.checkbox,
                        iconEnabled: null,
                        iconDisabled: null,
                        accessKey: null,
                        hidden: function () {
                            return false;
                        },
                        disabled: function () {
                            return false;
                        },
                        checked: function () {
                            return _this._justMyCode;
                        },
                        cssClass: null,
                        submenu: null
                    };
                    menuItems[1] = {
                        id: "menuCollapseSmallObjects",
                        callback: function () {
                            _this.toggleCollapseSmallObjectsAsync();
                        },
                        label: Plugin.Resources.getString("ViewSettingsCollapseSmallObjectsMenuItem"),
                        type: Plugin.ContextMenu.MenuItemType.checkbox,
                        iconEnabled: null,
                        iconDisabled: null,
                        accessKey: null,
                        hidden: function () {
                            return false;
                        },
                        disabled: function () {
                            return false;
                        },
                        checked: function () {
                            return _this._collapseSmallObjects;
                        },
                        cssClass: null,
                        submenu: null
                    };
                    this._viewSettingsMenu = Plugin.ContextMenu.create(menuItems);
                };
                MemoryAnalyzerViewer.prototype.toggleJustMyCodeAsync = function () {
                    var _this = this;
                    this._justMyCode = !this._justMyCode;
                    this._adaptor._call("ApplyViewFilter", this._justMyCode, this._collapseSmallObjects).done(function () {
                        _this.updateNotificationBar();
                        _this._typesViewer.resetView();
                    });
                };
                MemoryAnalyzerViewer.prototype.toggleCollapseSmallObjectsAsync = function () {
                    var _this = this;
                    this._collapseSmallObjects = !this._collapseSmallObjects;
                    this._adaptor._call("ApplyViewFilter", this._justMyCode, this._collapseSmallObjects).done(function () {
                        _this.updateNotificationBar();
                        _this._typesViewer.resetView();
                    });
                };
                MemoryAnalyzerViewer.prototype.updateNotificationBar = function () {
                    if(this._justMyCode || this._collapseSmallObjects) {
                        this._notificationBar.style.display = "block";
                        var activeSettingName = "";
                        if(this._justMyCode) {
                            activeSettingName = Plugin.Resources.getString("NotificationBarJMCEnabled");
                        }
                        if(this._collapseSmallObjects) {
                            if(this._justMyCode) {
                                activeSettingName = activeSettingName.concat(", ");
                            }
                            activeSettingName = activeSettingName.concat(Plugin.Resources.getString("NotificationBarCollapseSmallObjectsEnabled"));
                        }
                        this._notificationBarMessage.innerText = Plugin.Resources.getString("NotificationBarMessage").replace("{0}", activeSettingName);
                    } else {
                        this._notificationBar.style.display = "none";
                    }
                };
                MemoryAnalyzerViewer.prototype.initializeContextMenus = function () {
                    this.initializeViewSettingsMenu();
                    this._gridContextMenuOptions = new Array();
                    for(var i = 0; i < 3; i++) {
                        var menuItems = new Array();
                        menuItems[0] = {
                            id: "menuItem0" + i,
                            callback: MemoryAnalyzerViewer.copySelectedRowToClipboard,
                            label: Plugin.Resources.getString("ContextMenuCopy"),
                            type: Plugin.ContextMenu.MenuItemType.command,
                            iconEnabled: "vs-image-menu-copy-enabled",
                            iconDisabled: "vs-image-menu-copy-disabled",
                            accessKey: "Ctrl+C",
                            hidden: function () {
                                return false;
                            },
                            disabled: function () {
                                return false;
                            },
                            checked: function () {
                                return false;
                            },
                            cssClass: null,
                            submenu: null
                        };
                        menuItems[1] = {
                            id: "menuItem1" + i,
                            callback: function () {
                            },
                            label: null,
                            type: Plugin.ContextMenu.MenuItemType.separator,
                            iconEnabled: null,
                            iconDisabled: null,
                            accessKey: null,
                            hidden: function () {
                                return true;
                            },
                            disabled: function () {
                                return false;
                            },
                            checked: function () {
                                return false;
                            },
                            cssClass: null,
                            submenu: null
                        };
                        menuItems[2] = {
                            id: "menuItem2" + i,
                            callback: function () {
                            },
                            label: Plugin.Resources.getString("ContextMenuAddWatch"),
                            type: Plugin.ContextMenu.MenuItemType.command,
                            iconEnabled: null,
                            iconDisabled: null,
                            accessKey: null,
                            hidden: function () {
                                return true;
                            },
                            disabled: function () {
                                return true;
                            },
                            checked: function () {
                                return false;
                            },
                            cssClass: null,
                            submenu: null
                        };
                        this._gridContextMenuOptions[i] = menuItems;
                    }
                };
                MemoryAnalyzerViewer.prototype.initializeUIElementsAsync = function () {
                    var _this = this;
                    this._adaptor._call("GetSnapshotId").done(function (result) {
                        _this._snapshotId = result;
                        _this._adaptor._call("ShouldShowBrowse").done(function (result) {
                            _this._shouldShowBrowse = result;
                            _this._filter = document.getElementById("filterInput");
                            _this._filter.placeholder = MemoryAnalyzer.FormattingHelpers.forceNonBreakingSpaces(Plugin.Resources.getString("Filter"));
                            var compareToCaptionElement = document.getElementById("compareToCaption");
                            compareToCaptionElement.innerHTML = MemoryAnalyzer.FormattingHelpers.forceNonBreakingSpaces(Plugin.Resources.getString("CompareToCaption"));
                            _this._adaptor._call("ProcessName").done(function (pname) {
                                var headerLabel;
                                if(pname) {
                                    var splitPosition = pname.indexOf(':');
                                    pname = splitPosition > 0 ? pname.substr(0, splitPosition - 1) : pname;
                                    headerLabel = Plugin.Resources.getString("ManagedMemoryLabelWithProcessName").replace("{0}", pname);
                                } else {
                                    headerLabel = Plugin.Resources.getString("ManagedMemoryLabel");
                                }
                                (document.querySelector("#viewGeneralCaption")).innerHTML = MemoryAnalyzer.FormattingHelpers.forceNonBreakingSpaces(headerLabel);
                            });
                            _this._filter.onkeypress = function (e) {
                                if(_this._filter.value) {
                                    _this._filter.placeholder = "";
                                }
                                if(e.keyCode == Common.KeyCodes.ENTER) {
                                    _this._typesViewer.filter(_this._filter.value);
                                } else if(e.keyCode === Common.KeyCodes.ESCAPE) {
                                    _this._filter.value = "";
                                    _this._typesViewer.filter("");
                                    _this._filter.placeholder = MemoryAnalyzer.FormattingHelpers.forceNonBreakingSpaces(Plugin.Resources.getString("Filter"));
                                }
                            };
                            _this._filter.oninput = function (e) {
                                if(_this._filter.value === "" && _this._filter.placeholder === "") {
                                    _this._typesViewer.filter(_this._filter.value);
                                    _this._filter.placeholder = MemoryAnalyzer.FormattingHelpers.forceNonBreakingSpaces(Plugin.Resources.getString("Filter"));
                                }
                            };
                            var viewSettingsHyperlinkName = document.getElementById("viewSettingsMenuLinkName");
                            viewSettingsHyperlinkName.innerText = Plugin.Resources.getString("ViewSettingsMenuCaption");
                            var viewSettingsHyperlink = document.getElementById("viewSettingsMenu");
                            viewSettingsHyperlink.addEventListener("click", function () {
                                setTimeout(function () {
                                    var viewSettingsHyperlink = document.getElementById("viewSettingsMenu");
                                    var rect = viewSettingsHyperlink.getBoundingClientRect();
                                    _this._viewSettingsMenu.show(rect.left, rect.bottom);
                                }, 0);
                            });
                            _this._notificationBar = document.getElementById("notificationBar");
                            _this._notificationBarMessage = document.getElementById("notificationBarMessage");
                            _this._diffDropDown = document.getElementById("diffDropDown");
                            _this._diffDropDown.onchange = function (e) {
                                if(_this._diffDropDown.selectedIndex > 0) {
                                    if(_this._diffDropDown.value === "Browse") {
                                        _this._adaptor._call("Browse").done(function (result) {
                                            if(result && result !== _this._activeDropDownName) {
                                                _this.diffAgainstAsync(result);
                                            } else {
                                                _this.refreshDropDownAsync();
                                            }
                                        });
                                    } else {
                                        _this.diffAgainstAsync(_this._diffDropDown.value);
                                    }
                                } else if(_this._diffDropDown.selectedIndex === 0) {
                                    _this._activeDropDownName = "";
                                    _this._adaptor._call("CompareWithNone").done(function () {
                                        window.location.reload();
                                    });
                                }
                            };
                            _this.refreshDropDownAsync();
                        });
                    });
                };
                MemoryAnalyzerViewer.prototype.drawForwardReferenceGraphHeaderCell = function (columnTitleResourceName) {
                    var cellElement = document.createElement("div");
                    cellElement.classList.add("title");
                    if(this._justMyCode || this._collapseSmallObjects) {
                        var infoIconHtml = "<span title='{0}' class='icon-information'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>";
                        infoIconHtml = infoIconHtml.replace("{0}", Plugin.Resources.getString("ReferencesViewNoViewMessage"));
                        cellElement.innerHTML = Plugin.Resources.getString(columnTitleResourceName) + infoIconHtml;
                    } else {
                        cellElement.innerText = Plugin.Resources.getString(columnTitleResourceName);
                    }
                    return cellElement;
                };
                MemoryAnalyzerViewer.prototype.diffAgainstAsync = function (diffName, hideWarning) {
                    if (typeof hideWarning === "undefined") { hideWarning = false; }
                    var _this = this;
                    this._diffAttemptSnapshotId = diffName;
                    this._adaptor._call("StartManagedMemoryAnalysisAndDiff", diffName).done(function (result) {
                        if(result === -1) {
                            _this._diffAttemptSnapshotId = null;
                            _this.refreshDropDownAsync();
                        } else if(result === 0) {
                        } else if(result === 1) {
                        }
                    });
                };
                MemoryAnalyzerViewer.prototype.refreshUIAsync = function () {
                    var _this = this;
                    if(this._typesViewer) {
                        this._typesViewer = null;
                    }
                    if(this._splitter) {
                        this._splitter = null;
                    }
                    var div = document.querySelector("#ManagedHeapViewerContainer");
                    while(div.firstChild) {
                        div.removeChild(div.firstChild);
                    }
                    if(this._dataArray) {
                        this._dataArray.flushCache();
                        this._dataArray = null;
                    }
                    this._dataArray = new Common.Controls.DynamicGrid.ProxyArray(this._adaptor, "TypeSummaries", MemoryAnalyzerViewer.ProxyArrayCacheSize);
                    this._adaptor._call("GetDefaultViewSettings").done(function (result) {
                        _this.setRefGraphDirectionAsync(_this._refGraphDirection, function () {
                            _this._dataArray.init(function () {
                                _this._typesViewer = new MemoryAnalyzerTypesGridViewer(document.querySelector("#ManagedHeapViewerContainer"), _this._dataArray, _this._gridContextMenuOptions[2], _this._typeColumns, function (showRefGraph) {
                                    if(showRefGraph) {
                                        _this._refsViewer.refresh();
                                        _this._refsViewer.expandRoot();
                                        _this.updateRefGraphDirectionUIElements(true);
                                    }
                                    _this._refGraphViewType = showRefGraph ? RefGraphViewType.ObjectsView : RefGraphViewType.Empty;
                                    _this._refsViewer.showGraph(showRefGraph);
                                }, function (showTypeRefGraph) {
                                    if(showTypeRefGraph) {
                                        _this._typeRefsViewer.refresh();
                                        _this._typeRefsViewer.expandRoot();
                                        _this.updateRefGraphDirectionUIElements(true);
                                    }
                                    _this._refGraphViewType = showTypeRefGraph ? RefGraphViewType.TypesView : RefGraphViewType.Empty;
                                    _this._typeRefsViewer.showGraph(showTypeRefGraph);
                                }, result["NumberOfObjectsPerType"]);
                                _this._justMyCode = result["JustMyCode"];
                                _this._collapseSmallObjects = result["CollapseSmallObjects"];
                                _this.updateNotificationBar();
                                _this._splitter = new Common.Controls.GridSplitterControl(document.querySelector("#snapshotViewGridSplitter"), null, function () {
                                    _this._typesViewer.scheduleUpdate();
                                    _this._typeRefsViewer.scheduleUpdate();
                                    _this._refsViewer.scheduleUpdate();
                                });
                            });
                        });
                    });
                    this.showSamplingIconAsync();
                };
                MemoryAnalyzerViewer.prototype.refreshDropDownAsync = function () {
                    var _this = this;
                    this._adaptor._call("OtherActiveMemoryAnalysisInstanceNames").done(function (result) {
                        _this._diffDropDown = document.getElementById("diffDropDown");
                        _this._diffDropDownTitleElement = new Option(Plugin.Resources.getString("SelectDefault"), "0");
                        _this._diffDropDown.options.length = 0;
                        _this._diffDropDown.options.add(_this._diffDropDownTitleElement);
                        var index = 0;
                        for(var key in result) {
                            if(result.hasOwnProperty(key)) {
                                var optionText = (MemoryAnalyzer.FormattingHelpers.getNativeDigitLocaleString(MemoryAnalyzer.FormattingHelpers.trimLongString(result[key])));
                                _this._diffDropDown.options.add(new Option(optionText, key));
                                if(_this._activeDropDownName === key) {
                                    index = _this._diffDropDown.options.length - 1;
                                }
                            }
                        }
                        if(index === 0 && _this._activeDropDownName) {
                            var optionText;
                            optionText = (MemoryAnalyzer.FormattingHelpers.getNativeDigitLocaleString(MemoryAnalyzer.FormattingHelpers.trimLongString(_this._activeDropDownName)));
                            _this._diffDropDown.options.add(new Option(optionText, _this._activeDropDownName));
                            index = _this._diffDropDown.options.length - 1;
                        }
                        if(_this._shouldShowBrowse) {
                            _this._diffDropDown.options.add(new Option(Plugin.Resources.getString("SelectBrowse"), "Browse"));
                        }
                        if(_this._activeDropDownName) {
                            _this._diffDropDownTitleElement.innerText = Plugin.Resources.getString("SelectDefaultNone");
                            if(_this._diffDropDown.classList.contains("disabledColor")) {
                                _this._diffDropDown.classList.remove("disabledColor");
                            }
                        } else {
                            if(!_this._diffDropDown.classList.contains("disabledColor")) {
                                _this._diffDropDown.classList.add("disabledColor");
                            }
                        }
                        _this._diffDropDown.selectedIndex = index;
                        _this._diffDropDown.disabled = (_this._diffDropDown.options.length === 1);
                    });
                };
                MemoryAnalyzerViewer.prototype.showSamplingIconAsync = function () {
                    var _this = this;
                    this._adaptor._call("IsSamplingEnabled").done(function (result) {
                        if(result) {
                            var samplingIconHtml = "<span class='icon-information'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>";
                            var countColumn = _this._typeColumns[1];
                            if(countColumn.index !== "Count") {
                                throw Error("incorrect column");
                            }
                            countColumn.hasHTMLContent = true;
                            countColumn.text += samplingIconHtml;
                            countColumn.tooltip = Plugin.Resources.getString("SamplingEnabledTooltip");
                            countColumn = _this.getTypeRefGraphColumns()[1];
                            if(countColumn.index !== "RetainedCount" && countColumn.index !== "RefCount") {
                                throw Error("incorrect column");
                            }
                            countColumn.hasHTMLContent = true;
                            countColumn.text += samplingIconHtml;
                            countColumn.tooltip = Plugin.Resources.getString("SamplingEnabledTooltip");
                        }
                    });
                };
                MemoryAnalyzerViewer.prototype.setRefGraphDirectionAsync = function (direction, done) {
                    var _this = this;
                    this._refGraphDirection = direction;
                    this._adaptor._call("ChangeGraphDirection", this._refGraphDirection).done(function () {
                        var refGraphDom = document.querySelector(direction === RefGraphDirection.Forward ? "#ManagedHeapViewerForwardRefGraphContainer" : "#ManagedHeapViewerBackwardRefGraphContainer");
                        var typeRefGraphDom = document.querySelector(direction === RefGraphDirection.Forward ? "#ManagedHeapViewerForwardTypeRefGraphContainer" : "#ManagedHeapViewerBackwardTypeRefGraphContainer");
                        var oppositeRefGraphDom = document.querySelector(direction === RefGraphDirection.Backward ? "#ManagedHeapViewerForwardRefGraphContainer" : "#ManagedHeapViewerBackwardRefGraphContainer");
                        var oppositeTypeRefGraphDom = document.querySelector(direction === RefGraphDirection.Backward ? "#ManagedHeapViewerForwardTypeRefGraphContainer" : "#ManagedHeapViewerBackwardTypeRefGraphContainer");
                        if(_this._refGraphViewType === RefGraphViewType.ObjectsView) {
                            refGraphDom.style.display = "block";
                        } else if(_this._refGraphViewType === RefGraphViewType.TypesView) {
                            typeRefGraphDom.style.display = "block";
                        }
                        oppositeRefGraphDom.style.display = oppositeTypeRefGraphDom.style.display = "none";
                        var div = document.querySelector("#ManagedHeapViewerRefGraphNoData");
                        div.style.display = "none";
                        var cachedGraphDirectionSwitch = false;
                        if(_this._refsViewerCache[_this._refGraphDirection]) {
                            _this._refsViewer = _this._refsViewerCache[_this._refGraphDirection];
                            cachedGraphDirectionSwitch = true;
                        } else {
                            var refGraphDataArray = new Common.Controls.DynamicGrid.ProxyArray(_this._adaptor, _this.getObjectRefGraphDataSource(), MemoryAnalyzerViewer.ProxyArrayCacheSize);
                            refGraphDataArray.init(function () {
                                _this._refsViewerCache[_this._refGraphDirection] = _this._refsViewer = new MemoryAnalyzerRefGraphViewer(refGraphDom, refGraphDataArray, _this._gridContextMenuOptions[0], _this.getObjectRefGraphColumns(), _this._refGraphDirection);
                            });
                        }
                        if(_this._typeRefsViewerCache[_this._refGraphDirection]) {
                            _this._typeRefsViewer = _this._typeRefsViewerCache[_this._refGraphDirection];
                            cachedGraphDirectionSwitch = true;
                        } else {
                            var typeRefGraphDataArray = new Common.Controls.DynamicGrid.ProxyArray(_this._adaptor, _this.getTypeRefGraphDataSource(), MemoryAnalyzerViewer.ProxyArrayCacheSize);
                            typeRefGraphDataArray.init(function () {
                                _this._typeRefsViewerCache[_this._refGraphDirection] = _this._typeRefsViewer = new MemoryAnalyzerTypeRefGraphViewer(typeRefGraphDom, typeRefGraphDataArray, _this._gridContextMenuOptions[1], _this.getTypeRefGraphColumns());
                                _this.updateRefGraphDirectionUIElements(false);
                                if(_this._refGraphViewType === RefGraphViewType.TypesView) {
                                    _this._typeRefsViewer.showGraph(true);
                                } else if(_this._refGraphViewType === RefGraphViewType.ObjectsView) {
                                    _this._refsViewer.showGraph(true);
                                }
                                if(_this._typesViewer) {
                                    var selectedIndex = _this._typesViewer.getSelectedRowIndex();
                                    if(selectedIndex >= 0) {
                                        _this._typesViewer.activateCurrentRow(selectedIndex);
                                    }
                                }
                            });
                        }
                        if(cachedGraphDirectionSwitch) {
                            _this.updateRefGraphDirectionUIElements(true);
                            _this._typeRefsViewer.refreshSortingOrder(function () {
                                if(_this._typesViewer && _this._currentSelectedIndexBeforeSwitchingGraphDirection !== _this._typesViewer.getSelectedRowIndex()) {
                                    _this._typesViewer.activateCurrentRow(_this._typesViewer.getSelectedRowIndex());
                                } else {
                                    if(_this._refGraphViewType === RefGraphViewType.ObjectsView) {
                                        _this._refsViewer.scheduleUpdate();
                                    } else if(_this._refGraphViewType === RefGraphViewType.TypesView) {
                                        _this._typeRefsViewer.scheduleUpdate();
                                    }
                                }
                                if(_this._typesViewer) {
                                    _this._currentSelectedIndexBeforeSwitchingGraphDirection = _this._typesViewer.getSelectedRowIndex();
                                }
                            });
                        } else {
                            _this._currentSelectedIndexBeforeSwitchingGraphDirection = _this._typesViewer ? _this._typesViewer.getSelectedRowIndex() : -1;
                        }
                        if(done) {
                            done();
                        }
                    });
                    return this._refGraphDirection;
                };
                MemoryAnalyzerViewer.prototype.resetCurrentSelectedIndex = function () {
                    this._currentSelectedIndexBeforeSwitchingGraphDirection = -1;
                    this.updateRefGraphDirectionUIElements(false);
                };
                MemoryAnalyzerViewer.prototype.updateRefGraphDirectionUIElements = function (showTabs) {
                    var _this = this;
                    var refGraphHeader = document.getElementById("RefGraphHeader");
                    var referencingGraph = document.getElementById("ReferencingGraph");
                    var referencedGraph = document.getElementById("ReferencedGraph");
                    if(!showTabs) {
                        refGraphHeader.style.display = referencedGraph.style.display = "none";
                    } else {
                        refGraphHeader.style.display = referencedGraph.style.display = "block";
                        referencingGraph.text = Plugin.Resources.getString("ReferencingGraph");
                        referencedGraph.text = Plugin.Resources.getString("ReferencedGraph");
                        if(this._refGraphDirection === RefGraphDirection.Backward) {
                            referencingGraph.className = "disabled";
                            referencedGraph.className = "enabled";
                            referencingGraph.onclick = undefined;
                            referencedGraph.onclick = function (e) {
                                _this.setRefGraphDirectionAsync(RefGraphDirection.Forward);
                            };
                        } else {
                            referencingGraph.className = "enabled";
                            referencedGraph.className = "disabled";
                            referencedGraph.onclick = undefined;
                            referencingGraph.onclick = function (e) {
                                _this.setRefGraphDirectionAsync(RefGraphDirection.Backward);
                            };
                        }
                    }
                };
                MemoryAnalyzerViewer.prototype.getTypeRefGraphColumns = function () {
                    return this._refGraphDirection == RefGraphDirection.Forward ? this._typeForwardRefGraphColumns : this._typeBackwardRefGraphColumns;
                };
                MemoryAnalyzerViewer.prototype.getTypeRefGraphDataSource = function () {
                    return this._refGraphDirection == RefGraphDirection.Forward ? "TypeForwardRefGraph" : "TypeRefGraph";
                };
                MemoryAnalyzerViewer.prototype.getObjectRefGraphColumns = function () {
                    return this._refGraphDirection == RefGraphDirection.Forward ? this._objectForwardRefGraphColumns : this._objectBackwardRefGraphColumns;
                };
                MemoryAnalyzerViewer.prototype.getObjectRefGraphDataSource = function () {
                    return this._refGraphDirection == RefGraphDirection.Forward ? "ForwardRefGraph" : "RefGraph";
                };
                return MemoryAnalyzerViewer;
            })();            
            var MemoryAnalyzerTypesGridViewer = (function (_super) {
                __extends(MemoryAnalyzerTypesGridViewer, _super);
                function MemoryAnalyzerTypesGridViewer(root, dataArray, gridContextMenu, columns, refGraphCallback, typeRefGraphCallback, maxObjectsCount) {
                    this._columns = columns;
                    this._refGraphShow = refGraphCallback;
                    this._typeRefGraphShow = typeRefGraphCallback;
                    if(maxObjectsCount === 0) {
                        maxObjectsCount = 50000;
                    }
                    this._defaultMaxObjectsCount = maxObjectsCount;
                    var options = new Common.Controls.DynamicGrid.DynamicGridViewerOptions(gridContextMenu, null, this._columns, null);
                    options.overflowColumn = true;
                    this._refGraphNoDataElement = document.getElementById("ManagedHeapViewerRefGraphNoData");
                    this._refGraphNoDataElement.innerHTML = Plugin.Resources.getString("RefGraphNoData");
                                _super.call(this, dataArray, root, options);
                    this.onSort([
                        new Common.Controls.Grid.SortOrderInfo(this._columns[this._columns.length - 1].index, "desc")
                    ], []);
                }
                MemoryAnalyzerTypesGridViewer.prototype.resetView = function () {
                    this.refresh();
                    this._currentSelectedIndex = -1;
                    MemoryAnalyzerViewer.instance.resetCurrentSelectedIndex();
                    this._typeRefGraphShow(false);
                    this._refGraphShow(false);
                    this._clearSelection();
                    this._refGraphNoDataElement.style.display = "block";
                };
                MemoryAnalyzerTypesGridViewer.prototype.filter = function (filterString) {
                    var _this = this;
                    this._filter = filterString;
                    this.adaptor()._call("ObjectSummariesSetFilterAndSortOrder", this._filter, this._sortOrderIndex, this._sortOrderOrder).done(function () {
                        _this.resetView();
                    });
                };
                MemoryAnalyzerTypesGridViewer.prototype.onCtrlC = function () {
                    var dataIndex = this.getSelectedDataIndex();
                    var rowText = this.getRowTextString(dataIndex);
                    if(rowText) {
                        MemoryAnalyzerViewer.dataForClipboard = rowText;
                        MemoryAnalyzerViewer.copySelectedRowToClipboard(null, null, null);
                    }
                };
                MemoryAnalyzerTypesGridViewer.prototype.initializeContextMenu = function (dataIndex) {
                    var rowText = this.getRowTextString(dataIndex);
                    if(rowText) {
                        MemoryAnalyzerViewer.dataForClipboard = rowText;
                        return true;
                    }
                    return false;
                };
                MemoryAnalyzerTypesGridViewer.prototype._trySorting = function (sortOrder, sortColumns) {
                    var _this = this;
                    this._sortOrderIndex = sortOrder[0].index;
                    this._sortOrderOrder = sortOrder[0].order;
                    this.adaptor()._call("ObjectSummariesSetFilterAndSortOrder", this._filter, this._sortOrderIndex, this._sortOrderOrder).done(function () {
                        _this.refresh();
                        _this._currentSelectedIndex = -1;
                        MemoryAnalyzerViewer.instance.resetCurrentSelectedIndex();
                        _this._typeRefGraphShow(false);
                        _this._refGraphShow(false);
                        _this._clearSelection();
                        _this._refGraphNoDataElement.style.display = "block";
                    });
                };
                MemoryAnalyzerTypesGridViewer.prototype.translateColumn = function (row, index) {
                    var retval = _super.prototype.translateColumn.call(this, row, index);
                    if(!row) {
                        if(index === "TagName") {
                            retval = Plugin.Resources.getString("LoadRowDataText");
                        }
                    } else {
                        if(row.SubItemsCount > this._defaultMaxObjectsCount) {
                            row.SubItemsCount = this._defaultMaxObjectsCount + 1;
                        }
                        if(index === "Count") {
                            if(row.SubItemsCount === 0 || row.Count === -1) {
                                retval = "";
                            } else {
                                if(!retval) {
                                    retval = "0";
                                }
                                retval = MemoryAnalyzer.FormattingHelpers.getDecimalLocaleString(retval, true, false);
                            }
                        } else if(index === "TotalSize" || index === "RetainedSize") {
                            if(row.Count === -1 || (row.path.length() > 1 && row.path.last() === this._defaultMaxObjectsCount)) {
                                retval = "";
                            } else {
                                if(!retval) {
                                    retval = "0";
                                }
                                retval = MemoryAnalyzer.FormattingHelpers.getDecimalLocaleString(retval, true, false);
                            }
                        } else if(index === "TagName") {
                            if(row.Count !== -1) {
                                if(row.path.length() > 1 && row.path.last() === this._defaultMaxObjectsCount) {
                                    retval = Plugin.Resources.getString("GridTrimLimit").replace("{0}", this._defaultMaxObjectsCount.toString());
                                } else {
                                    retval = MemoryAnalyzer.FormattingHelpers.getNativeDigitLocaleString(retval);
                                }
                            } else {
                                retval = Plugin.Resources.getString("ObjectNotAvailable");
                            }
                        } else {
                            if(row.Count === 0 && row.TotalSize !== 0 || row.Count === -1) {
                                retval = "";
                            } else {
                                if(!retval) {
                                    retval = "0";
                                }
                                retval = MemoryAnalyzer.FormattingHelpers.getDecimalLocaleString(retval, true, true);
                            }
                        }
                    }
                    return retval;
                };
                MemoryAnalyzerTypesGridViewer.prototype.translateExternalPathColumn = function (treePath, index) {
                    return index === "TagName" ? Plugin.Resources.getString("GridLastRow").replace("{0}", this.MaxRows.toString()) : "";
                };
                MemoryAnalyzerTypesGridViewer.prototype.onSelectRow = function (rowIndex) {
                    if(this._currentSelectedIndex === this.getSelectedRowIndex()) {
                        return;
                    }
                    this.activateCurrentRow(rowIndex);
                };
                MemoryAnalyzerTypesGridViewer.prototype.activateCurrentRow = function (rowIndex) {
                    var _this = this;
                    this._currentSelectedIndex = this.getSelectedRowIndex();
                    var path = this.findPathByRow(rowIndex);
                    if(path.length() > 1 && path.last() === this._defaultMaxObjectsCount) {
                        this._typeRefGraphShow(false);
                        this._refGraphShow(false);
                        MemoryAnalyzerViewer.instance.resetCurrentSelectedIndex();
                        this._refGraphNoDataElement.style.display = "block";
                    } else if(path.length() == 1) {
                        this._dataArray.get(path.path, function (value, needUpdate) {
                            _this.adaptor()._call("OnSelectType", value["Tag"]).done(function (isOk) {
                                if(isOk) {
                                    _this._currentSelectedItemTagName = value["TagName"];
                                    _this._refGraphNoDataElement.style.display = "none";
                                    _this._refGraphShow(false);
                                    _this._typeRefGraphShow(true);
                                }
                            });
                        });
                    } else if(path.length() == 2) {
                        this._dataArray.get(path.path, function (value, needUpdate) {
                            if(value["TagName"] === "<noobject>") {
                                _this._refGraphShow(false);
                                _this._typeRefGraphShow(false);
                                MemoryAnalyzerViewer.instance.resetCurrentSelectedIndex();
                                _this._refGraphNoDataElement.style.display = "block";
                            } else {
                                var objectTag = value["Tag"];
                                _this.adaptor()._call("OnSelectObject", objectTag).done(function (isOk) {
                                    if(isOk) {
                                        _this._currentSelectedItemTagName = value["TagName"];
                                        _this._refGraphNoDataElement.style.display = "none";
                                        _this._typeRefGraphShow(false);
                                        _this._refGraphShow(true);
                                    }
                                });
                            }
                        });
                    } else {
                        this._typeRefGraphShow(false);
                        this._refGraphShow(false);
                        MemoryAnalyzerViewer.instance.resetCurrentSelectedIndex();
                        this._refGraphNoDataElement.style.display = "block";
                    }
                };
                MemoryAnalyzerTypesGridViewer.prototype.selectedTagName = function () {
                    return this._currentSelectedItemTagName;
                };
                return MemoryAnalyzerTypesGridViewer;
            })(Common.Controls.DynamicGrid.DynamicGridViewer);            
            var MemoryAnalyzerTypeRefGraphViewer = (function (_super) {
                __extends(MemoryAnalyzerTypeRefGraphViewer, _super);
                function MemoryAnalyzerTypeRefGraphViewer(root, dataArray, gridContextMenu, columns) {
                    this._columns = columns;
                    var options = new Common.Controls.DynamicGrid.DynamicGridViewerOptions(gridContextMenu, null, this._columns, null);
                    options.overflowColumn = true;
                    options.header = true;
                                _super.call(this, dataArray, root, options);
                    this._graphDomElement = root;
                    this.showGraph(false);
                    this.onSort([
                        new Common.Controls.Grid.SortOrderInfo(this._columns[this._columns.length - 1].index, "desc")
                    ], []);
                }
                MemoryAnalyzerTypeRefGraphViewer.prototype.translateColumn = function (row, index) {
                    var retval;
                    if(!row) {
                        if(index === "Tag") {
                            retval = Plugin.Resources.getString("LoadRowDataText");
                        }
                    } else {
                        retval = row && row[index] !== undefined ? row[index] : "";
                        if((index === "RetainedCount" || index === "RefCount" || index === "RetainedSize" || index === "Count" || index === "TotalSize") && retval != "") {
                            retval = MemoryAnalyzer.FormattingHelpers.getDecimalLocaleString(retval, true, false);
                        }
                        if(index.search("Diff") !== -1) {
                            if(row["RetainedCount"] !== undefined || row["RefCount"] !== undefined) {
                                retval = MemoryAnalyzer.FormattingHelpers.getDecimalLocaleString(retval, true, true);
                            } else {
                                retval = "";
                            }
                        }
                    }
                    return retval;
                };
                MemoryAnalyzerTypeRefGraphViewer.prototype.translateExternalPathColumn = function (treePath, index) {
                    return index === "Tag" ? Plugin.Resources.getString("GridLastRow").replace("{0}", (this.getFirstLevelCount() - treePath.path[0]).toString()) : "";
                };
                MemoryAnalyzerTypeRefGraphViewer.prototype.showGraph = function (show) {
                    this._graphDomElement.style.display = show ? "block" : "none";
                    if(show) {
                        this.initializeDataSource();
                        this.scheduleUpdate();
                    }
                };
                MemoryAnalyzerTypeRefGraphViewer.prototype.expandRoot = function () {
                    this.expandNode(new Common.Controls.DynamicGrid.TreePath([
                        0
                    ]));
                };
                MemoryAnalyzerTypeRefGraphViewer.prototype.onCtrlC = function () {
                    var dataIndex = this.getSelectedDataIndex();
                    var rowText = this.getRowTextString(dataIndex);
                    if(rowText) {
                        MemoryAnalyzerViewer.dataForClipboard = rowText;
                        MemoryAnalyzerViewer.copySelectedRowToClipboard(null, null, null);
                    }
                };
                MemoryAnalyzerTypeRefGraphViewer.prototype.initializeContextMenu = function (dataIndex) {
                    var rowText = this.getRowTextString(dataIndex);
                    if(rowText) {
                        MemoryAnalyzerViewer.dataForClipboard = rowText;
                        return true;
                    }
                    return false;
                };
                MemoryAnalyzerTypeRefGraphViewer.prototype._trySorting = function (sortOrder, sortColumns) {
                    var _this = this;
                    this._sortOrderIndex = sortOrder[0].index;
                    this._sortOrderOrder = sortOrder[0].order;
                    this.refreshSortingOrder(function () {
                        _this.refresh();
                        _this.expandRoot();
                    });
                };
                MemoryAnalyzerTypeRefGraphViewer.prototype.refreshSortingOrder = function (next) {
                    if (typeof next === "undefined") { next = function () {
                    }; }
                    this.adaptor()._call("TypeRefGraphSetSortOrder", this._sortOrderIndex, this._sortOrderOrder).done(function () {
                        next();
                    });
                };
                return MemoryAnalyzerTypeRefGraphViewer;
            })(Common.Controls.DynamicGrid.DynamicGridViewer);            
            var MemoryAnalyzerRefGraphViewer = (function (_super) {
                __extends(MemoryAnalyzerRefGraphViewer, _super);
                function MemoryAnalyzerRefGraphViewer(root, dataArray, gridContextMenu, columns, direction) {
                    var _this = this;
                    this._columns = columns;
                    this._graphDirection = direction;
                    if(this._graphDirection === RefGraphDirection.Backward) {
                        this._columns[0].getCellContents = function (rowInfo, dataIndex, expandedState, level, column, indentIndex, columnOrder) {
                            return _this._drawRefCell(rowInfo, dataIndex, expandedState, level, column, indentIndex, columnOrder);
                        };
                    }
                    var options = new Common.Controls.DynamicGrid.DynamicGridViewerOptions(gridContextMenu, null, this._columns, null);
                    options.overflowColumn = true;
                                _super.call(this, dataArray, root, options);
                    this._graphDomElement = root;
                    this.showGraph(false);
                }
                MemoryAnalyzerRefGraphViewer.prototype.translateColumn = function (row, index) {
                    var retval;
                    if(!row) {
                        if(index === "Tag") {
                            retval = Plugin.Resources.getString("LoadRowDataText");
                        }
                    } else if(this._graphDirection === RefGraphDirection.Forward) {
                        if(index === "Tag") {
                            retval = MemoryAnalyzer.FormattingHelpers.getNativeDigitLocaleString(row["TypeName"] + "    " + row["Tag"]);
                        } else {
                            retval = MemoryAnalyzer.FormattingHelpers.getDecimalLocaleString(_super.prototype.translateColumn.call(this, row, index), true, false);
                        }
                    } else {
                        retval = MemoryAnalyzer.FormattingHelpers.getNativeDigitLocaleString(row["TypeName"] + "    " + row["Tag"]);
                    }
                    return retval;
                };
                MemoryAnalyzerRefGraphViewer.prototype.translateExternalPathColumn = function (treePath, index) {
                    return index === "Tag" ? Plugin.Resources.getString("GridLastRow").replace("{0}", (this.getFirstLevelCount() - treePath.path[0]).toString()) : "";
                };
                MemoryAnalyzerRefGraphViewer.prototype.showGraph = function (show) {
                    this._graphDomElement.style.display = show ? "block" : "none";
                    if(show) {
                        this.initializeDataSource();
                        this.scheduleUpdate();
                    }
                };
                MemoryAnalyzerRefGraphViewer.prototype.expandRoot = function () {
                    var treePath = new Common.Controls.DynamicGrid.TreePath([
                        0
                    ]);
                    if(this._graphDirection === RefGraphDirection.Forward) {
                        this.expandNode(treePath);
                    } else {
                        this.expandPathToRoot(treePath, this._dataArray.dataSourceGeneration());
                    }
                };
                MemoryAnalyzerRefGraphViewer.prototype.expandPathToRoot = function (treePath, dataSourceGeneration, callback) {
                    var _this = this;
                    this.getValue(treePath, function (value, needUpdate) {
                        if(dataSourceGeneration !== _this._dataArray.dataSourceGeneration()) {
                            return;
                        }
                        if(value.IsOnPathToRoot === true) {
                            _this.expandNode(treePath);
                            var subItemsCount = value["SubItemsCount"];
                            _this.expandPathToRootHelper(treePath, 0, subItemsCount, dataSourceGeneration, callback);
                        } else if(callback) {
                            callback();
                        }
                    });
                };
                MemoryAnalyzerRefGraphViewer.prototype.expandPathToRootHelper = function (treePath, i, subItemsCount, dataSourceGeneration, callback) {
                    var _this = this;
                    if(dataSourceGeneration !== this._dataArray.dataSourceGeneration()) {
                        return;
                    }
                    if(i < subItemsCount) {
                        var childTreePath = new Common.Controls.DynamicGrid.TreePath(treePath.path);
                        childTreePath.concat(new Common.Controls.DynamicGrid.TreePath([
                            i
                        ]));
                        this.expandPathToRoot(childTreePath, dataSourceGeneration, function () {
                            if(dataSourceGeneration !== _this._dataArray.dataSourceGeneration()) {
                                return;
                            }
                            _this.expandPathToRootHelper(treePath, i + 1, dataSourceGeneration, subItemsCount);
                        });
                    } else if(callback) {
                        callback();
                    }
                };
                MemoryAnalyzerRefGraphViewer.prototype.createElementWithClass = function (tagName, className) {
                    var element = document.createElement(tagName);
                    if(className) {
                        element.className = className;
                    }
                    return element;
                };
                MemoryAnalyzerRefGraphViewer.prototype._drawRefCell = function (rowInfo, dataIndex, expandedState, level, column, indentIndex, columnOrder) {
                    column.width = this.canvasClientWidth() - 4;
                    var cellElement = this.createElementWithClass("div", "grid-cell-ref");
                    cellElement.style.width = (column.width) + "px";
                    var value = this.getColumnText(dataIndex, column, columnOrder);
                    Common.Controls.Grid.GridControl._setTooltip(cellElement, column.hasHTMLContent ? "" : value, 65);
                    if(value) {
                        cellElement.innerText = value;
                    } else {
                        cellElement.innerHTML = "&nbsp;";
                    }
                    if(columnOrder === indentIndex && level > 0) {
                        var indent = ((level * 16) - 13);
                        column.indentOffset = indent;
                        if(expandedState !== 0) {
                            var treeSign = this.createElementWithClass("div", "icon grid-tree-icon");
                            treeSign.style.left = indent + "px";
                            cellElement.appendChild(treeSign);
                            if(expandedState > 0) {
                                treeSign.classList.add("icon-tree-expanded");
                            } else {
                                treeSign.classList.add("icon-tree-collapsed");
                            }
                        }
                        cellElement.style.textIndent = (level * 16) + "px";
                    }
                    return cellElement;
                };
                MemoryAnalyzerRefGraphViewer.prototype.onCtrlC = function () {
                    var dataIndex = this.getSelectedDataIndex();
                    var rowText = this.getRowTextString(dataIndex);
                    if(rowText) {
                        MemoryAnalyzerViewer.dataForClipboard = rowText;
                        MemoryAnalyzerViewer.copySelectedRowToClipboard(null, null, null);
                    }
                };
                MemoryAnalyzerRefGraphViewer.prototype.initializeContextMenu = function (dataIndex) {
                    var rowText = this.getRowTextString(dataIndex);
                    if(rowText) {
                        MemoryAnalyzerViewer.dataForClipboard = rowText;
                        return true;
                    }
                    return false;
                };
                MemoryAnalyzerRefGraphViewer.prototype._onContainerResize = function (e) {
                    this._columns[0].width = this.canvasClientWidth() - 4;
                    _super.prototype._onContainerResize.call(this, e);
                };
                MemoryAnalyzerRefGraphViewer.prototype._updateViewport = function (includeNonDirtyRows) {
                    _super.prototype._updateViewport.call(this, includeNonDirtyRows);
                    this.widenRows(this.canvasClientWidth());
                };
                MemoryAnalyzerRefGraphViewer.prototype._trySorting = function (sortOrder, sortColumns) {
                    var _this = this;
                    this._sortOrderIndex = sortOrder[0].index;
                    this._sortOrderOrder = sortOrder[0].order;
                    this.refreshSortingOrder(function () {
                        _this.refresh();
                        _this.expandRoot();
                    });
                };
                MemoryAnalyzerRefGraphViewer.prototype.refreshSortingOrder = function (next) {
                    if (typeof next === "undefined") { next = function () {
                    }; }
                    this.adaptor()._call("ForwardRefGraphSetSortOrder", this._sortOrderIndex, this._sortOrderOrder).done(function () {
                        next();
                    });
                };
                return MemoryAnalyzerRefGraphViewer;
            })(Common.Controls.DynamicGrid.DynamicGridViewer);            
            Plugin.addEventListener("pluginready", function () {
                MemoryAnalyzerViewer.instance = new MemoryAnalyzerViewer();
            });
        })(ManagedMemoryAnalyzer.HeapViewer || (ManagedMemoryAnalyzer.HeapViewer = {}));
        var HeapViewer = ManagedMemoryAnalyzer.HeapViewer;
    })(Debugger.ManagedMemoryAnalyzer || (Debugger.ManagedMemoryAnalyzer = {}));
    var ManagedMemoryAnalyzer = Debugger.ManagedMemoryAnalyzer;
})(Debugger || (Debugger = {}));

// SIG // Begin signature block
// SIG // MIIasQYJKoZIhvcNAQcCoIIaojCCGp4CAQExCzAJBgUr
// SIG // DgMCGgUAMGcGCisGAQQBgjcCAQSgWTBXMDIGCisGAQQB
// SIG // gjcCAR4wJAIBAQQQEODJBs441BGiowAQS9NQkAIBAAIB
// SIG // AAIBAAIBAAIBADAhMAkGBSsOAwIaBQAEFHJXXs4njaKk
// SIG // woh+BlIPv5GshS8LoIIVgjCCBMMwggOroAMCAQICEzMA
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
// SIG // L54/LlUWa8kTo/0xggSbMIIElwIBATCBkDB5MQswCQYD
// SIG // VQQGEwJVUzETMBEGA1UECBMKV2FzaGluZ3RvbjEQMA4G
// SIG // A1UEBxMHUmVkbW9uZDEeMBwGA1UEChMVTWljcm9zb2Z0
// SIG // IENvcnBvcmF0aW9uMSMwIQYDVQQDExpNaWNyb3NvZnQg
// SIG // Q29kZSBTaWduaW5nIFBDQQITMwAAALARrwqL0Duf3QAB
// SIG // AAAAsDAJBgUrDgMCGgUAoIG0MBkGCSqGSIb3DQEJAzEM
// SIG // BgorBgEEAYI3AgEEMBwGCisGAQQBgjcCAQsxDjAMBgor
// SIG // BgEEAYI3AgEVMCMGCSqGSIb3DQEJBDEWBBTr6a8FeU9G
// SIG // DZAhuRhkrtvhV/oSUjBUBgorBgEEAYI3AgEMMUYwRKAq
// SIG // gCgATQBhAG4AYQBnAGUAZABIAGUAYQBwAFYAaQBlAHcA
// SIG // ZQByAC4AagBzoRaAFGh0dHA6Ly9taWNyb3NvZnQuY29t
// SIG // MA0GCSqGSIb3DQEBAQUABIIBAL0p1SP9PtTOXeFsKGff
// SIG // TrTvU+YFrMdnfeF7x1y+kPcLcMzdrhqX+BN9uKfv31ok
// SIG // 9XmqKV4VF8RLuV8+c7Gpl04ZmNf5bm9dFVAwm2V5yjps
// SIG // TQaZbgAts2KRAPOY791Ol5W30h7KK5yOCiQcvsY9DZTY
// SIG // KwlznWMa0qESM7jZO2+hYpo1vuitwV+1v7nGUbmKytuD
// SIG // o/TgmwVd5DbC+QdVcZKWtHWMbu+gs/NOldbyxw+fMwNw
// SIG // auizGQG9PdLF/PGC7xEWjZrhwtn7QAlHm/ghW6zpabiH
// SIG // AxBhnGKqLQ6zZsIRGoEB3i8IrnFseXqCgN2m+hbyOG1q
// SIG // VQG4VHdAvxaNDZuhggIoMIICJAYJKoZIhvcNAQkGMYIC
// SIG // FTCCAhECAQEwgY4wdzELMAkGA1UEBhMCVVMxEzARBgNV
// SIG // BAgTCldhc2hpbmd0b24xEDAOBgNVBAcTB1JlZG1vbmQx
// SIG // HjAcBgNVBAoTFU1pY3Jvc29mdCBDb3Jwb3JhdGlvbjEh
// SIG // MB8GA1UEAxMYTWljcm9zb2Z0IFRpbWUtU3RhbXAgUENB
// SIG // AhMzAAAAM+UnhqMOSiqAAAAAAAAzMAkGBSsOAwIaBQCg
// SIG // XTAYBgkqhkiG9w0BCQMxCwYJKoZIhvcNAQcBMBwGCSqG
// SIG // SIb3DQEJBTEPFw0xMzEwMDUwOTA1MTBaMCMGCSqGSIb3
// SIG // DQEJBDEWBBT1x7QwBN880TrAy2QWKfck7o09XTANBgkq
// SIG // hkiG9w0BAQUFAASCAQBkPyDimRHR+SBMfHaUtW0qCMNs
// SIG // f/bCfmUwPyT9fl5rRVnPymqW4qvy6XEkjk2axDksQ3SP
// SIG // OfvNa4H0AA+KB0pBrkSSSzMfTd+RH76gPFwoll2zmgVT
// SIG // lwfy9DrdPVhT6lQkorvjWHv2IVci0lhgEn2qMGjoxwMB
// SIG // RwxsAj5tHEnOk3/Sq7trQC1pFcNgQeAT/IHtUI+nFAis
// SIG // KqkBtA0w71qgxTE8WVsZVwN36mfOT2GfUosbFUNXJcFf
// SIG // uyULKwpvXJLuwN8+JQtlfp2UWp7iNuLo8LjIVE4dhlHE
// SIG // fflnQLwxax+GGVHz8IUzCn2QVLFCKlIidJXDh2HwXVG+
// SIG // bbmf9+g+
// SIG // End signature block
