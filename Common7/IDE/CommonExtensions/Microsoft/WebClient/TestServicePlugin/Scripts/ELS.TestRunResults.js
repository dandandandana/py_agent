var elsFramework = new ELSFramework();
var fetchStringFromResource;

var TFSControls, TFSGrids, TFSMenus, TFSCommonControls;
var TFSCore;
var selectedNodeText;

var currentRowSelector = "#grid-host .grid-row-current";
var idColumnNumber = 0;
var stateColumnNumber = 1;

var toolBarManualRefreshID = "toolBarManualRefresh";
var toolBarOpenID = "toolBarOpen";
var toolBarStopID = "toolBarStop";

var gridHostContainer = "#grid-host";
var GridContextMenuOpenOptionID = "GridContextMenuOpenOption";
var GridContextMenuStopOptionID = "GridContextMenuStopOption";
var gridObject;
var topMenuBar;
var filterHostContainer = "#test-run-filter";
var filterMenu;
var treeView;
var gridOptions;
var currentFilterRunById = "current_Filter_RunById";
var currentFilterDateId = "current_Filter_Date_Id";
var currentFilterStateId = "current_Filter_StateId";

var currentFilterRunByAllId = "current_Filter_RunBy_All_Id";
var currentFilterDateAnyId = "current_Filter_Date_Any_Id";
var currentFilterStateAllId = "current_Filter_State_All_Id";
var testRunFilter = new TestRunFilter();
var sortOrderColumn = 4;
var sortOrderOption = "desc";

var filterDateTodayId = "filterDateTodayID";
var filterRunByMeId = "@Me";
var requestedBy = {};
var statesObject = {};
var hideColumnsTillIndex = 1;
var maxLengthForStateColumn = 0;
var setIntervalId = null;
var splitter;
var updatedTestRunData = [];
var gridColumnsNameMapping = {
    // All hidden column we are mapping in the start. And we should initialize the
    // hideColumnsTillIndex properly.
    Id: "Run GUID",
    State: "GridColumnState",
    RunNumber: "GridColumnId",
    Name: "GridColumnName",
    Created: "GridColumnCreated",
    Finished: "GridColumnFinished",
    Duration: "GridColumnDuration",
    VirtualUserCount: "GridColumnVirtualUserCount",
    StartedBy: "GridColumnStartedBy",
};

var stoppingTestRun = false;

window.onerror = function (msg, url, linenumber) {
    //Don't throw alert - we should land here as result of code flaw only, doesnot make sense to keep throwing popups on UI for such issues.
    elsFramework.LogError("ScriptedSandbox.exe, Msg: " + msg + " Url: " + url + " Line: " + linenumber);
    return true;
}

function getSortOrderOption() {
    return [
        {
            index: sortOrderColumn,
            order: sortOrderOption
        }
    ];
}
function testRunsObjectViewHelper(data) {
    if (data.length == 0) {
        hideOpenStopButtons();
    }
    var selectedIndex = gridObject.getSelectedRowIndex();
    if (data.length > 0 && selectedIndex === -1) {
        gridObject.setSelectedDataIndex(0);
        selectedIndex = gridObject.getSelectedRowIndex();
    }
    if (selectedIndex >= 0 && data.length > selectedIndex) {
        var testId = data[selectedIndex].Id;
    }
    gridObject.setDataSource(getSourceOptionsForTestRunsGrid(data), null, gridObject.getColumns(), gridObject.getSortOrder());
    // By default filter is not getting applied so firing the sortBy event on the grid.
    gridObject._sortBy(gridObject._columns[gridObject.getSortOrder().index], false);
    if (selectedIndex >= 0 && data.length > selectedIndex) {
        for (var i = 0, len = data.length; i < len; i++) {
            if (testId === data[i].Id) {
                gridObject.setSelectedDataIndex(i);
                break;
            }
        }
        updateMenuBar();
    }
}
// Received a JSON Object from the C# Layer, Constructs the grid options and then constructs the grid.
function testRunsObjectView(data) {
    testRunsObjectViewHelper(data);
    hideProgressBar();
    statesObject = {};
    autoRefresh(data);
    elsFramework.GetCodeMarkers().fire(elsFramework.GetCodeMarkers().CodeMarkerValues.PerfELS_OpeningLTMWindowWithRunsEnd);
}

function clearTopband() {
    $('#headerdiv').hide();
    $('#topbandtext').html("");
    $('#topbandlinks').html("");
}

function refresh() {
    clearTopband()
    if (setIntervalId) {
        clearInterval(setIntervalId);
        setIntervalId = null;
    }
    getTestRunNames();
}

