// Copyright (c) Microsoft Corporation.  All rights reserved.
var elsFramework = new ELSFramework();
var testStatusView = new TestStatusView(elsFramework);
window.onerror = function (msg, url, linenumber) {
    //Don't throw alert - we should land here as result of code flaw only, doesnot make sense to keep throwing popups on UI for such issues.
    elsFramework.LogError("ScriptedSandbox.exe, Msg: " + msg + " Url: " + url + " Line: " + linenumber);
    return true;
}
function TestStatusView(framework) {
    var testRunMonitor = new TestRunMonitor(framework);
    var reportDownloader = new ReportDownloader({
        Callbacks: {
            OnBeginDownload: onBeginDownload,
            OnDownloadFailure: onDownloadFailure,
            OnDownloadComplete: onDownloadComplete,
            OnDownloadStatusUpdate: onDownloadStatusUpdate
        }
    }, framework);
    var userCancelled = false;
    var stopInitiated = false;
    var testProgressBar = null;
    var currentSelectedKpiGroup = null;
    var currentGraph = null;
    var testRunMessages = null;
    var kpiList = null;
    var loadTestRunning = false;
    var instance = this;
    var tabsConfigured = false;
    var graphsTabEnabled = false;
    var resource = framework.GetResource();
    var webConfiguration = framework.GetWebConfiguration();
    this.TestName = "";

    function showStopButton() {
        if (userCancelled != true) {
            $("#stopButton").show();
            $("#stopButton").prop('disabled', false);
        }
    }

    function onBeginDownload() {
        elsFramework.GetCodeMarkers().fire(elsFramework.GetCodeMarkers().CodeMarkerValues.PerfELS_ViewDetailedResultsAfterDownloadAvailableStart);
        $("#downloadStatus").html(resource.GetString("DownloadStarting"));
        $("#testResultSection").hide();
    }

    function onDownloadFailure(errorMessage) {
        framework.LogError("Download report error: " + errorMessage);
        $("#downloadStatus").html("");
        $("#testResultSection").show();
        var downloadError = [];
        downloadError.push("<div>" + errorMessage + "</div>");
        ShowBasicDialog($("#infoSection"), resource.GetString("ErrorDetailsTag"), downloadError);
    }

    function onDownloadComplete(finishTimeString) {
        $("#downloadStatus").html("");
        $("#testEndDateTimeLabel").html(resource.GetString("LastDownloadedLabel"));
        $("#testEndDateTime").html(finishTimeString);
        $("#runDurationLabel").hide();
        $("#runDuration").hide();
        $("#testResultSection").show();
        elsFramework.GetCodeMarkers().fire(elsFramework.GetCodeMarkers().CodeMarkerValues.PerfELS_ViewDetailedResultsAfterDownloadAvailableEnd);
        elsFramework.GetCodeMarkers().fire(elsFramework.GetCodeMarkers().CodeMarkerValues.PerfELS_ViewDetailedResultsAfterRunCompletedEnd);
    }

    function onDownloadStatusUpdate(statusMessage) {
        $("#downloadStatus").html(statusMessage);
    }

    function showProgressBar(testRun) {
        testProgressBar = null;
        testProgressBar = new ProgressTimer($("#progressBar"), $("#progressCurrentTime"), $("#progressTotalTime"));
        var dateTimeEncoding = framework.GetWebConfiguration().DateTimeEncoding;
        var startTime = (new DateTime(testRun.ExecutionStarted, dateTimeEncoding)).GetJSDate();
        testProgressBar.StartProgress(startTime, testRun.RunSpecificDetails.Duration);
        $("#progressBarSection").show();
        elsFramework.GetCodeMarkers().fire(elsFramework.GetCodeMarkers().CodeMarkerValues.PerfELS_ShowNewScaffoldingStart);
    }

    function showWarmUpProgressBar(testRun) {
        var dateTimeEncoding = framework.GetWebConfiguration().DateTimeEncoding;
        var startTime = (new DateTime(testRun.WarmUpStarted, dateTimeEncoding)).GetJSDate();
        testProgressBar.StartProgress(startTime, testRun.RunSpecificDetails.WarmUpDuration);
        $("#progressBarSection").show();
    }

    function onTestStatusUpdate(testRun, testState) {
        $("#intermittentErrorDetails").dialog('close');
        if (testState.AbortMessage !== undefined && testState.AbortMessage !== null) {
            $("#testRunMessageSection").html(
            testState.AbortMessage.Cause + " "
            + testState.AbortMessage.Action
            );
            $("#viewDetails").html(
            "<a id=\"viewdetails\">"
            + resource.GetString("ViewDetailsLink") + "</a>"
            );

            var newHTML = [];
            newHTML.push('<div UNSELECTABLE="off">' + testState.AbortMessage.Cause + " "
            + testState.AbortMessage.Action + '</div><br>');
            $.each(testState.AbortMessage.Details, function (index, value) {
                newHTML.push('<br><div UNSELECTABLE="off">' + value + '</div>');
            });
            $("#viewdetails").click(function () {
                var header = resource.GetString("TestRunHeader") + " " + testState.ToUIString();
                ShowBasicDialog($("#messageDetails"), header, newHTML);
            });
        }

        if ($("#pageTitle").hasClass("status-progress")) {
            $("#pageTitle").removeClass("status-progress");
        }

        if (userCancelled == true && stopInitiated != true) {
            stopInitiated = true;
            stopRun();
            // Don't continue if we are calling stopRun, as it will call this function again.
            return;
        }
        else {
            $("#pageTitle").html(elsFramework.GetResource().GetString("PageTitle", instance.TestName, testState.ToUIString()));
            framework.ReportCaptionChange(testState.ToUIString(), testRun.RunNumber);
        }

        if (testState.IsInProgress()) {
            $("#stopButton").html(resource.GetString("StopButtonCaption"));
            $("#stopButton").unbind('click').click(stopRun);
            $("#testStatusImage").attr({
                'src': Plugin.Theme.getValue('TestInProgress'),
                'data-plugin-theme-src': 'TestInProgress'
            });
            showStopButton();
        }
        else if (testState.IsStopping()) {
            $("#progressBarSection").hide();
            $("#testStatusImage").attr({
                'src': Plugin.Theme.getValue('TestAborted'),
                'data-plugin-theme-src': 'TestAborted'
            });
            $("#stopButton").prop('disabled', true);
        }
        else if (testState.IsFinished()) {
            $("#stopButton").hide();
            if (testState.IsAborted()) {
                instance.SetTestAbortedView(null);
            } else if (testState.IsFailed()) {
                instance.SetTestFailedView(testRun.ErrorMessage);
            } else {
                $("#testStatusImage").attr({
                    'src': Plugin.Theme.getValue('TestCompleted'),
                    'data-plugin-theme-src': 'TestCompleted'
                });
            }

            onTestCompleted(testRun, testState);
        }

        if (testState.IsQueued()) {
            $("#stopButton").html(resource.GetString("StopButtonCaption"));
            $("#stopButton").unbind('click').click(stopRun);
            $("#testSubStatus").html("");
            showStopButton();
        }

        if (tabsConfigured == false)
            configureTabs(testState);

        onSubStatusUpdate(testRun, testState);

        if (!testState.IsInProgressAndConfiguringAgentsDone()) {
            elsFramework.GetCodeMarkers().fire(elsFramework.GetCodeMarkers().CodeMarkerValues.PerfELS_OpeningLTRWindowWithAllDataEnd);
        }
    }

    function onSubStatusUpdate(testRun, testState) {
        if ((userCancelled === true && (testState.IsFinished() === false && testState.IsStopping() === false))) {
            return;
        }

        if (testState.IsLoadTestStarted()) {
            showProgressBar(testRun);
            loadTestRunning = true;
            $("#testSubStatus").html(testState.GetSubStatus());
        } else {
            switch (testState.SubState) {
                case TestRunSubState.ValidatingTestRun:
                    $("#testSubStatus").html(resource.GetString("ValidatingTestRun"));
                    break;
                case TestRunSubState.AcquiringResources:
                    $("#testSubStatus").html(resource.GetString("AcquiringResources"));
                    break;
                case TestRunSubState.ConfiguringAgents:
                    $("#testSubStatus").html(resource.GetString("ConfiguringAgents"));
                    break;
                case TestRunSubState.ExecutingSetupScript:
                    $("#testSubStatus").html(resource.GetString("RunningSetupScript"));
                    break;
                case TestRunSubState.WarmingUp:
                    $("#testSubStatus").html(resource.GetString("WarmingUp"));
                    showWarmUpProgressBar(testRun);
                    break;
                case TestRunSubState.ExecutingCleanupScript:
                    $("#progressBarSection").hide();
                    $("#testSubStatus").html(resource.GetString("RunningCleanupScript"));
                    break;
                case TestRunSubState.CollectingResults:
                    $("#stopButton").prop('disabled', true);
                    $("#progressBarSection").hide();
                    $("#testSubStatus").html(resource.GetString("CollectingResults"));
                    break;
                default:
                    $("#testSubStatus").html(testState.GetSubStatus());
            }
        }
    }

    function configureTabs(testState) {
        $("#detailsTab").html(elsFramework.GetResource().GetString("GraphTabLabel"));
        $("#messagesTab").html(elsFramework.GetResource().GetString("MessageTabLabel"));
        $("#hub").addClass("hub-view explorer work-items-view triage-view");
        $("#hubContent").addClass("hub-content");
        
        if (testState.State >= LoadTestRunState.InProgress &&
            testState.SubState >= TestRunSubState.RunningTest) {
            $("#tabs").tabs({ show: showMessagesTab });
            graphsTabEnabled = true;
        } else {
            $("#tabs").tabs({ selected: 1, disabled: [0], show: showMessagesTab });
        }
        tabsConfigured = true;
    }

    function onKpiAvailable(kpis) {
        if (graphsTabEnabled == false && tabsConfigured == true) {
            $("#tabs").tabs("enable", 0);
            $("#tabs").tabs("select", 0);
            if (testRunMessages != null)
                testRunMessages.Hide();
            graphsTabEnabled = true;
        }
        kpiList = kpis;
        showGraph();
    }

    function onKpiGroupClick() {
        elsFramework.GetCodeMarkers().fire(elsFramework.GetCodeMarkers().CodeMarkerValues.PerfELS_ShowGraphOnFirstSwitchStart);
        elsFramework.GetCodeMarkers().fire(elsFramework.GetCodeMarkers().CodeMarkerValues.PerfELS_ShowNextSampleOnSwitchStart);
        if (currentSelectedKpiGroup == this) {
            return;
        }

        if (currentSelectedKpiGroup != null) {
            $(currentSelectedKpiGroup).removeClass("kpiButtonSelected");
            $(currentSelectedKpiGroup).addClass("kpiButtonHover");
        }
        $(this).removeClass("kpiButtonHover");
        $(this).addClass("kpiButtonSelected");
        currentSelectedKpiGroup = this;

        if (currentGraph != null) {
            currentGraph.Hide();
        }

        var kpiGroup = $(this).data("kpiGroupElement");
        currentGraph = $(this).data("kpiGraph");

        if (typeof currentGraph == 'undefined') {
            currentGraph = new TestRunGraph(kpiGroup, $("#graphArea"), $("#legendSection"), testRunMonitor, framework);
            $(this).data("kpiGraph", currentGraph);
        }

        currentGraph.Show(false);
    }

    function showGraph() {

        if (kpiList == null) {
            return;
        }
        var firstKpi = null;
        $("#kpiListSection").html("");
        $.each(kpiList, function (index, element) {
            var buttonId = "kpi_" + element.GroupName;
            $("#kpiListSection").append("<div id=\"" + buttonId + "\" class=\"kpiButton kpiButtonHover\" tabindex='" + 0 + "'><div class=\"kpiButtonText\">" + element.GroupName + "</div></div>");
            $("#" + buttonId).click(onKpiGroupClick);
            $("#" + buttonId).data("kpiGroupElement", element);

            if (firstKpi == null) {
                firstKpi = buttonId;
            }
        });

        if (firstKpi != null) {
            $("#" + firstKpi).click();
        }
    }

    function onTestCompleted(testRun, testState) {
        testRunMonitor.StopMonitoring();
        framework.CheckResultStatus(testRun.Id);

        testProgressBar.StopProgress();
        $("#progressBarSection").hide();

        if (userCancelled == true && testRunMonitor.IsTestStarted() == false) {
            return;
        }

        try {
            var dateTimeEncoding = framework.GetWebConfiguration().DateTimeEncoding;
            var finishedDate = (new DateTime(testRun.Finished, dateTimeEncoding)).GetJSDate();

            $("#testEndDateTime").html(finishedDate.toLocaleDateString() + ", " + finishedDate.toLocaleTimeString());

            var runDuration = testRun.RunSpecificDetails.Duration;

            if (testState.IsAborted() || testState.IsFailed()) {
                if (testRun.ExecutionStarted == testRun.Created) {
                    // This means the test has been aborted before execution started on any Agent
                    $("#runDuration").html(new TimeSpan(0).ToString() + "/" + new TimeSpan(runDuration).ToString());
                }
                else {
                    // Execution has started already
                    var startDate = (new DateTime(testRun.ExecutionStarted, dateTimeEncoding)).GetJSDate();
                    var actualDuration = (finishedDate.getTime() - startDate.getTime()) / 1000;
                    (actualDuration < runDuration) ? $("#runDuration").html(new TimeSpan(actualDuration).ToString() + "/" + new TimeSpan(runDuration).ToString()) : $("#runDuration").html(new TimeSpan(runDuration).ToString()) + "/" + $("#runDuration").html(new TimeSpan(runDuration).ToString());
                }
            }
            if (testState.IsCompleted()) {
                $("#runDuration").html(new TimeSpan(runDuration).ToString());
            }
            $("#testCompletedSection").show();
            reportDownloader.DisableDownloadLinkIfRequired(testRunMonitor.GetVSCompatibleTestRun());

        } catch (ex) {
            //Run stats are not available. No need to show download report section.
        }
    }

    function onTestRunError(error) {
        if (testRunMonitor.IsTestRunAvailable()) {
            framework.LogError("Test run error: " + error.message);
            testProgressBar.StopProgress();
            $("#progressBarSection").hide();
            $("#stopButton").hide();
            instance.SetState(testRunMonitor.GetTestState().ToUIString(), error);
            if (framework.GetTestServiceClient().IsIntermittentError(error)) {
                ShowErrorMessage(error.message);
            }
        }
    }

    function downloadResult() {
        $("#infoSection").html("");
        if (!testRunMonitor.IsTestRunAvailable()) {
            return;
        }

        reportDownloader.DownloadResult(testRunMonitor.GetVSCompatibleTestRun());
    }

    function cancelRun() {
        elsFramework.GetCodeMarkers().fire(elsFramework.GetCodeMarkers().CodeMarkerValues.PerfELS_StopRunStart);
        userCancelled = true;
        updateUIToStoppingState(null);
        framework.CancelRun();
    }

    function stopRun() {
        elsFramework.GetCodeMarkers().fire(elsFramework.GetCodeMarkers().CodeMarkerValues.PerfELS_StopRunStart);
        if (!testRunMonitor.IsTestRunAvailable()) {
            return;
        }
        stopInitiated = true;
        // Update initially with the hardcoded values.
        updateUIToStoppingState(null);
        // Update the UI after we get test run after control comes back from stopping client.
        framework.GetTestServiceClient().StopRun(testRunMonitor.GetVSCompatibleTestRun(), updateUIToStoppingState);
    }

    function updateUIToStoppingState(testRun) {
        $("#stopButton").prop('disabled', true);
        if (testRun) {
            testRunMonitor.UpdateTestRunInforamtion(testRun);
        }
        else {
            $("#pageTitle").html(elsFramework.GetResource().GetString("PageTitle", instance.TestName, resource.GetString("TestStatusAborting")));
            framework.ReportCaptionChange(resource.GetString("TestStatusAborting"), -1);
            $("#testSubStatus").html("");
            $("#testStatusImage").attr({
                'src': Plugin.Theme.getValue('TestAborted'),
                'data-plugin-theme-src': 'TestAborted'
            });
            elsFramework.GetCodeMarkers().fire(elsFramework.GetCodeMarkers().CodeMarkerValues.PerfELS_StopRunEnd);
        }
    }

    function showMessagesTab(e, ui) {
        if (ui.panel.id == "messagesSection") {
            if (currentGraph != null)
                currentGraph.Hide();
            if (testRunMessages == null)
                testRunMessages = new TestRunMessages($(".hub-content"), testRunMonitor, framework);
            testRunMessages.Show();
        } else {
            if (testRunMessages != null)
                testRunMessages.Hide();
            if (currentGraph != null)
                currentGraph.Show(false);
        }
    }

    function ShowErrorMessage(message) {
        ShowLTRError($("#intermittentErrorDetails"), framework.GetResource().GetString("ErrorDetailsTag"),
            "<div>" + framework.GetResource().GetString("LTRIntermittentErrorTitle") + "</div><br><div>" + message + "</div>");
    }

    this.SetTestAbortedView = function (errorMessage) {
        $("#testEndDateTimeLabel").html(resource.GetString("AbortedLabel"));
        if (errorMessage != null) {
            $("#infoSection").html(errorMessage);
        }
        $("#testStatusImage").attr({
            'src': Plugin.Theme.getValue('TestAborted'),
            'data-plugin-theme-src': 'TestAborted'
        });
    };

    this.SetTestFailedView = function (errorMessage) {
        $("#testEndDateTimeLabel").html(resource.GetString("FailedLabel"));
        if (errorMessage != null) {
            $("#infoSection").html(errorMessage);
        }
        $("#testStatusImage").attr({
            'src': Plugin.Theme.getValue('TestFailed'),
            'data-plugin-theme-src': 'TestFailed'
        });
    };

    this.SetState = function (state, errorMsg) {
        if (state == "Error") {
            instance.SetTestFailedView(errorMsg);
        } else if (state == "Aborted") {
            instance.SetTestAbortedView(errorMsg);
        } else {
            return; //Ignore other
        }

        $("#pageTitle").html(elsFramework.GetResource().GetString("PageTitle", instance.TestName, state));
    };

    this.SetSubState = function (subState) {
        $("#testSubStatus").html(subState);
    };

    this.TestRunError = function (status, message) {
        loadTestRunning = false;
        $("#testSubStatus").html("");
        instance.SetState(status, message);
        $("#stopButton").hide();

        testProgressBar.StopProgress();
        $("#progressBarSection").hide();
        ShowErrorMessage(message);
    };

    this.Initialize = function (fromLtm) {
        reportDownloader.Initialize($('#downloadReportLink'));
        $("#testEndDateTimeLabel").html(resource.GetString("CompletedLabel"));
        $("#runDurationLabel").html(resource.GetString("RunDurationLabel"));
        if (!fromLtm) {
            $("#stopButton").html(resource.GetString("StopButtonCaption"));
            $("#pageTitle").html(elsFramework.GetResource().GetString("PageTitle", instance.TestName, resource.GetString("TestStatusInitializing")));
        }
        else {
            $("#pageTitle").html("");
            $("#pageTitle").addClass("status-progress");
            $("#stopButton").hide();
        }

        testProgressBar = new ProgressTimer($("#progressBar"), $("#progressCurrentTime"), $("#progressTotalTime"));

        $("#stopButton").unbind('click').click(cancelRun);
        $("#downloadReportLink").unbind('click').click(downloadResult);

        testRunMonitor.RegisterTestRunUpdates({
            OnStatusUpdate: onTestStatusUpdate,
            OnSubStatusUpdate: onSubStatusUpdate,
            OnKpiAvailable: onKpiAvailable,
            OnTestRunError: onTestRunError
        });
        testRunMonitor.StartMonitoring($("#testRunId").val(), 5000);
    };

    this.GetReportDownloadView = function () {
        return reportDownloader;
    }

    this.Shutdown = function () {
        testRunMonitor.StopMonitoring();
    };
}

