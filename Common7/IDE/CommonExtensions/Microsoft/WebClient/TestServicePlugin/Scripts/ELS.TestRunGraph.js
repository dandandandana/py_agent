// Copyright (c) Microsoft Corporation.  All rights reserved.

function TestRunGraph(kpi, viewDiv, legendDiv, testRunMonitor, framework) {

    var refreshTimer = null;
    var instanceIdTimer = null;
    var plot = null;
    var plotData = [];
    var computedValues = [];
    var waitingForData = false;
    var allDataReceived = false;
    var sampleRate = 0;
    var dateTimeEncoding = framework.GetWebConfiguration().DateTimeEncoding;
    var visible = true;
    var pendingCounters = 0;
    var counterColors = null;
    var testRunDuration = 0;
    var currentDuration = 0;
    var rebuildGraph = false;
    var redrawGraph = false;
    var batchSize = 500;
    var stringsResource = framework.GetResource().GetString;
    //TODO: Initialize this at run time.
    var colors = {
        'User Load': '#AD73C9', 'Errors/Sec': '#D80010', 'Tests/Sec': '#579E57', 'Pages/Sec': '#025893', 'Requests/Sec': '#F2700F',
        'Avg. Test Time': '#579E57', 'Avg. Page Time': '#025893', 'Avg. Response Time': '#F2700F'
    };

    var allCounterInstancesFound = false;
    var waitingForCounterInstances = false;
    var remainingCounterInstancesAttempts = 30;

    $(window).resize(resizeGraph);

    function resizeGraph() {
        if (plot != null && visible && viewDiv.width() > 0) {
            buildandShowChart();
        }
    }

    function stopTimer() {
        if (refreshTimer != null) {
            window.clearInterval(refreshTimer);
            refreshTimer = null;
        }
        if (instanceIdTimer != null) {
            window.clearInterval(instanceIdTimer);
            instanceIdTimer = null;
        }
    }

    function computeValueFromSamples(sample1, sample2) {
        //NOTE: Original Source - $/DevDiv/D11Rel/Q11W/vset/QTools/LoadTest/WebLoadTest/Engine/Results/LoadTestResult/DataSeries.cs
        if (sample1.ComputedValue == 0) {
            if (isCounterTypeAverageTimer32(sample1.CounterType) && sample1.BaseValue == sample2.BaseValue) {
                return "NaN";
            }
        }
        return sample1.ComputedValue;
    }

    function isCounterTypeAverageTimer32(counterType) {
        return (counterType == 805438464); /*PerformanceCounterType.AverageTimer32*/
    }

    function counterSampleReceivedHelper(data) {
        var nextFetch = false;
        if (data) {
            $.each(kpi.CounterInstances, function (index, counterInstance) {
                var counterSamples;
                if (counterInstance.InstanceId != -1) {
                    var allMatchingCounterSamples = $.grep(data, function (counterSample, sampleIndex) {
                        return counterSample.InstanceId === counterInstance.InstanceId;
                    });
                    var computedData = computedValues[index];
                    counterSamples = $.grep(allMatchingCounterSamples, function (counterSample, sampleIndex) {
                        return counterSample.IntervalNumber > computedData.lastInterval;
                    });
                    if (counterSamples.length == batchSize) {
                        nextFetch = true;
                    }
                    counterSampleReceived(index, counterSamples);
                    counterInstanceProcessed();
                }
            });
        }
        return nextFetch;
    }

    function counterSampleReceived(counterIndex, counterSamples) {
        if (plot != null && counterSamples.length > 0) {
            var element = plotData[counterIndex];
            var computedData = computedValues[counterIndex];
            var newValues = [];
            var newIntervals = [];
            var oldMultiplier = computedData.multiplier;

            computedData.maxValue = 0;
            computedData.minValue = -1;
            computedData.multiplier = 1;
            computedData.lastValue = 0;
            computedData.range = 100;

            $.each(counterSamples, function (index, counterSample) {
                var sampleTime = (new DateTime(counterSample.IntervalEndTime, dateTimeEncoding)).GetJSDate();

                if (counterSample.IntervalNumber != 0) {
                    var value = computeValueFromSamples(counterSample, computedData.prevSample);
                    if (value != "NaN") {
                        computedData.originalSampleValue.push(value);
                        newValues.push(value);
                        computedData.intervalNumbers.push(counterSample.IntervalNumber);
                        newIntervals.push(counterSample.IntervalNumber);
                    }

                    if (currentDuration != testRunDuration) {
                        var timeDiff = (sampleTime.getTime() - computedData.firstSampleTime.getTime()) / 1000;
                        if (timeDiff > (currentDuration - 60)) {
                            if ((currentDuration * 2) < testRunDuration) {
                                currentDuration *= 2;
                            } else {
                                currentDuration = testRunDuration;
                            }
                            rebuildGraph = true;
                        }
                    }
                } else {
                    elsFramework.GetCodeMarkers().fire(elsFramework.GetCodeMarkers().CodeMarkerValues.PerfELS_GetFirstGraphCounterEnd);
                    elsFramework.GetCodeMarkers().fire(elsFramework.GetCodeMarkers().CodeMarkerValues.PerfELS_ShowGraphOnFirstSwitchEnd);
                    computedData.firstSampleTime = (new DateTime(counterSample.IntervalEndTime, dateTimeEncoding)).GetJSDate();
                }
                computedData.lastInterval = counterSample.IntervalNumber;
                computedData.prevSample = counterSample;
            });

            var totalValidSamples = 0;
            var sampleSum = 0;

            $.each(computedData.originalSampleValue, function (index, sampleValue) {
                if (computedData.minValue == -1 || computedData.minValue > sampleValue) {
                    computedData.minValue = sampleValue;
                }

                if (computedData.maxValue < sampleValue) {
                    computedData.maxValue = sampleValue;
                }

                computedData.lastValue = sampleValue;

                sampleSum += sampleValue;
                totalValidSamples++;
            });

            if (totalValidSamples > 0) {
                computedData.average = sampleSum / totalValidSamples;
            }

            var maxValue = computedData.maxValue;

            while (maxValue != 0 && maxValue <= 10) {
                computedData.multiplier *= 10;
                maxValue *= 10;
                computedData.range /= 10;
            }

            while (maxValue != 0 && maxValue > 100) {
                computedData.multiplier /= 10;
                maxValue /= 10;
                computedData.range *= 10;
            }
            if (oldMultiplier !== computedData.multiplier) {
                element.data = [];
                $.each(computedData.originalSampleValue, function (index, sampleValue) {
                    element.data.push([computedData.intervalNumbers[index] * sampleRate * 1000, sampleValue * computedData.multiplier]);
                });
                if (plot && plot.series)
                    plot.series[counterIndex].setData(element.data, true);
            } else {
                $.each(newValues, function (index, sampleValue) {
                    if (plot && plot.series) {
                        plot.series[counterIndex].addPoint([newIntervals[index] * sampleRate * 1000, sampleValue * computedData.multiplier], false);
                        elsFramework.GetCodeMarkers().fire(elsFramework.GetCodeMarkers().CodeMarkerValues.PerfELS_ShowNextSampleOnSwitchEnd);
                    }
                });
                redrawGraph = true;
                newValues = [];
                newIntervals = [];
            }
        }
    }

    function updateLegends() {
        var tableId = "counterTable";
        var tableDiv = createCounterTable(tableId);
        $.each(computedValues, function (index, rowData) {
            var isChecked = plotData[index].visible ? 'checked' : '';
            var rowId = "check" + index;
            var checkbox = "<td class='checkBoxCell'><input id='" + rowId + "' type='checkbox' " + isChecked + "/></td>";
            var tableContents = "<tr>";
            tableContents += "<td class='firstColumn'><table><tr>" + checkbox + "<td class='counterBoxCell'><div class='counterBox'></div></td><td class='counterText'>" + rowData.counterName + "</td></tr></table></td><td>" + rowData.counterUnits + "</td>";
            if (rowData.minValue != -1) {
                tableContents += "<td>" + rowData.range + "</td>";
                tableContents += "<td>" + roundValueForTable(rowData.minValue) + "</td>";
                tableContents += "<td>" + roundValueForTable(rowData.maxValue) + "</td>";
                tableContents += "<td>" + roundValueForTable(rowData.average) + "</td>";
                tableContents += "<td>" + roundValueForTable(rowData.lastValue) + "</td>";
            } else {
                tableContents += "<td>-</td><td>-</td><td>-</td><td>-</td><td>-</td>";
            }
            tableContents += "</tr>";
            tableDiv.append(tableContents);
            if (counterColors != null) {
                var lastRow = tableDiv.find('.counterBox:last');
                lastRow.css('background-color', counterColors[index]);
            }
            rowId = '#' + rowId;
            $(rowId).click(legendCheckBoxClicked);
        });
        elsFramework.GetCodeMarkers().fire(elsFramework.GetCodeMarkers().CodeMarkerValues.PerfELS_ShowNewScaffoldingEnd);
    }

    function legendCheckBoxClicked() {
        var rowId = $(this).attr('id');
        var id = parseInt(rowId.substring(5));
        var series = plot.series[id];

        var isChecked = $(this).is(':checked');

        series.setVisible(isChecked, true);
        plotData[id].visible = isChecked;
    }

    function createCounterTable(tableId) {
        var tableHtml = "<table id='" + tableId + "'><tr>";
        tableHtml += "<th class='firstColumn'>" + stringsResource("GraphColumnCounter") + "</th>";
        tableHtml += getTableColumnHeading(stringsResource("GraphColumnUnits"));
        tableHtml += getTableColumnHeading(stringsResource("GraphColumnRange"));
        tableHtml += getTableColumnHeading(stringsResource("GraphColumnMin"));
        tableHtml += getTableColumnHeading(stringsResource("GraphColumnMax"));
        tableHtml += getTableColumnHeading(stringsResource("GraphColumnAverage"));
        tableHtml += getTableColumnHeading(stringsResource("GraphColumnLast"), true);
        tableHtml += "</tr></table>";
        legendDiv.html(tableHtml);
        tableId = "#" + tableId;
        return $(tableId);
    }

    function getTableColumnHeading(heading, isLast) {
        if (isLast) {
            return "<th class='lastColumn'>" + heading + " </th>";
        }
        else {
            return "<th>" + heading + " </th>";
        }
    }

    //rounds to 2 decimal places
    function roundValueForTable(originalValue) {
        var newValue = Math.round(originalValue * 100) / 100;
        return newValue;
    }

    function refreshPlot() {

        if (waitingForData) {
            return;
        }

        waitingForData = true;
        var testServiceClient = framework.GetTestServiceClient();

        var testRun = testRunMonitor.GetVSCompatibleTestRun();

        var counterInstanceIds = [];
        var fromMarker = -1;
        var toMarker = -1;

        $.each(kpi.CounterInstances, function (index, counterInstance) {
            if (counterInstance.InstanceId !== -1) {
                counterInstanceIds.push(counterInstance.InstanceId);
                if (fromMarker == -1 || computedValues[index].lastInterval < fromMarker)
                    fromMarker = computedValues[index].lastInterval;
            }
        });
        pendingCounters = counterInstanceIds.length;
        fromMarker += 1;
        //Fetch data in batches of 500
        testServiceClient.GetCounterSamples(testRun, counterInstanceIds, fromMarker, fromMarker + batchSize, function (data) {
            if (data !== null && data.length > 0) {
                var fetchNext = counterSampleReceivedHelper(data);
                if (fetchNext == true) {
                    refreshPlot();
                }
            } else {
                pendingCounters = 0;
                waitingForData = false;
            }
        },
        function (error) {
            framework.LogError("Get samples error: " + error);
            pendingCounters = 0;
            counterInstanceProcessed();
        });
    }

    function counterInstanceProcessed() {
        pendingCounters--;

        if (pendingCounters <= 0) {

            if (allDataReceived) {
                stopTimer();
            }

            var testState = testRunMonitor.GetTestState();
            if (testState.IsFinished()) {
                allDataReceived = true;
            }

            waitingForData = false;

            if (visible) {
                if (rebuildGraph) {
                    resizeGraph();
                    rebuildGraph = false;
                }
                if (redrawGraph) {
                    plot.redraw();
                    redrawGraph = false;
                }
                updateLegends();
            }
        }
    }

    function refreshCounterInstances() {

        if (!allCounterInstancesFound && !waitingForCounterInstances && remainingCounterInstancesAttempts > 0) {

            waitingForCounterInstances = true;
            remainingCounterInstancesAttempts--;

            framework.GetTestServiceClient().GetKeyPerformanceIndicators(testRunMonitor.GetVSCompatibleTestRun(), function (kpis) {
                waitingForCounterInstances = false;
                allCounterInstancesFound = true;

                var newCountersReceived = false;
                if (kpis) {
                    $.each(kpis, function (index, element) {
                        if (kpi.GroupName != element.GroupName) { return; }
                        $.each(kpi.CounterInstances, function (index2, reqdCounterInstance) {
                            if (reqdCounterInstance.InstanceId != -1) {
                                return;
                            }

                            $.each(element.CounterInstances, function (index3, availableCounterInstance) {
                                if (counterInstancesMatch(reqdCounterInstance, availableCounterInstance)) {
                                    newCountersReceived = true;
                                    reqdCounterInstance.InstanceId = availableCounterInstance.InstanceId;
                                    reqdCounterInstance.MachineName = availableCounterInstance.MachineName;
                                }
                                else {
                                    allCounterInstancesFound = false;
                                }
                            });
                        });
                    });
                }

                if (newCountersReceived) {
                    refreshPlot();
                }

                if (allCounterInstancesFound) {
                    if (instanceIdTimer != null) {
                        window.clearInterval(instanceIdTimer);
                        instanceIdTimer = null;
                    }
                }
            },
            function (error) {
                framework.LogError("Get KPIs error: " + error);
                waitingForCounterInstances = false;
            }
            );
        }
    }

    function counterInstancesMatch(reqdCounterInstance, availableCounterInstance) {
        return reqdCounterInstance.CounterName == availableCounterInstance.CounterName
            && reqdCounterInstance.InstanceName == availableCounterInstance.InstanceName;
    }

    function getTickSize(duration) {
        var requiredTickSize = 5;

        while ((duration / (requiredTickSize)) > 12) {
            requiredTickSize += 5;
        }

        return requiredTickSize;
    }

    function getTimeSpanString(val) {
        var duration = new Date(val);
        var hours = (duration.getUTCHours() + (duration.getUTCDate() - 1) * 24);
        if (hours < 10) {
            hours = "0" + hours;
        }
        var minutes = duration.getUTCMinutes();
        if (minutes < 10) {
            minutes = "0" + minutes;
        }
        var seconds = duration.getUTCSeconds();
        if (seconds < 10) {
            seconds = "0" + seconds;
        }

        var formattedString = "";
        if (hours != "00") {
            formattedString += hours + ":";
        }

        formattedString += minutes + ":" + seconds;

        return formattedString;
    }

    function ticksFormatterX() {
        return getTimeSpanString(this.value);
    }

    //Returns colors selected by plot for different counters
    function getPlotColors() {
        var colorArray = new Array();
        var series = plot.series;
        for (var i = 0; i < series.length; ++i) {
            colorArray.push(series[i].color);
        }
        return colorArray;
    }

    function getGraphOptions() {
        if (plotData.length == 0) {
            $.each(kpi.CounterInstances, function (index, element) {
                plotData.push({ name: element.CounterName, data: [], visible: true, color: colors[element.CounterName] });
                computedValues.push({
                    counterName: element.CounterName,
                    counterUnits: element.CounterUnits,
                    minValue: -1,
                    maxValue: 0,
                    multiplier: 1,
                    range: 100,
                    average: 0,
                    lastValue: 0,
                    lastInterval: -1,
                    originalSampleValue: [],
                    intervalNumbers: [],
                    prevSample: null,
                    firstSampleTime: null
                });
            });
        }

        return {
            chart: { type: 'line', renderTo: viewDiv.attr('id'), backgroundColor: null, marginRight: 25, animation: false },
            series: plotData,
            plotOptions: {
                series: { shadow: false, marker: { enabled: false, radius: 2, symbol: 'circle' }, stickyTracking: false, animation: false, connectNulls: true },
                line: { point: { events: { mouseOut: function () { this.series.chart.tooltip.hide(); } } } }
            },
            yAxis: {
                tickInterval: 20, min: 0, max: 100, gridLineWidth: 1, title: { text: null }, labels: { useHTML: true },
                gridLineColor: Plugin.Theme.getValue("plugin-textbox-border-color"),
                lineWidth: 0
            },
            xAxis: {
                type: 'datetime',
                tickInterval: getTickSize(currentDuration) * 1000,
                labels: { formatter: ticksFormatterX },
                min: 0,
                max: currentDuration * 1000,
                gridLineWidth: 1,
                lineWidth: 0,
                gridLineColor: Plugin.Theme.getValue("plugin-textbox-border-color")
            },
            legend: {
                enabled: false
            },
            tooltip: {
                animation: false,
                borderWidth: 0,
                borderRadius: 0,
                backgroundColor: "none",
                shadow: false,
                shared: false,
                hideDelay: 0,
                formatter: function () {
                    return "<div class='highcharts-tooltip-div'>" + this.series.name
                            + "<br\>" + stringsResource("GraphTime", getTimeSpanString(this.x))
                            + "<br\>" + stringsResource("GraphValue", (this.y / computedValues[this.series.index].multiplier).toFixed(4)) + "</div>";
                },
                useHTML: true
            },
            credits: { enabled: false },
            title: { text: null }
        };
    }

    function setUnits() {
        var seconds = [];
        for (var i = 1; i <= currentDuration; i++)
            seconds.push(i);
        Highcharts.Axis.prototype.defaultOptions.units = [[
            'millisecond',
            [1, 2, 5, 10, 20, 25, 30, 40, 50, 100, 200, 500]
        ], [
            'second',
            seconds
        ], [
            'minute',
            [1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
             11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
             21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
             31, 32, 33, 34, 35, 36, 37, 38, 39, 40,
             41, 42, 43, 44, 45, 46, 47, 48, 49, 50,
             51, 52, 53, 54, 55, 56, 57, 58, 59]
        ], [
            'hour',
            [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
        ]];
    }

    function buildandShowChart() {
        viewDiv.empty();

        setUnits();
        plot = new Highcharts.Chart(getGraphOptions());

        counterColors = getPlotColors();
        updateLegends();

        plot.redraw();
        elsFramework.GetCodeMarkers().fire(elsFramework.GetCodeMarkers().CodeMarkerValues.PerfELS_OpeningLTRWindowWithAllDataEnd);
    }

    this.Show = function (doNotMonitor) {
        visible = true;
        var minDuration = 24 * 15;
        if (currentDuration == 0) {
            var currentTest = testRunMonitor.GetTestRun();
            testRunDuration = currentTest.RunSpecificDetails.Duration;
            sampleRate = currentTest.RunSpecificDetails.SamplingInterval;
            if (testRunDuration <= minDuration) {
                currentDuration = testRunDuration;
            }
            else {
                currentDuration = minDuration;
            }
        }

        if (currentDuration > 0) {
            buildandShowChart();

            if (!allDataReceived && doNotMonitor != true && refreshTimer == null) {
                refreshCounterInstances();
                instanceIdTimer = window.setInterval(refreshCounterInstances, 2 * 1000);
                refreshPlot();
                refreshTimer = window.setInterval(refreshPlot, sampleRate * 1000);
            }
        }
    };

    this.Hide = function () {
        visible = false;
        stopTimer();
    };
    this.StopMonitoring = function () {
        stopTimer();
    };
}

function TestRunMessages(messageDiv, testRunMonitor, framework) {
    var TestStatusMessageCtxObj = function () {
        this.MessageType = {
            0: "MessageTypeInfo",
            1: "MessageTypeError",
            2: "MessageTypeWarning",
            3: "MessageTypeCritical"
        };
        this.MessageSource = {
            0: "MessageSourceSetupScript",
            1: "MessageSourceCleanupScript",
            2: "MessageSourceValidation",
            3: "MessageSourceOther"
        };
        this.GridObject = null;
        this.AutoRefreshFunction = null;
    };
    var TestErrorsCtxObj = function () {
        this.GridObject = null;
        this.AutoRefreshFunction = null;
    };
    var testStatusMessageCtx;
    var testErrorsCtx;
    var selectedTreeView;
    var reopened = false;
    var stringsResource;
    var splitter;
    var TFSControls;
    var TFSGrids;
    var TFSCommonControls;
    var TFSCore;
    var globalRefreshIntervalId = null;
    var sampleRate = 0;
    var instance = this;
    var treeView;
    var keyList;
    var runStartedTime;

    this.globalGridCtx = null; /*USE THIS FOR GETTING CURRENTLY ACTIVE CTX*/

    this.Show = function () {
        if (!reopened) {
            if (!testRunMonitor.IsTestRunAvailable()) {
                window.setTimeout(instance.Show, 2000);
                return;
            }
            reopened = true;
            require(["Presentation/Scripts/TFS/TFS.UI.Controls", "Presentation/Scripts/TFS/TFS.UI.Controls.Common", "Presentation/Scripts/TFS/TFS.UI.Controls.Grids", "Presentation/Scripts/TFS/TFS.Core", "Presentation/Scripts/TFS/TFS.Core.Utils"], function (Controls, CommonControls, Grids, Core, Utils) {
                TFSControls = Controls;
                TFSGrids = Grids;
                TFSCommonControls = CommonControls;
                TFSCore = Core;
                TFSUtils = Utils;
                initializeView();
                var currentTest = testRunMonitor.GetTestRun();
                sampleRate = currentTest.RunSpecificDetails.SamplingInterval;
            });
        } else {
            //Refresh the current view on switch and set auto-refresh on.
            if (!isNullOrUndefined(instance.globalGridCtx)) {
                instance.globalGridCtx.AutoRefreshFunction();
            }
            refreshCurrentView();
        }
    };

    this.Hide = function () {
        if (globalRefreshIntervalId != null) {
            window.clearTimeout(globalRefreshIntervalId);
            globalRefreshIntervalId = null;
        }
    };

    var isNullOrUndefined = function (obj) {
        return obj === null || obj === undefined;
    };

    var setSelectedItem = function (gridObj, selectedRowData) {
        var len = gridObj._dataSource.length;
        var rowLen = 4;
        for (var i = 0; i < len; i++) {
            var data = gridObj._dataSource[i];
            var flag = true;
            for (var j = 0; j < rowLen; j++) {
                if (selectedRowData[j] != data[j]) {
                    flag = false;
                    break;
                }
            }
            if (flag == true) {
                gridObj.setSelectedRowIndex(i);
                break;
            }
        }
    };

    var getSelectedGridRowData = function (gridObj) {
        var selectedRowIndex = gridObj.getSelectedRowIndex();
        var selectedRowData = null;
        if (selectedRowIndex >= 0)
            selectedRowData = gridObj._dataSource[selectedRowIndex];
        return selectedRowData;
    };

    var populateGrid = function (receivedData) {
        var selectedRowData = getSelectedGridRowData(instance.globalGridCtx.GridObject);
        instance.globalGridCtx.GridObject._options.source = receivedData;
        var sortOrder = instance.globalGridCtx.GridObject._options.sortOrder = instance.globalGridCtx.GridObject.getSortOrder();
        instance.globalGridCtx.GridObject._resetScroll = false;
        instance.globalGridCtx.GridObject.initializeDataSource();
        if (isNullOrUndefined(selectedRowData))
            selectedRowData = false;
        instance.globalGridCtx.GridObject.onSort(sortOrder, instance.globalGridCtx.GridObject._getSortColumns(sortOrder), selectedRowData);
        instance.globalGridCtx.GridObject.getSelectedRowIntoView();
    };

    var refreshCurrentView = function () {
        refreshTreeView();
        var testState = testRunMonitor.GetTestState();
        if (testState.IsFinished()) {
            stopAutoRefresh();
        } else {
            if (!isNullOrUndefined(instance.globalGridCtx)) {
                stopAutoRefresh();
                globalRefreshIntervalId = window.setTimeout(instance.globalGridCtx.AutoRefreshFunction, sampleRate * 1000);
            } else {
                createMessageGrid();
            }
        }
    };

    var initializeView = function () {
        stringsResource = framework.GetResource().GetString;
        buildPageHtml();
        createTreeView();
    };

    var overrideOnSort = function (gridObject) {
        gridObject.onSort = function (sortOrder, sortColumns, selectedRowData) {
            if (isNullOrUndefined(selectedRowData)) {
                selectedRowData = getSelectedGridRowData(gridObject);
            }
            gridObject._trySorting(sortOrder, sortColumns);
            gridObject._sortOrder = sortOrder;
            gridObject.layout();
            //In case we are loading for the first time
            if (selectedRowData == false)
                selectedRowData = getSelectedGridRowData(gridObject);
            setSelectedItem(gridObject, selectedRowData);
        };
    };

    var createMessageGrid = function () {
        //Create the appropriate message grid based on
        //which tree item is selected.
        stopAutoRefresh();
        if (!isNullOrUndefined(selectedTreeView)) {
            switch (selectedTreeView.key) {
                case stringsResource("StatusMessages"):
                    createStatusMessageGrid();
                    populateStatusMessageGrid();
                    break;
                default:
                    createTestErrorsGrid();
                    populateTestErrorsGrid();
                    break;
            }
        }
    };

    var getTestErrorGridData = function (receivedTestErrors) {
        var gridData = [];
        $.each(receivedTestErrors, function (index, error) {
            var gridDataItem = [];
            //Error type
            gridDataItem.push(error.Type);
            //Error sub type
            gridDataItem.push(error.SubType);
            //Error test
            gridDataItem.push(error.TestCaseName);
            //Error request
            gridDataItem.push(error.Request);
            //Error Scenario
            gridDataItem.push(error.ScenarioName);
            //Error occurrences
            gridDataItem.push(error.Occurrences);
            //Error last time
            var relativeTime = getRelativeTime(error.LastErrorTime);
            gridDataItem.push(relativeTime);
            //Error text
            gridDataItem.push(error.MessageText);
            //Error stack
            gridDataItem.push(error.StackTrace);

            gridData.push(gridDataItem);
        });
        return gridData;
    };

    var populateTestErrorsGrid = function () {
        var testRun = testRunMonitor.GetVSCompatibleTestRun();
        var treeNode = selectedTreeView;
        framework.GetTestServiceClient().GetTestErrors(testRun, selectedTreeView.queryStringParams,
            function (receivedTestErrors) {
                //This is async call, to prevent wrong grid population in case of quick switch between views 
                // we need to check treeNode is still selected.
                if (!isNullOrUndefined(receivedTestErrors) && treeNode.selected) {
                    var gridData = getTestErrorGridData(receivedTestErrors);
                    populateGrid(gridData);
                }
                refreshCurrentView();
            },
            function (error) {
                framework.LogError(error);
                refreshCurrentView();
            });
    };

    var createTestErrorsGrid = function () {
        $("#grid-host").html("");
        if (isNullOrUndefined(testErrorsCtx)) {
            //Initialize current test status messages context object
            testErrorsCtx = new TestErrorsCtxObj();
            var gridOptions = testErrorsGridOptions();
            var gridObject = TFSControls.BaseControl.createIn(TFSGrids.Grid, $("#grid-host"), gridOptions);
            gridObject._copySelectedItems = function () {
                gridObject._beginCopySelection(null, null);
            };
            gridObject._onContainerResize = function (e) {
                var columnWidth = gridColumnWidth();
                gridObject._options.columns[0].width = columnWidth;
                gridObject._options.columns[1].width = columnWidth * 2;
                gridObject._options.columns[2].width = columnWidth * 2;
                gridObject._options.columns[3].width = columnWidth * 4;
                gridObject._options.columns[4].width = columnWidth;
                gridObject._options.columns[5].width = columnWidth * .75;
                gridObject._options.columns[6].width = columnWidth * 2;
                gridObject._options.columns[7].width = columnWidth * 5;
                gridObject._options.columns[8].width = columnWidth * .75;
                this.layout();
            };
            overrideOnSort(gridObject);
            testErrorsCtx.GridObject = gridObject;
            testErrorsCtx.AutoRefreshFunction = populateTestErrorsGrid;
        } else {
            //Grid already created. Reuse existing grid.
            $("#grid-host").append($("<div>").attr("id", "new-grid"));
            testErrorsCtx.GridObject._enhance($("#new-grid"));
            testErrorsCtx.GridObject._options.sortOrder = testErrorsCtx.GridObject.getSortOrder();
            testErrorsCtx.GridObject.initialize();
        }
        //Clear and set global context for grid population.
        instance.globalGridCtx = null;
        instance.globalGridCtx = testErrorsCtx;
    };

    var gridColumnWidth = function () {
        var leftWidth = splitter.isExpanded() ? splitter._fixedSidePixels : 0;
        var columnWidth = (window.innerWidth - leftWidth) / 19;
        columnWidth = columnWidth < 50 ? 50 : columnWidth;
        return columnWidth;
    };

    var testErrorsGridOptions = function () {
        var options = {
            columns: testErrorColumns(),
            allowMultiSelect: false,
            keepSelection: true,
            gutter: {
                contextMenu: false
            },
            sortOrder: [
                {
                    index: 6,
                    order: "desc"
                }
            ]
        };
        return options;
    };

    var testErrorColumns = function () {
        var date = new Date();
        var columnWidth = gridColumnWidth();
        var timeMaxLength = date.toLocaleString().length;
        var columns = [
            { text: stringsResource("GridColumnType"), index: 0, width: columnWidth, canSortBy: false },
            { text: stringsResource("GridColumnSubtype"), index: 1, width: columnWidth * 2, canSortBy: false },
            { text: stringsResource("GridColumnTest"), index: 2, width: columnWidth * 2, canSortBy: false },
            { text: stringsResource("GridColumnRequest"), index: 3, width: columnWidth * 4, canSortBy: false },
            { text: stringsResource("GridColumnScenario"), index: 4, width: columnWidth, canSortBy: false },
            { text: stringsResource("GridColumnOccurrences"), index: 5, width: columnWidth * .75, canSortBy: false },
            { text: stringsResource("GridColumnLastTime"), index: 6, width: columnWidth * 2 },
            { text: stringsResource("GridColumnLastText"), index: 7, width: columnWidth * 5, canSortBy: false },
            {
                text: stringsResource("GridColumnLastStack"), index: 8, width: columnWidth * .75, canSortBy: false,
                getCellContents: function (rowInfo, dataIndex, expandedState, level, column) {
                    var stackTrace = this.getColumnValue(dataIndex, column.index);
                    if (stackTrace.length == 0) {
                        stackTrace = stringsResource("NoStackTrace");
                    }
                    stackTrace = "<div UNSELECTABLE='off' style='word-wrap:break-word;'>" + stackTrace.replace("\n", "<br/>") + "</div>";
                    var stackLink = $("<a id='stackLink' href=#>" + stringsResource("StackLinkText") + "</a>");
                    stackLink.click(function (e) {
                        ShowBasicDialog($("#messageDetails"), stringsResource("LastStackDialogHeader"), [stackTrace]);
                    });
                    return $("<div class='grid-cell'/>").width(column.width || 100).append(stackLink);
                }
            }
        ];
        return columns;
    };

    var getRelativeTime = function (dateTimeString) {
        var timeSpan;
        var dateTime = new DateTime(dateTimeString, "ISO");
        var time = dateTime.GetJSDate().getTime();
        timeSpan = new TimeSpan(0);
        if (isNullOrUndefined(runStartedTime)) {
            var testRun = testRunMonitor.GetVSCompatibleTestRun();
            framework.GetTestServiceClient().GetTestRun(testRun,
                function (receivedTestRun) {
                    if (!isNullOrUndefined(receivedTestRun)) {
                        if (receivedTestRun.ExecutionStarted !== receivedTestRun.Created) {
                            var dateTime = new DateTime(receivedTestRun.ExecutionStarted, "ISO");
                            runStartedTime = dateTime.GetJSDate().getTime();
                            //Refresh the current view on switch and set auto-refresh on.
                            if (!isNullOrUndefined(instance.globalGridCtx)) {
                                instance.globalGridCtx.AutoRefreshFunction();
                            }
                        }
                    }
                },
                function (error) {
                    framework.LogError(error);
                });
        }
        if (!isNullOrUndefined(runStartedTime)) {
            var diff = time - runStartedTime;
            diff = diff < 0 ? 0 : diff;
            var seconds = Math.floor(diff / 1000);
            timeSpan = new TimeSpan(seconds);
        }
        return timeSpan.ToString();
    };

    var getStatusMessageGridData = function (receivedTestRun) {
        var testRunStatusMessages = receivedTestRun.TestMessages;
        var gridData = [];
        $.each(testRunStatusMessages, function (index, message) {
            var gridDataItem = [];
            //Message date and time difference from run start time
            var relativeTime = getRelativeTime(message.LogTime);
            gridDataItem.push(relativeTime);
            //Message level
            var messageType = message.MessageType.toString();
            gridDataItem.push(stringsResource(instance.globalGridCtx.MessageType[messageType]));
            //Message type
            var messageSource = message.MessageSource.toString();
            gridDataItem.push(stringsResource(instance.globalGridCtx.MessageSource[messageSource]));
            //Message source
            if (isNullOrUndefined(message.AgentId) || message.AgentId.length == 0) {
                gridDataItem.push("-");
            } else {
                gridDataItem.push(stringsResource("MessageAgentTag") + message.AgentId);
            }
            //Message body
            gridDataItem.push(message.Message);

            //Blank for view details link
            gridDataItem.push("");

            gridData.push(gridDataItem);
        });
        return gridData;
    };

    var populateStatusMessageGrid = function () {
        var testRun = testRunMonitor.GetVSCompatibleTestRun();
        var treeNode = selectedTreeView;
        framework.GetTestServiceClient().GetTestRun(testRun,
            function (receivedTestRun) {
                //This is async call, to prevent wrong grid population in case of quick switch between views 
                // we need to check treeNode is still selected.
                if (!isNullOrUndefined(receivedTestRun) && treeNode.selected) {
                    var gridData = getStatusMessageGridData(receivedTestRun);
                    populateGrid(gridData);
                }
                refreshCurrentView();
            },
            function (error) {
                framework.LogError(error);
                refreshCurrentView();
            });
    };

    var createStatusMessageGrid = function () {
        $("#grid-host").html("");
        if (isNullOrUndefined(testStatusMessageCtx)) {
            //Initialize current test status messages context object
            testStatusMessageCtx = new TestStatusMessageCtxObj();
            var gridOptions = statusMessageGridOptions();
            var gridObject = TFSControls.BaseControl.createIn(TFSGrids.Grid, $("#grid-host"), gridOptions);
            gridObject._onContainerResize = function (e) {
                var columnWidth = gridColumnWidth();
                gridObject._options.columns[0].width = columnWidth * 2;
                gridObject._options.columns[1].width = columnWidth;
                gridObject._options.columns[2].width = columnWidth * 2;
                gridObject._options.columns[3].width = columnWidth;
                gridObject._options.columns[4].width = columnWidth * 10;
                gridObject._options.columns[5].width = columnWidth * 2;
                this.layout();
            };
            gridObject._copySelectedItems = function () {
                gridObject._beginCopySelection(null, null);
            };
            overrideOnSort(gridObject);
            testStatusMessageCtx.GridObject = gridObject;
            testStatusMessageCtx.AutoRefreshFunction = populateStatusMessageGrid;
        } else {
            //Grid already created. Reuse existing grid.
            $("#grid-host").append($("<div>").attr("id", "new-grid"));
            testStatusMessageCtx.GridObject._enhance($("#new-grid"));
            testStatusMessageCtx.GridObject._options.sortOrder = testStatusMessageCtx.GridObject.getSortOrder();
            testStatusMessageCtx.GridObject.initialize();
        }
        //Clear and set global context for grid population.
        instance.globalGridCtx = null;
        instance.globalGridCtx = testStatusMessageCtx;
    };

    var statusMessageGridOptions = function () {
        var options = {
            columns: statusMessageColumns(),
            allowMultiSelect: false,
            keepSelection: true,
            gutter: {
                contextMenu: false
            },
            sortOrder: [
                {
                    index: 0,
                    order: "desc"
                }
            ]
        };
        return options;
    };

    var statusMessageColumns = function () {
        var date = new Date();
        var timeMaxLength = date.toLocaleString().length;
        var columnWidth = gridColumnWidth();
        var columns = [
            { text: stringsResource("GridColumnTime"), index: 0, width: columnWidth * 2 },
            { text: stringsResource("GridColumnLevel"), index: 1, width: columnWidth },
            { text: stringsResource("GridColumnType"), index: 2, width: columnWidth * 2 },
            { text: stringsResource("GridColumnSource"), index: 3, width: columnWidth },
            { text: stringsResource("GridColumnMessage"), index: 4, width: columnWidth * 10, canSortBy: false, fixed: true },
            {
                text: "", index: 5, width: columnWidth * 2, canSortBy: false, fixed: true, maxLength: stringsResource("ViewDetails").length,
                getCellContents: function (rowInfo, dataIndex, expandedState, level, column) {
                    var message = this.getColumnValue(dataIndex, column.index - 1);
                    var messageDiv = "<div UNSELECTABLE='off'>" + message.replace("\n", "<br/>") + "</div>";
                    var viewDetailsLink = $("<a id='messageLink' href=#>" + stringsResource("ViewDetails") + "</a>");
                    viewDetailsLink.click(function (e) {
                        ShowBasicDialog($("#messageDetails"), stringsResource("GridColumnMessage"), [messageDiv]);
                    });
                    return $("<div class='grid-cell'/>").width(column.width).append(viewDetailsLink);
                }
            }
        ];
        return columns;
    };

    var createTreeView = function () {
        TFSControls.TreeNode.prototype.queryStringParams = "";
        TFSControls.TreeNode.prototype.key = "";
        TFSControls.TreeNode.prototype.count = 0;
        keyList = stringsResource("StatusMessages") + ',' + stringsResource("ErrorsExceptions");

        var $treeElem = $("#MessagesTreeView");
        var testRun = testRunMonitor.GetVSCompatibleTestRun();

        framework.GetTestServiceClient().GetTestMessageCount(testRun, keyList,
            function (receivedTestErrorsCount) {
                if (!isNullOrUndefined(receivedTestErrorsCount)) {
                    var messageTreeOptions = {
                        width: "100%",
                        height: "100%",
                        nodes: convertToTreeNodes(receivedTestErrorsCount),
                    };
                    $treeElem.html("");
                    treeView = TFSControls.BaseControl.createIn(TFSCommonControls.TreeView, $treeElem, messageTreeOptions);
                    treeView._onToggle = function (e) {
                        var li = $(e.target).parents("li.node:first");
                        treeView._toggle(this._getNode(li), li);
                        treeView._draw();
                        return false;
                    };
                    treeView.onItemClick = function (selectedTreeItem) {
                        treeView.setSelectedNode(selectedTreeItem);
                        if (selectedTreeView != treeView.getSelectedNode()) {
                            selectedTreeView = treeView.getSelectedNode();
                            splitter.setCollapsedLabel(selectedTreeView.key);
                            createMessageGrid();
                        }
                    };
                    if (selectedTreeView === undefined && messageTreeOptions.nodes !== undefined) {
                        treeView.setSelectedNode(messageTreeOptions.nodes[0]);
                        selectedTreeView = treeView.getSelectedNode();
                        splitter.setCollapsedLabel(selectedTreeView.key);
                        createMessageGrid();
                    }
                }
                hideLoading();
            },
            function (error) {
                framework.LogError(error);
                hideLoading();
            });
    };

    var refreshTreeView = function () {
        var testRun = testRunMonitor.GetVSCompatibleTestRun();
        framework.GetTestServiceClient().GetTestMessageCount(testRun, keyList,
            function (receivedTestErrorsCount) {
                if (!isNullOrUndefined(receivedTestErrorsCount)) {
                    var nodes = convertToTreeNodes(receivedTestErrorsCount);
                    if (!isNullOrUndefined(nodes)) {
                        $.map(nodes, function (node) {
                            updateTreeView(treeView.rootNode, node);
                        });
                        treeView._draw();
                    }
                }
            });
    };

    var updateTreeView = function (root, newNode) {
        if (isNullOrUndefined(root) || isNullOrUndefined(newNode)) return;
        var foundNode = TFSUtils.findTreeNode.call(root, newNode.text, "/", TFSCore.StringUtils.localeIgnoreCaseComparer, "key");
        if (isNullOrUndefined(foundNode)) {
            root.add(newNode);
            foundNode = newNode;
        }
        foundNode.text = newNode.text + " (" + newNode.count + ")";
        $.map(newNode.children, function (child) {
            updateTreeView(foundNode, child);
        });
    };

    var convertToTreeNodes = function (items) {
        return $.map(items, function (item) {
            var node = new TFSControls.TreeNode(item.Key);
            node.count = item.Count;
            node.key = item.Key;

            if (!isNullOrUndefined(item.QueryStringParams))
                node.queryStringParams = item.QueryStringParams;

            if (item.Children && item.Children.length > 0) {
                node.addRange(convertToTreeNodes(item.Children));
            }
            return node;
        });
    };

    var stopAutoRefresh = function () {
        instance.Hide();
    };

    var buildPageHtml = function () {
        splitter = TFSControls.BaseControl.createIn(TFSCommonControls.Splitter, messageDiv,
                   { enableToggleButton: true, vertical: false, fixedSide: "left", cssClass: "splitter", collapsedLabel: stringsResource("MessageTabLabel") });
        var $leftPanelHtml = $("<div>").addClass("left-hub-content").append($("<div>").attr("id", "MessagesTreeView"));
        splitter.leftPane.append($leftPanelHtml);
        var $rightPanelHtml = "<div class='details-progress hub-progress pageProgressIndicator' style='display: none;'></div>\
                               <div class='right-hub-content'><div class='hub-pivot-content'>\
                               </div><div id='grid-host'></div></div>";
        splitter.rightPane.html($rightPanelHtml);
        splitter._element.addClass("hub-splitter divided-section toggle-button-enabled toggle-button-hotkey-enabled");
        splitter.resize("250px", true);
        showLoading();
    };

    var showLoading = function () {
        $(".pageProgressIndicator").show();
    };

    var hideLoading = function () {
        $(".pageProgressIndicator").hide();
    };
}

// SIG // Begin signature block
// SIG // MIIarwYJKoZIhvcNAQcCoIIaoDCCGpwCAQExCzAJBgUr
// SIG // DgMCGgUAMGcGCisGAQQBgjcCAQSgWTBXMDIGCisGAQQB
// SIG // gjcCAR4wJAIBAQQQEODJBs441BGiowAQS9NQkAIBAAIB
// SIG // AAIBAAIBAAIBADAhMAkGBSsOAwIaBQAEFHXN8m2ghYn3
// SIG // urQLf1vXm+yoHPoooIIVgjCCBMMwggOroAMCAQICEzMA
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
// SIG // L54/LlUWa8kTo/0xggSZMIIElQIBATCBkDB5MQswCQYD
// SIG // VQQGEwJVUzETMBEGA1UECBMKV2FzaGluZ3RvbjEQMA4G
// SIG // A1UEBxMHUmVkbW9uZDEeMBwGA1UEChMVTWljcm9zb2Z0
// SIG // IENvcnBvcmF0aW9uMSMwIQYDVQQDExpNaWNyb3NvZnQg
// SIG // Q29kZSBTaWduaW5nIFBDQQITMwAAALARrwqL0Duf3QAB
// SIG // AAAAsDAJBgUrDgMCGgUAoIGyMBkGCSqGSIb3DQEJAzEM
// SIG // BgorBgEEAYI3AgEEMBwGCisGAQQBgjcCAQsxDjAMBgor
// SIG // BgEEAYI3AgEVMCMGCSqGSIb3DQEJBDEWBBRV7qK6/wvI
// SIG // T2srKW3a3jaEgrHSXjBSBgorBgEEAYI3AgEMMUQwQqAo
// SIG // gCYARQBMAFMALgBUAGUAcwB0AFIAdQBuAEcAcgBhAHAA
// SIG // aAAuAGoAc6EWgBRodHRwOi8vbWljcm9zb2Z0LmNvbTAN
// SIG // BgkqhkiG9w0BAQEFAASCAQB0KRzKjVakehBarush34nv
// SIG // VwobmS39NyeNbMKcWgqNL7Bqn/3JJfRFlBCbvcmR8XoU
// SIG // W3UgR2trwz+c0tQmECvM47BqO2mBj3UeWCUzi6YDeggm
// SIG // 6qucjxw+pAC143taLcACk1AKZYtPZFJCqfieJvhV1LqJ
// SIG // jHaxlSa4IbPbrAVrNrmSm9HlgRDOUeLhKnPvEtqfPkAR
// SIG // 1cMJSOl3JMjifDACE7XXP+RgZ02dzGAaTjsnUkXcu1Fv
// SIG // /EtN0qInI+pkmTKdwUmy4JdzHoO8O6D/+8LwUiEWqffG
// SIG // utNpqA4W9CGGUK0TXvAGG2URdxwBFFXPv6PSijhsWu8k
// SIG // hHy6bIUbq0laoYICKDCCAiQGCSqGSIb3DQEJBjGCAhUw
// SIG // ggIRAgEBMIGOMHcxCzAJBgNVBAYTAlVTMRMwEQYDVQQI
// SIG // EwpXYXNoaW5ndG9uMRAwDgYDVQQHEwdSZWRtb25kMR4w
// SIG // HAYDVQQKExVNaWNyb3NvZnQgQ29ycG9yYXRpb24xITAf
// SIG // BgNVBAMTGE1pY3Jvc29mdCBUaW1lLVN0YW1wIFBDQQIT
// SIG // MwAAADPlJ4ajDkoqgAAAAAAAMzAJBgUrDgMCGgUAoF0w
// SIG // GAYJKoZIhvcNAQkDMQsGCSqGSIb3DQEHATAcBgkqhkiG
// SIG // 9w0BCQUxDxcNMTMxMDA1MDkwNTEzWjAjBgkqhkiG9w0B
// SIG // CQQxFgQUccYblLGCq4AzPdg7H/OKgHDieywwDQYJKoZI
// SIG // hvcNAQEFBQAEggEAGoDfDSn+WWMxz6cCAYmwdxeR0A/z
// SIG // A+oY/Pn/5WqTvKXbyrCis47C8MDBzDw8nMzsdu/Zt9mL
// SIG // LreQqBYCXY6BXleVA5/P3/snV1m+lUwN90vAeOMhjlvg
// SIG // PgJjyKSlHpk/Uki3LDqOj+mcrRCpv3zY7pSOuwocK3/1
// SIG // tGOmIe5AKAiXWySMQJgWGH9YWrdcAy/ELKhJRt3JlWji
// SIG // bD4RLANg6fXsuPvManaCKdZfTWZem1ymwRbqQSj3Xz5e
// SIG // tuc5C8OOXhybbIoMiVjExh8U4qQjPFghuSWzETELRZJz
// SIG // ZdZDpaKt1zLE/h6+WfMjct2QR9Un0Tunh30nFn/Gpwbd
// SIG // jNx8Ow==
// SIG // End signature block