function displayIntermittentError(error) {
    $('#topbandtext').html("&nbsp;" + error + "&nbsp;");
    $('#topbandlinks').html("<a id='viewdetails'>" +
        fetchStringFromResource("ViewDetailsLink") +
        "</a>&nbsp;|&nbsp;<a id='refresh'>" +
        fetchStringFromResource("RetryTag") +
        "</a>");

    $('#refresh').click(refresh);
    var newHtml = [];
    newHtml.push("<div unselectable=\"off\">" + error + "</div>");

    $('#viewdetails').click(function () {
        ShowBasicDialog($('#intermittenterrordetails'), fetchStringFromResource("ErrorDetailsTag"), newHtml);
    });
    $('#headerdiv').show();
}

function autoRefresh(data) {
    // this deals with Autorefreshing LTM Window every 30 seconds
    var count = data.length, //get count of total entries in the grid . Gives you details of all the runs
        currentlyTrackedIds = "",
        index = 0,
        statesCount = 0;

    for (index = 0; index < count; index++) {
        if (!(gridObject.getRowData(index)[stateColumnNumber].IsFinished())) {
            statesObject[gridObject.getRowData(index)[idColumnNumber]] = true;
        }
    }
    updatedTestRunData = data;
    statesCount = Object.keys(statesObject).length;
    if (statesCount > 0) {
        setIntervalId = setInterval(function () {
            clearTopband();
            currentlyTrackedIds = "";
            separator = ""; // Initially separator is empty, after first assignment, it turns into a comma [for CSV]
            for (var key in statesObject) {
                currentlyTrackedIds = currentlyTrackedIds + separator + key;
                separator = ",";
            }

            var testRunIdsFilter = new TestRunFilter();
            testRunIdsFilter.IdList = currentlyTrackedIds;
            elsFramework.GetTestServiceClient().GetTestRuns(testRunIdsFilter,
                function (testRuns) {
                    UpdateTransientTestRunView(testRuns);
                    statesCount = Object.keys(statesObject).length;
                    if (setIntervalId != null) {
                        testRunsObjectViewHelper(updatedTestRunData);
                    }
                    if (statesCount === 0) {
                        clearInterval(setIntervalId);
                        setIntervalId = null;
                        statesObject = {};
                    }
                }, function (error) {
                elsFramework.LogError("Get test runs by ID list error: " + error.message);
                if (elsFramework.GetTestServiceClient().IsIntermittentError(error)) {
                    displayIntermittentError(error.message);
                }
            });

        }, 30000);
    }
}

function UpdateTransientTestRunView(testRuns) {
    $.each(testRuns, function (index, run) {
        if (run.Id) {
            UnstableTestRunView(run);
        }
    });
}

function UnstableTestRunView(testRunData) {
    if ((testRunData.State === LoadTestRunState.Completed) || (testRunData.State === LoadTestRunState.Aborted) || (testRunData.State === LoadTestRunState.Error)) {
        //state is now stable , modify the key of dictionary
        if (testRunData.Id in statesObject) {
            delete statesObject[testRunData.Id];
        }
    }
    for (var i = 0, len = updatedTestRunData.length; i < len; i++) {
        if (updatedTestRunData[i].Id === testRunData.Id) {
            updatedTestRunData.splice(i, 1);
            updatedTestRunData.push(testRunData);
        }
    }
}


function myCopySelectedRow() {
    gridObject._beginCopySelection(null, null);
}