function onFrameworkReady() {
}

function uiInit(initParam) {
    var f1KeyCode = 112;

    document.getElementById("testRunId").value = initParam.TestRunId;
    $(document).keydown(function (e) {

        // Returning false will prevent propagation of the keydown event when F1 is pressed.
        if (e.keyCode === f1KeyCode) {
            return false;
        }
    });
    testStatusView.TestName = initParam.TestName;
    testStatusView.Initialize(initParam.FromLtm);
}

$(window).load(function () {
    elsFramework.Init({ OnFrameworkReady: onFrameworkReady, OnUIInitialization: uiInit, TestStatusView: testStatusView, DownloadView: testStatusView.GetReportDownloadView() });
});

$(window).unload(function () {
    testStatusView.Shutdown();
    elsFramework.Shutdown();
});

// SIG // Begin signature block
// SIG // MIIaswYJKoZIhvcNAQcCoIIapDCCGqACAQExCzAJBgUr
// SIG // DgMCGgUAMGcGCisGAQQBgjcCAQSgWTBXMDIGCisGAQQB
// SIG // gjcCAR4wJAIBAQQQEODJBs441BGiowAQS9NQkAIBAAIB
// SIG // AAIBAAIBAAIBADAhMAkGBSsOAwIaBQAEFAvC3EdhUy4U
// SIG // hbkV+ibXCckbjd8doIIVgjCCBMMwggOroAMCAQICEzMA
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
// SIG // L54/LlUWa8kTo/0xggSdMIIEmQIBATCBkDB5MQswCQYD
// SIG // VQQGEwJVUzETMBEGA1UECBMKV2FzaGluZ3RvbjEQMA4G
// SIG // A1UEBxMHUmVkbW9uZDEeMBwGA1UEChMVTWljcm9zb2Z0
// SIG // IENvcnBvcmF0aW9uMSMwIQYDVQQDExpNaWNyb3NvZnQg
// SIG // Q29kZSBTaWduaW5nIFBDQQITMwAAALARrwqL0Duf3QAB
// SIG // AAAAsDAJBgUrDgMCGgUAoIG2MBkGCSqGSIb3DQEJAzEM
// SIG // BgorBgEEAYI3AgEEMBwGCisGAQQBgjcCAQsxDjAMBgor
// SIG // BgEEAYI3AgEVMCMGCSqGSIb3DQEJBDEWBBR7vgBnT5ZH
// SIG // ZCK+gMmmVab0rTIYyTBWBgorBgEEAYI3AgEMMUgwRqAs
// SIG // gCoARQBMAFMALgBUAGUAcwB0AFMAdABhAHQAdQBzAFYA
// SIG // aQBlAHcALgBqAHOhFoAUaHR0cDovL21pY3Jvc29mdC5j
// SIG // b20wDQYJKoZIhvcNAQEBBQAEggEAT5nbsJxrg4EdXIAZ
// SIG // WtJHI4NEY34mMJD20JGX/antEciSyyV3/H2U3p1k0VGs
// SIG // 8EhZUSbH65Vx1MDyrt4GswG4RnfEz584H4jt8lTQynxj
// SIG // vHOffHgKF2XUvMgvw4Vd6FqVPA23wgNtuNxXDLLUXJW4
// SIG // RJJkWTg9i9eHr0ddbn8cZc68cJS5yZ9bv3UbkomgVc2u
// SIG // xdB5ZE7MchMEeZmvdGXTkSmY3YKfaOSQ7udNed7lYee3
// SIG // E+pDnsEbwLlOHV6T4YPaLcjPlyPDMzEfD9kxFP5xY9l3
// SIG // +tGYNH2+iiYXNsNOdgMPJTDgyU9ep0QdXu8h5fLU/GSp
// SIG // YFTpak2nGZOUS8dK+qGCAigwggIkBgkqhkiG9w0BCQYx
// SIG // ggIVMIICEQIBATCBjjB3MQswCQYDVQQGEwJVUzETMBEG
// SIG // A1UECBMKV2FzaGluZ3RvbjEQMA4GA1UEBxMHUmVkbW9u
// SIG // ZDEeMBwGA1UEChMVTWljcm9zb2Z0IENvcnBvcmF0aW9u
// SIG // MSEwHwYDVQQDExhNaWNyb3NvZnQgVGltZS1TdGFtcCBQ
// SIG // Q0ECEzMAAAAz5SeGow5KKoAAAAAAADMwCQYFKw4DAhoF
// SIG // AKBdMBgGCSqGSIb3DQEJAzELBgkqhkiG9w0BBwEwHAYJ
// SIG // KoZIhvcNAQkFMQ8XDTEzMTAwNTA5MDUxMlowIwYJKoZI
// SIG // hvcNAQkEMRYEFOlfn6UuWwL/ZtO47pgfhu0QiUQXMA0G
// SIG // CSqGSIb3DQEBBQUABIIBAMTJjZKRiqkSQnamd2gDN7mu
// SIG // DPa9boGVikRQn83+FXwqQc4UKqjoOVErBQIlL9bg3vBf
// SIG // CxTc1/eieB/OEdgoAyJ//WeB1ek6KrY8RQc52VVjaG9R
// SIG // tYuZ3TvSRci4ZtLoEWqB9c92cH4wtHdq2+tjLC2m8UHJ
// SIG // 2FSw2yXLCGd0Aahet4miN6XvHP82ggARzPDfN87Gmoqy
// SIG // 1IrCuOeGLCIotr4Im12Byi8AyPsC1X7Octmh3r+1Hzf+
// SIG // xIbSy2nk5UgnW0PBFbqUE56aoev2UFkNsdOPh5jxELCh
// SIG // xNSxzJJBU6n63krrgGXH+Wfm1FVfWO+hWzv8iBmBHs+L
// SIG // wWvkO6/mJe0=
// SIG // End signature block
