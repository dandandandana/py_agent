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

// SIG // Begin signature block
// SIG // MIIamQYJKoZIhvcNAQcCoIIaijCCGoYCAQExCzAJBgUr
// SIG // DgMCGgUAMGcGCisGAQQBgjcCAQSgWTBXMDIGCisGAQQB
// SIG // gjcCAR4wJAIBAQQQEODJBs441BGiowAQS9NQkAIBAAIB
// SIG // AAIBAAIBAAIBADAhMAkGBSsOAwIaBQAEFJDWJdJOt8zn
// SIG // GgNBa+Fd9BHfN2y6oIIVgjCCBMMwggOroAMCAQICEzMA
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
// SIG // L54/LlUWa8kTo/0xggSDMIIEfwIBATCBkDB5MQswCQYD
// SIG // VQQGEwJVUzETMBEGA1UECBMKV2FzaGluZ3RvbjEQMA4G
// SIG // A1UEBxMHUmVkbW9uZDEeMBwGA1UEChMVTWljcm9zb2Z0
// SIG // IENvcnBvcmF0aW9uMSMwIQYDVQQDExpNaWNyb3NvZnQg
// SIG // Q29kZSBTaWduaW5nIFBDQQITMwAAALARrwqL0Duf3QAB
// SIG // AAAAsDAJBgUrDgMCGgUAoIGcMBkGCSqGSIb3DQEJAzEM
// SIG // BgorBgEEAYI3AgEEMBwGCisGAQQBgjcCAQsxDjAMBgor
// SIG // BgEEAYI3AgEVMCMGCSqGSIb3DQEJBDEWBBTpTneYIGYp
// SIG // 5trFkKw5mI/cqsoxJjA8BgorBgEEAYI3AgEMMS4wLKAS
// SIG // gBAAdAByAGEAYwBlAC4AagBzoRaAFGh0dHA6Ly9taWNy
// SIG // b3NvZnQuY29tMA0GCSqGSIb3DQEBAQUABIIBADidjNlt
// SIG // RvQtbT90YcvCprI1mXnUsL9xQn50+SAx+oEmpHJG2boN
// SIG // BKE+s9pvI5qVPZ1qpE2KFiUhvdfusXPNVRP3vzBlP8pO
// SIG // PWX7HxQFa++GvpueOmR9kDl7b/npk1KT6wEBdUPgFqcu
// SIG // XMgY7pd/uTjI0HHG+PoLYzSs5ozgmClAuP362fLakbi6
// SIG // CoLDpj0oLV7wLgk8iL2yTXM0yGCVBTLA90T7JAyx5bR4
// SIG // J07wXoRW5vbFVRpkgPDdxVlZHuvmOvvH7BcoDl0aeTwd
// SIG // wIpwaWvFi3hMUBNzloo9Vs5e8y+ERdPVt0UVvJ6jYyFa
// SIG // aKzzyNJZ+FO5ea7oPhkGelFYCTyhggIoMIICJAYJKoZI
// SIG // hvcNAQkGMYICFTCCAhECAQEwgY4wdzELMAkGA1UEBhMC
// SIG // VVMxEzARBgNVBAgTCldhc2hpbmd0b24xEDAOBgNVBAcT
// SIG // B1JlZG1vbmQxHjAcBgNVBAoTFU1pY3Jvc29mdCBDb3Jw
// SIG // b3JhdGlvbjEhMB8GA1UEAxMYTWljcm9zb2Z0IFRpbWUt
// SIG // U3RhbXAgUENBAhMzAAAAM+UnhqMOSiqAAAAAAAAzMAkG
// SIG // BSsOAwIaBQCgXTAYBgkqhkiG9w0BCQMxCwYJKoZIhvcN
// SIG // AQcBMBwGCSqGSIb3DQEJBTEPFw0xMzEwMDUwODUxNDFa
// SIG // MCMGCSqGSIb3DQEJBDEWBBSW4wVXsL9TSqbXUiXgSNpW
// SIG // imWWSjANBgkqhkiG9w0BAQUFAASCAQBBuLdGpZiU6E9A
// SIG // Sr9TA6tq+JhOCGmU7pR7YvmKZ+IsY1yvEdOkXbssTdaY
// SIG // sT+fbzqo6+PkcdZicvBcyX3hOFsE6KYj3VlwFLCeRMNc
// SIG // GBFZymJ42z/gdgJqBcPYzPGvkdgIylJ6FtPOaNCgh9L3
// SIG // ougYj8sHLTZuGhNrNSMZ+ewWOIjQobosIPorTUp3rGZ2
// SIG // JPxanXDwL58GQyLaB85pYqAGFpGtI6D+mnmZb4rSQIog
// SIG // BzNsbCap0JuhLcDZrhPXduZLF275nJWXcjrd0Ws51BR4
// SIG // O1EkgECqCilEoI65uzDxu5NIku6Un4nUxv4JpjFYMl6b
// SIG // 3GTb+5y3EblGPCPkUYgZ
// SIG // End signature block