function getColumnOptionsForTestRunsGrid() {
    var columnOption = [];
    var columnWidth = 0;
    var columnIndex = 0;
    for (var property in gridColumnsNameMapping) {
        switch (gridColumnsNameMapping[property]) {

            case gridColumnsNameMapping.State:
            case gridColumnsNameMapping.RunNumber:
            case gridColumnsNameMapping.Duration:
                // For hidden column width will not matter.
            case gridColumnsNameMapping.Id:
            case gridColumnsNameMapping.VirtualUserCount:
                columnWidth = 75;
                break;
            case gridColumnsNameMapping.Name:
            case gridColumnsNameMapping.StartedBy:
                columnWidth = 150;
                break;
            case gridColumnsNameMapping.Created:
            case gridColumnsNameMapping.Finished:
                columnWidth = 130;
                break;
        }
        if (columnIndex < hideColumnsTillIndex) {
            columnOption[columnIndex] = { text: gridColumnsNameMapping[property], index: (columnIndex), width: columnWidth, hidden: true };
        }
        else {
            columnOption[columnIndex] = { text: fetchStringFromResource(gridColumnsNameMapping[property]), index: (columnIndex), width: columnWidth };
        }

        // For State we want to show the column content with different colors according to the state vlaue.
        if (gridColumnsNameMapping[property] == gridColumnsNameMapping.State) {
            // State is being stored as internally as a class TestStatus, we need to specify a comparer for the same.
            columnOption[columnIndex].comparer = function (column, order, rowA, rowB) {
                var v1 = rowA[column.index];
                var v2 = rowB[column.index];

                return TFSCore.StringUtils.localeIgnoreCaseComparer(v1.ToUIString(), v2.ToUIString());
            };
            //To allow proper functioning of ctr+C
            columnOption[columnIndex].getColumnValue = function (dataIndex, columnIndex) {
                return this._dataSource[dataIndex][columnIndex].ToUIString();
            };
            // Set maxLength for the state as it is not string so grid apis will not calculate it.
            columnOption[columnIndex].maxLength = maxLengthForStateColumn;

            columnOption[columnIndex].getCellContents = function (rowInfo, dataIndex, expandedState, level, column, indentIndex, columnOrder) {
                var testStatus = this.getColumnValue(dataIndex, column.index);
                return $("<div class='grid-cell'/>").width(column.width || maxLengthForStateColumn).html("<div class='test-outcome test-outcome-" + testStatus.State + "'></div><span class='test-outcome-status-text'>" + testStatus.ToUIString() + "</span>");
            };
        }
        else if (gridColumnsNameMapping[property] == gridColumnsNameMapping.RunNumber
                 || gridColumnsNameMapping[property] == gridColumnsNameMapping.VirtualUserCount) {
            columnOption[columnIndex].comparer = function (column, order, rowA, rowB) {
                var a = parseInt(rowA[column.index]);
                var b = parseInt(rowB[column.index]);

                if (a == b) {
                    return 0;
                } else if (a > b) {
                    return 1;
                } else {
                    return -1;
                }
            }
        }
            // For dates, writing the data provider so that we can show the dates in right format.
        else if (property == "Created" || property == "Finished") {
            // As this is date field so setting the max length according to the text we are going to set through getCellContents call.
            var date = new Date();
            columnOption[columnIndex].maxLength = date.toLocaleString().length;

            columnOption[columnIndex].getCellContents = function (rowInfo, dataIndex, expandedState, level, column, indentIndex, columnOrder) {
                if (typeof (this.getColumnValue(dataIndex, column.index)) === 'undefined') {
                    return $("<div class='grid-cell'/>").width(column.width || 150).text("");
                }
                else {
                    var date = new Date(this.getColumnValue(dataIndex, column.index));
                    return $("<div class='grid-cell'/>").width(column.width || 150).text(date.toLocaleString());
                }
            };
            columnOption[columnIndex].getColumnValue = function (dataIndex, columnIndex) {
                if (typeof this._dataSource[dataIndex][columnIndex] !== 'undefined')
                    return (new Date(this._dataSource[dataIndex][columnIndex])).toLocaleString();
                else
                    return this._dataSource[dataIndex][columnIndex];
            };
        }

        columnIndex++;
    }
    return columnOption;
}

function getSourceOptionsForTestRunsGrid(testRunsArray) {
    var testRunsArrayLength = testRunsArray.length;
    var sourceOption = [];
    if (testRunsArrayLength > 0) {

        var rowIndex = 0;
        $.each(testRunsArray, function () {

            var columnIndex = 0;
            var testRunValues = [];
            var ignoreRunSpecificDetails = this.RunSpecificDetails == null;
            var runSpecificDetailsObject
                    = (ignoreRunSpecificDetails == false ? JSON.parse(this.RunSpecificDetails) : null);
            for (var property in gridColumnsNameMapping) {
                switch (gridColumnsNameMapping[property]) {

                    case gridColumnsNameMapping.VirtualUserCount:
                        if (ignoreRunSpecificDetails == false) {
                            testRunValues[columnIndex] = runSpecificDetailsObject[property];
                        }
                        break;
                    case gridColumnsNameMapping.Created:
                        var dateTime = new DateTime(this[property], "ISO");
                        testRunValues[columnIndex] = dateTime.GetJSDate().getTime();
                        break;
                    case gridColumnsNameMapping.Finished:
                        // Storing the dates in milliseconds only, for show it will be
                        // converted to string by getCellContents override. For sorting
                        // default sort will work.
                        var currentTestRunState = new TestStatus(this.State, this.SubState, elsFramework.GetResource());
                        if (currentTestRunState.IsCompleted() || currentTestRunState.IsAborted()) {
                            var dateTime = new DateTime(this[property], "ISO");
                            testRunValues[columnIndex] = dateTime.GetJSDate().getTime();
                        }
                        break;
                    case gridColumnsNameMapping.StartedBy:
                        if (this.StartedBy.DisplayName.trim()) {
                            testRunValues[columnIndex] = this.StartedBy.DisplayName;
                            requestedBy[testRunValues[columnIndex]] = this.StartedBy.UserId;
                        }
                        else {
                            testRunValues[columnIndex] = this.CreatedBy.DisplayName;
                            requestedBy[testRunValues[columnIndex]] = this.CreatedBy.UserId;
                        }
                        break;
                    case gridColumnsNameMapping.State:
                        var currentTestRunState = new TestStatus(this.State, this.SubState, elsFramework.GetResource());
                        testRunValues[columnIndex] = currentTestRunState;
                        break;
                    case gridColumnsNameMapping.Duration:
                        if (ignoreRunSpecificDetails == false) {
                            testRunValues[columnIndex] = new TimeSpan(runSpecificDetailsObject[property]).ToString();
                        }
                        break;
                    default:
                        testRunValues[columnIndex] = this[property];
                        break;
                }
                columnIndex++;
            }
            sourceOption[rowIndex] = testRunValues;
            rowIndex++;
        });
    }
    return sourceOption;
}


function constructGridOptionsFromTestRunResults() {

    var gridOptions = {
        columns: getColumnOptionsForTestRunsGrid(),
        allowMultiSelect: false,
        gutter: {
            contextMenu: true
        },
        contextMenu: {
            items: getContextMenuForGrid(),
            executeAction: function (e, args) {
                handleContextMenuClick(e, args);
            },
            getCommandState: function (commandId, context) {
                if (commandId == GridContextMenuStopOptionID) {
                    var currentSelectedRow = $(currentRowSelector);
                    if (currentSelectedRow) {
                        if (gridObject.getRowData(gridObject.getSelectedRowIndex())[stateColumnNumber].IsFinished()
                                || gridObject.getRowData(gridObject.getSelectedRowIndex())[stateColumnNumber].IsStopping()
                                || stoppingTestRun) {
                            return TFSMenus.MenuItemState.Disabled;
                        }
                    }
                }

                return TFSMenus.MenuItemState.None;
            }
        },
        // Setting sort order, but this is currently not being hounored properly,
        // by web access layer, need to find a workaround for the same.
        sortOrder: getSortOrderOption(),
        openRowDetail: function (e, args) {
            openCurrentSelectedTestRun();
        }
    };

    return gridOptions;
}

function createMenubarItems() {
    var items = [];

    items.push({ id: toolBarManualRefreshID, icon: "icon-refresh", title: fetchStringFromResource("ToolBarRefresh") });

    items.push({ separator: true });

    items.push({ id: toolBarOpenID, icon: "icon-open-2", title: fetchStringFromResource("ToolBarOpen") });
    items.push({ id: toolBarStopID, icon: "icon-test-aborted", title: fetchStringFromResource("ToolBarStop") });
    return items;
}

function createMenubar($container, menuBarItems, clickCallBack, showIcon) {
    var menu = TFSControls.BaseControl.createIn(TFSMenus.MenuBar, $container, {
        items: menuBarItems,
        executeAction: function (e, args) {
            clickCallBack(e, args);
        },
        showIcon: showIcon
    });

    return menu;
}

function createTestRunFilters() {
    var filters = [];

    filters.push({
        id: currentFilterStateId, hideDrop: true, text: fetchStringFromResource("FilterStateDefault"),
        childItems: getAllTestStatesForFilters(),
    });

    filters.push({
        id: currentFilterDateId, hideDrop: true, text: fetchStringFromResource("FilterDateLast7Days"),
        childItems: getAllDatesForFilters(),
    });

    //testRunFilter.Modified = getCurrentTimeSpan().ToString();
    // T-7 is by default
    testRunFilter.Modified = 7;

    filters.push({
        id: currentFilterRunById, hideDrop: true, text: fetchStringFromResource("FilterRunByDefault"),
        childItems: getAllNamesForFilters()
    });

    var $filterContainer = $(filterHostContainer);
    var showIcon = false;

    filterMenu = createMenubar($filterContainer, filters, handleFilterClick, showIcon);

}

function updateFilterTexts() {
    var runByFilter = $("li[command='" + currentFilterRunById + "']");
    runByFilter.prepend("<span class='filterLabel'>" + fetchStringFromResource("FilterRunByLabel") + " </span>");

    var stateFilter = $("li[command='" + currentFilterStateId + "']");
    stateFilter.prepend("<span class='filterLabel'>" + fetchStringFromResource("FilterStateLabel") + " </span>");

    var dateFilter = $("li[command='" + currentFilterDateId + "']");
    dateFilter.prepend("<span class='filterLabel'>" + fetchStringFromResource("FilterDateLabel") + " </span>");
}


function treeViewCreator(testRunNamesArray, fetchTestRuns) {
    testRunNamesArray.sort();
    var treeData = [];
    treeData.push({ name: fetchStringFromResource("TreeViewAllLoadTest") });
    $.each(testRunNamesArray, function () {
        treeData.push({ name: this.toString() });
    });
    var source = [
        {
            name: fetchStringFromResource("TreeViewLoadTest"),
            children: treeData
        }
    ];
    createTreeView($("#LoadTestsTreeView"), source, fetchTestRuns);
}

// Converts the source to TreeNodes
function convertToTreeNodes(items) {
    return $.map(items, function (item) {
        var node = new TFSControls.TreeNode(item.name);
        node.icon = item.icon;
        if (item.children && item.children.length > 0) {
            node.addRange(convertToTreeNodes(item.children));
        }
        return node;
    });
}

function getContextMenuForGrid() {
    return [
        { id: GridContextMenuOpenOptionID, text: fetchStringFromResource("RightClickOpen"), icon: "icon-open-2" },
        { id: GridContextMenuStopOptionID, text: fetchStringFromResource("RightClickStop"), icon: "icon-test-aborted" },
    ];
}

function createTreeView($container, rawTreeData, fetchTestRuns) {
    // Generate TreeView options
    var treeviewOptions = {
        width: "100%",
        height: "100%",
        nodes: convertToTreeNodes(rawTreeData),
    };
    $container.html('');
    treeView = TFSControls.BaseControl.createIn(TFSCommonControls.TreeView, $container, treeviewOptions);
    treeView.onItemClick = function (selectedTreeItem) {
        handleTreeMenuClick(treeView, selectedTreeItem);
        selectedNodeText = selectedTreeItem.text;
    };
    if (typeof selectedNodeText === 'undefined') {
        treeView.setSelectedNode(treeviewOptions.nodes[0].children[0]);
        selectedNodeText = treeView.getSelectedNode().text;
    }
    else {
        for (var i = 0, len = treeviewOptions.nodes[0].children.length; i < len; i++) {
            if (selectedNodeText == treeviewOptions.nodes[0].children[i].text) {
                treeView.setSelectedNode(treeviewOptions.nodes[0].children[i]);
                break;
            }
        }
    }

    //$(gridHostContainer).html("");
    if (typeof gridOptions == 'undefined') {
        gridOptions = constructGridOptionsFromTestRunResults();
        // Storing gridObject to get the hidden column's data as well.
        gridObject = TFSControls.BaseControl.createIn(TFSGrids.Grid, $(gridHostContainer), gridOptions);
        // Copy funtionality from webAccess layer leads to crash as it looks for the TFSContext for
        // resource files. Hence overriding the _copySelectedItems for me.
        gridObject._copySelectedItems = myCopySelectedRow;
        gridObject.onRowClick = updateMenuBar;
        gridObject.selectedIndexChanged = updateMenuBar;
    }
    if (fetchTestRuns) {
        getTestRuns();
    }
}

function handleContextMenuClick(sender, args) {
    switch (sender.get_commandName()) {
        case GridContextMenuStopOptionID:
            stopCurrentSelectedTestRun();
            break;
        case GridContextMenuOpenOptionID:
            openCurrentSelectedTestRun();
            break;
    }
}

function handleToolBarClick(sender, args) {
    switch (sender.get_commandName()) {
        case toolBarStopID:
            stopCurrentSelectedTestRun();
            break;
        case toolBarOpenID:
            openCurrentSelectedTestRun();
            break;
        case toolBarManualRefreshID:
            // On clicking manual refresh clearing the setIntervalId so as to maintain synchronization of autorefresh i.e. single instance of setInterval getting callled every 30 seconds  
            showLoadingExperience();
            if (setIntervalId) {
                clearInterval(setIntervalId);
                setIntervalId = null;
            }
            getTestRunNames();
            break;
    }
}

function handleFilterClick(sender, args) {

    var command = sender.get_commandName();
    var parentMenu, parentMenuId;

    try {
        parentMenu = sender.get_commandSource()._parent._parent;
        parentMenuId = parentMenu.getCommandId();
        var menuText = sender.get_commandSource().getElement().text();
        parentMenu.updateTitle(menuText);
        parentMenu.updateText(menuText);
        switch (parentMenuId) {
            case currentFilterRunById:
                if (command == currentFilterRunByAllId) {
                    testRunFilter.Runby = undefined;
                }
                else if (command == filterRunByMeId) {
                    testRunFilter.Runby = command;
                }
                break;
            case currentFilterStateId:
                if (command == currentFilterStateAllId) {
                    testRunFilter.State = undefined;
                }
                else {
                    testRunFilter.State = command;
                }
                break;
            case currentFilterDateId:
                if (command == currentFilterDateAnyId) {
                    testRunFilter.Modified = undefined;
                }
                else {
                    if (command == filterDateTodayId) {
                        testRunFilter.Modified = getCurrentTimeSpan().ToString();
                    }
                    else {
                        testRunFilter.Modified = command;
                    }
                }
                break;
        }
    } catch (e) {

    }
    getTestRuns();
}

function handleTreeMenuClick(treeView, selectedTreeItem) {
    if (selectedTreeItem.id > 0) {
        var testName;
        treeView.setSelectedNode(selectedTreeItem);
        if (selectedTreeItem.text !== treeView._options.nodes[0].children[0].text) {
            testRunFilter.TestName = selectedTreeItem.text;
            testName = selectedTreeItem.text;
        }
        else {
            testRunFilter.TestName = "";
            testName = fetchStringFromResource("TreeViewAllLoadTest");
        }
        var rightPane = $("#rightPaneText");
        rightPane.text(testName);
        rightPane.attr("Title", testName);
        getTestRuns();
    }
}

function getCurrentTimeSpan() {
    var currentDateTime = new Date();
    var currentDateOnly = new Date(currentDateTime.toDateString());
    var seconds = (currentDateTime - currentDateOnly) / 1000;
    var timeSpan = new TimeSpan(seconds);
    return timeSpan;
}

function getCurrentSelectedTestRunID() {
    var currentSelectedRow = $(currentRowSelector);
    if (currentSelectedRow.length != 0) {
        return gridObject.getRowData(gridObject.getSelectedRowIndex())[idColumnNumber];
    }
    else
        return null;
}

function showLoadingExperience() {
    clearTopband();
    $(".pageProgressIndicator").show();
    $(".query-title .status-indicator").show();
}

function hideProgressBar() {
    $(".pageProgressIndicator").hide();
    $(".query-title .status-indicator").hide();
}

function onFrameworkReady() {
    fetchStringFromResource = elsFramework.GetResource().GetString;
    buildHTML();
    createTestRunFilters();
    updateFilterTexts();
    topMenuBar = createMenubar($("#LoadTestToolBar"), createMenubarItems(), handleToolBarClick, true);
    hideOpenStopButtons();
    treeViewCreator([], false);
    showLoadingExperience();
    beginGetInitialData();
}

function beginGetInitialData() {
    elsFramework.GetTestServiceClient().GetTestRuns(testRunFilter, initialTestDataCallback, errorCallback);
}

function initialTestDataCallback(data) {
    treeViewCreator(getUniqueTestNames(data), false);
    testRunsObjectView(data);
    showLoadingExperience();
    getTestRunNamesNoAllTestFetch();
}

function getUniqueTestNames(testRunsArray) {
    var testNamesSet = {},
        testNames = [],
        testName = null,
        index = 0,
        totalTestRuns = testRunsArray.length;

    for (index = 0; index < totalTestRuns; index++) {
        testNamesSet[testRunsArray[index].Name] = true;
    }

    for (testName in testNamesSet) {
        testNames.push(testName);
    }

    return testNames;
}


function buildHTML() {
    splitter = TFSControls.BaseControl.createIn(TFSCommonControls.Splitter, $(".hub-content"),
               { enableToggleButton: true, vertical: false, fixedSide: "left", cssClass: "splitter", collapsedLabel: fetchStringFromResource("TreeViewLoadTest") });
    var $leftPaneHtml = $("<div>").addClass("left-hub-content").append($("<div>").attr("id", "LoadTestsTreeView"));
    splitter.leftPane.append($leftPaneHtml);
    var rightPanelHtml = "<div id='headerdiv'><label id='topbandtext' unselectable=\"off\"></label><label id='topbandlinks'></label></div><div>\
                           <div class='hub-title'><div class='query-result-grid-info'>\
                           <table><tr><td class='query-title'><div class='status-indicator inline' style='display: none;'>\
                           <div class='status status-inline'></div><span class='status-progress'></span></div>\
                           <span id='rightPaneText' title='All load tests'>" + fetchStringFromResource("LtmTitleLabel") + "</span></td>\
                           <td class='query-status hub-title-right'>\
                           </td></tr></table></div></div>\
                           <div class='hub-progress pageProgressIndicator' style='display: none;'></div>\
                           <div class='right-hub-content'><div class='hub-pivot'><div class='cutomFilters'>\
                           <div id='test-run-filter'></div>\
                           </div></div><div class='hub-pivot-content'>\
                           <div class='toolbar query-result-grid-toolbar' id='LoadTestToolBar'></div>\
                           <div id='grid-host'></div></div></div></div><div id='intermittenterrordetails'></div>";
    splitter.rightPane.html(rightPanelHtml);
    splitter._element.addClass("hub-splitter divided-section toggle-button-enabled toggle-button-hotkey-enabled");
    splitter.resize("250px", true);
}

function getTestRuns() {
    showLoadingExperience();
    elsFramework.GetTestServiceClient().GetTestRuns(testRunFilter, testRunsObjectView, errorCallback);
}

function getTestRunNames() {
    elsFramework.GetTestServiceClient().GetTestRunsNames(treeViewCreatorCallback, errorCallback);
}

function getTestRunNamesNoAllTestFetch() {
    elsFramework.GetTestServiceClient().GetTestRunsNames(treeViewCreatorCallbackWithoutTestFetch, errorCallback);
}

function treeViewCreatorCallbackWithoutTestFetch(testRunNamesArray) {
    treeViewCreator(testRunNamesArray, false);
    hideProgressBar();
}

function treeViewCreatorCallback(testRunNamesArray) {
    treeViewCreator(testRunNamesArray, true);
}

function errorCallback(error) {
    if (elsFramework.GetTestServiceClient().IsIntermittentError(error)) {
        displayIntermittentError(error.message);
    }
    elsFramework.LogError("Get test runs/names error: " + error.message);
    alert(error.message);
    hideOpenStopButtons();
}

function hideOpenStopButtons() {
    hideProgressBar();
    var commands = [];
    commands.push({ id: toolBarStopID, disabled: true }, { id: toolBarOpenID, disabled: true });
    topMenuBar.updateCommandStates(commands);
}

function enableStopButton(enable) {
    var commands = [];
    commands.push({ id: toolBarStopID, disabled: !enable });
    topMenuBar.updateCommandStates(commands);
}

$(document).ready(function () {

    require(["Presentation/Scripts/TFS/TFS.UI.Controls", "Presentation/Scripts/TFS/TFS.UI.Controls.Common", "Presentation/Scripts/TFS/TFS.UI.Controls.Grids", "Presentation/Scripts/TFS/TFS.UI.Controls.Menus", "Presentation/Scripts/TFS/TFS.Core"], function (Controls, CommonControls, Grids, Menus, Core) {
        TFSControls = Controls;
        TFSGrids = Grids;
        TFSMenus = Menus;
        TFSCommonControls = CommonControls;
        TFSCore = Core;
        elsFramework.Init({ OnFrameworkReady: onFrameworkReady, TestRunsObjectView: testRunsObjectView });
    });

});

$(document).keydown(function (e) {
    var f1KeyCode = 112;

    if (e.keyCode === f1KeyCode) {
        // Returning false will prevent propagation of the keydown event when F1 is pressed.
        return false;
    }
});

function getAllTestStatesForFilters() {
    var testStatus = new TestStatus(0, 0, elsFramework.GetResource());
    var testStatusNames = testStatus.getAllStatusString();
    statesFilter = [];
    statesFilter.push({ id: currentFilterStateAllId, text: fetchStringFromResource("FilterStateDefault") });
    maxLengthForStateColumn = 0;

    for (var i = 0; i < testStatusNames.length; i++) {
        testStatus = new TestStatus(i, 0, elsFramework.GetResource());
        textForUI = testStatus.ToUIString();
        maxLengthForStateColumn = Math.max(maxLengthForStateColumn, textForUI.length);
        statesFilter.push({ id: testStatusNames[i], text: textForUI });
    }

    return statesFilter;
}

function getAllDatesForFilters() {
    var dateFilters = [];

    dateFilters.push({ id: filterDateTodayId, text: fetchStringFromResource("FilterDateToday") });
    dateFilters.push({ id: currentFilterDateAnyId, text: fetchStringFromResource("FilterDateDefault") });
    dateFilters.push({ id: 1, text: fetchStringFromResource("FilterDateLast24Hours") });
    dateFilters.push({ id: 7, text: fetchStringFromResource("FilterDateLast7Days") });
    dateFilters.push({ id: 14, text: fetchStringFromResource("FilterDateLast14Days") });
    dateFilters.push({ id: 28, text: fetchStringFromResource("FilterDateLast28Days") });

    return dateFilters;
}

function getAllNamesForFilters() {
    var testRunNamesFilterOptions = [];
    testRunNamesFilterOptions.push({ id: currentFilterRunByAllId, text: fetchStringFromResource("FilterRunByDefault") });
    testRunNamesFilterOptions.push({ id: filterRunByMeId, text: fetchStringFromResource("FilterRunByMe") });
    return testRunNamesFilterOptions;
};

function openCurrentSelectedTestRun() {
    elsFramework.GetCodeMarkers().fire(elsFramework.GetCodeMarkers().CodeMarkerValues.PerfELS_OpeningLTRWindowWithRunStateStart);
    elsFramework.GetCodeMarkers().fire(elsFramework.GetCodeMarkers().CodeMarkerValues.PerfELS_OpeningLTRWindowWithAllDataStart);
    var currentSelectedTestRunID = getCurrentSelectedTestRunID();
    if (currentSelectedTestRunID) {
        elsFramework.OpenTestRun(currentSelectedTestRunID);
    }
}

function stopCurrentSelectedTestRun() {
    var currentSelectedTestRunID = getCurrentSelectedTestRunID();

    if (currentSelectedTestRunID) {
        enableStopButton(false);
        showLoadingExperience();
        stoppingTestRun = true;
        elsFramework.GetTestServiceClient().StopTestRunById(currentSelectedTestRunID, function (testRun) {
            UnstableTestRunView(testRun);
            testRunsObjectViewHelper(updatedTestRunData);
            hideProgressBar();
            stoppingTestRun = false;
            updateMenuBar();
        });
    }
}

function updateMenuBar() {
    var currentSelectedRow = $(currentRowSelector);
    if (currentSelectedRow && currentSelectedRow.length > 0) {
        var commands = [{ id: toolBarOpenID, state: 0 }];

        if (gridObject.getRowData(gridObject.getSelectedRowIndex())[stateColumnNumber].IsFinished()
                || gridObject.getRowData(gridObject.getSelectedRowIndex())[stateColumnNumber].IsStopping()
                || stoppingTestRun) {
            commands.push({ id: toolBarStopID, disabled: true });
            topMenuBar.updateCommandStates(commands);
        } else {
            commands.push({ id: toolBarStopID, state: 0 });
            topMenuBar.updateCommandStates(commands);
        }
    }
}

// SIG // Begin signature block
// SIG // MIIaswYJKoZIhvcNAQcCoIIapDCCGqACAQExCzAJBgUr
// SIG // DgMCGgUAMGcGCisGAQQBgjcCAQSgWTBXMDIGCisGAQQB
// SIG // gjcCAR4wJAIBAQQQEODJBs441BGiowAQS9NQkAIBAAIB
// SIG // AAIBAAIBAAIBADAhMAkGBSsOAwIaBQAEFDWeQI64Fpni
// SIG // +cAObMVv+zWYZuZtoIIVgjCCBMMwggOroAMCAQICEzMA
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
// SIG // L54/LlUWa8kTo/0xggSdMIIEmQIBATCBkDB5MQswCQYD
// SIG // VQQGEwJVUzETMBEGA1UECBMKV2FzaGluZ3RvbjEQMA4G
// SIG // A1UEBxMHUmVkbW9uZDEeMBwGA1UEChMVTWljcm9zb2Z0
// SIG // IENvcnBvcmF0aW9uMSMwIQYDVQQDExpNaWNyb3NvZnQg
// SIG // Q29kZSBTaWduaW5nIFBDQQITMwAAALARrwqL0Duf3QAB
// SIG // AAAAsDAJBgUrDgMCGgUAoIG2MBkGCSqGSIb3DQEJAzEM
// SIG // BgorBgEEAYI3AgEEMBwGCisGAQQBgjcCAQsxDjAMBgor
// SIG // BgEEAYI3AgEVMCMGCSqGSIb3DQEJBDEWBBR60L0QX5fA
// SIG // 9ctUWb048nP7x27a3DBWBgorBgEEAYI3AgEMMUgwRqAs
// SIG // gCoARQBMAFMALgBUAGUAcwB0AFIAdQBuAFIAZQBzAHUA
// SIG // bAB0AHMALgBqAHOhFoAUaHR0cDovL21pY3Jvc29mdC5j
// SIG // b20wDQYJKoZIhvcNAQEBBQAEggEAgSZB8Z7+I/3xGWer
// SIG // L6tUYTKJuMe3R25fxqveFhinnE8b6TmvS8QOih11CiUQ
// SIG // LwmXU32u6X5h8AR798f3ESYHQaIV7DrJ2+jUqdCs8X7O
// SIG // SdGNtGZf4LLSQKyBFEkt+W15NZrhmqLGPQM0A95D5HDB
// SIG // nhlbw1Ilq8wRG0lra3ZAMgnFkoIdpH4HLlGXUyX34GNC
// SIG // IF89yN6lluaqdJxqIIg9WkqcRZ554G7dE1UWbVfxxm2I
// SIG // dr0dd1a+ExbeNlqvoVCXXiL4oXKlsa0pzxnvGPBG5aIP
// SIG // MPi8ICsmXU1Eo4P3vUygXhFumFPPFAIMqw0TOgPwhpuK
// SIG // 55ZoWj11mMUt0YzSWKGCAigwggIkBgkqhkiG9w0BCQYx
// SIG // ggIVMIICEQIBATCBjjB3MQswCQYDVQQGEwJVUzETMBEG
// SIG // A1UECBMKV2FzaGluZ3RvbjEQMA4GA1UEBxMHUmVkbW9u
// SIG // ZDEeMBwGA1UEChMVTWljcm9zb2Z0IENvcnBvcmF0aW9u
// SIG // MSEwHwYDVQQDExhNaWNyb3NvZnQgVGltZS1TdGFtcCBQ
// SIG // Q0ECEzMAAAA0JDFAyaDBeY0AAAAAADQwCQYFKw4DAhoF
// SIG // AKBdMBgGCSqGSIb3DQEJAzELBgkqhkiG9w0BBwEwHAYJ
// SIG // KoZIhvcNAQkFMQ8XDTEzMTAwNTA5MDUxM1owIwYJKoZI
// SIG // hvcNAQkEMRYEFDF+rpBLI2UrY8d/VuArIz9J2L1QMA0G
// SIG // CSqGSIb3DQEBBQUABIIBAEuHGfsThrIB2U0JfRQGQm8G
// SIG // 5obur1lS0ExmzyPIen0DxsUCUIAMCJlniHtamMfWhRa4
// SIG // LLJtvN3an4fkrelGQ+GoQUyxzT7VtLaJyZBbdIKkyLjY
// SIG // O2CsVUEpfCbpRwlCw0VixfluzXMj9yjMN3XDO7azr91z
// SIG // HhfSVrJ1A5ngYxOnKuI+6Dlm2+Ea4u/sg8MPgiW0ABWr
// SIG // edb2wE+Td7+3gr64sgpgvLJ/tMR7ag/y77WnonY6QBHA
// SIG // jxOcYJVQ1RZWOoRWczOZ0PQxV57E2NO2zfCPhVWMXeYc
// SIG // qKh9f9XSGYVcca8s8Lcsn1C82maF6Cj0yG9e5jfSH4JO
// SIG // UQEUsgecrpw=
// SIG // End signature block
