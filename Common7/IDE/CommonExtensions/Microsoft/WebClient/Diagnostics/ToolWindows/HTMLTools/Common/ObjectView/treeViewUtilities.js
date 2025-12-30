var Common;
(function (Common) {
    (function (ObjectView) {
        "use strict";
        var TreeViewUtils = (function () {
            function TreeViewUtils() { }
            TreeViewUtils.jsonIndentCount = 12;
            TreeViewUtils.consoleNotifyType = {
                assert: "consoleItemError",
                error: "consoleItemError",
                info: "consoleItemInfo",
                log: "consoleItemLog",
                warn: "consoleItemWarn",
                internalMessage: "internalMessage"
            };
            TreeViewUtils.consoleInternalMessage = {
                startGroup: "startGroup",
                startGroupCollapsed: "startGroupCollapsed",
                endGroup: "endGroup",
                displayTraceStyles: "displayTraceStyles"
            };
            TreeViewUtils.consoleUITypeStrings = {
                functionName: "[function]",
                objectName: "[object]",
                arrayName: "[array]",
                emptyArray: " [ ]",
                emptyObject: " { }",
                expandableArray: " [...]",
                expandableObject: " {...}"
            };
            TreeViewUtils.consoleFilterId = {
                all: -1,
                error: 0,
                warning: 1,
                message: 2,
                log: 3
            };
            TreeViewUtils.getDetailedTypeOf = function getDetailedTypeOf(value, constructors) {
                if(value === undefined) {
                    return "undefined";
                }
                var type = (typeof value);
                if(type === "object" && constructors) {
                    if(value) {
                        for(var i = 0; i < constructors.length; i++) {
                            var arrayCon = (constructors[i] && constructors[i].array ? constructors[i].array : (new Array()).constructor);
                            var dateCon = (constructors[i] && constructors[i].date ? constructors[i].date : (new Date()).constructor);
                            var regexCon = (constructors[i] && constructors[i].regex ? constructors[i].regex : (new RegExp("")).constructor);
                            try  {
                                if(value.constructor === arrayCon) {
                                    return "array";
                                } else if(value.constructor === dateCon) {
                                    return "date";
                                } else if(value.constructor === regexCon) {
                                    return "regex";
                                }
                            } catch (e) {
                            }
                        }
                    } else {
                        return "null";
                    }
                    return "object";
                }
                return type;
            };
            TreeViewUtils.wrapInQuotes = function wrapInQuotes(stringToWrap) {
                return "\"" + stringToWrap.replace(/\\"/g, "\"") + "\"";
            };
            TreeViewUtils.getVisibleHtmlElementText = function getVisibleHtmlElementText(element) {
                if($m(element).is(":visible")) {
                    if(element.nodeType === 3) {
                        return element.nodeValue;
                    }
                    var visibleText = "", i = 0;
                    while(element.childNodes[i]) {
                        visibleText += TreeViewUtils.getVisibleHtmlElementText(element.childNodes[i]);
                        i++;
                    }
                    return visibleText;
                }
                return "";
            };
            TreeViewUtils.createPadding = function createPadding(levels, singleLevelPadding) {
                if(levels === 0) {
                    return "";
                }
                var padding = "";
                for(var i = 0; i < levels; i++) {
                    padding += singleLevelPadding;
                }
                return padding;
            };
            TreeViewUtils.getIndentedObjectString = function getIndentedObjectString(obj, detailedType, stringPadding, indentString, newLineString, useEncodeHtml, useTrim) {
                var text = "";
                var objectString = "" + obj;
                if((/\S/).test(objectString)) {
                    var indentCount = 0;
                    var finalLines = [];
                    if(detailedType === "string") {
                        if(useEncodeHtml) {
                            objectString = toolwindowHelpers.htmlEscape(objectString);
                        }
                        text = objectString.replace(/(\r\n|\n\r|\r|\n)/g, newLineString);
                    } else {
                        var lines = objectString.replace(/^\s+|\s+$/g, "").split(/[\r\n]+/);
                        for(var lineIndex = 0; lineIndex < lines.length; lineIndex++) {
                            if(lines[lineIndex] !== "") {
                                var indent = "";
                                var lineText = lines[lineIndex];
                                if(useEncodeHtml) {
                                    lineText = toolwindowHelpers.htmlEscape(lineText);
                                }
                                lineText = lineText.replace(/^\s+|\s+$/g, "");
                                if(detailedType === "function") {
                                    if((/^\}/).test(lineText)) {
                                        indentCount--;
                                    }
                                    for(var i = 0; i < indentCount; i++) {
                                        indent += indentString;
                                    }
                                    if((/\{$/).test(lineText)) {
                                        indentCount++;
                                    }
                                }
                                finalLines.push(indent + lineText);
                            }
                        }
                        var lineBreaks = newLineString;
                        if(detailedType === "function" && finalLines.length === 3) {
                            finalLines[1] = finalLines[1].replace(/^(&nbsp;)+/, "").replace(/^\s+|\s+$/g, "");
                            finalLines[2] = finalLines[2].replace(/^\s+|\s+$/g, "");
                            lineBreaks = " ";
                        }
                        text = finalLines.join(lineBreaks);
                    }
                }
                return text;
            };
            TreeViewUtils.propertyNameCompare = function propertyNameCompare(a, b) {
                var aValue;
                var bValue;
                if(!isNaN(aValue = parseInt(a, 10)) && !isNaN(bValue = parseInt(b, 10))) {
                    return aValue - bValue;
                } else {
                    var al = a.toLowerCase();
                    var bl = b.toLowerCase();
                    if(al === bl) {
                        return TreeViewUtils.stringValueCompare(a, b);
                    } else {
                        return TreeViewUtils.stringValueCompare(al, bl);
                    }
                }
            };
            TreeViewUtils.stringValueCompare = function stringValueCompare(a, b) {
                if(a < b) {
                    return -1;
                } else if(a > b) {
                    return 1;
                } else {
                    return 0;
                }
            };
            return TreeViewUtils;
        })();
        ObjectView.TreeViewUtils = TreeViewUtils;        
        var TreeViewValueStringBuilder = (function () {
            function TreeViewValueStringBuilder() { }
            TreeViewValueStringBuilder.createValueString = function createValueString(properties, detailedType, incomplete) {
                if (typeof incomplete === "undefined") { incomplete = false; }
                if(!properties || typeof (properties) !== "object") {
                    return;
                }
                var valueString;
                var isFirstProperty = true;
                var headToken = "<span>";
                var appendPropertyName;
                var tailToken = "</span>";
                switch(detailedType) {
                    case "object":
                        headToken = headToken + "{";
                        appendPropertyName = true;
                        tailToken = "}" + tailToken;
                        break;
                    case "array":
                        headToken = headToken + "[";
                        appendPropertyName = false;
                        tailToken = "]" + tailToken;
                        properties = properties.filter(function (element, index, array) {
                            return !isNaN(parseInt(element.propertyName, 10));
                        });
                        break;
                    default:
                        return;
                }
                valueString = headToken;
                for(var i = 0; i < properties.length; i++) {
                    if(properties[i].propertyName.substr(0, 2) === "__" || properties[i].propertyName === "[functions]") {
                        continue;
                    }
                    if(!isFirstProperty) {
                        valueString += ", ";
                    }
                    isFirstProperty = false;
                    if(appendPropertyName) {
                        valueString += TreeViewValueStringBuilder.createPropertyNameToken(properties[i]);
                        valueString += ": ";
                    }
                    valueString += TreeViewValueStringBuilder.createPropertyValueToken(properties[i]);
                    if(i > 20) {
                        incomplete = true;
                        break;
                    }
                }
                if(incomplete) {
                    tailToken = " ..." + tailToken;
                }
                valueString = valueString + tailToken;
                return valueString;
            };
            TreeViewValueStringBuilder.createPropertyValueToken = function createPropertyValueToken(property) {
                var className;
                switch(property.propertyValue.detailedType) {
                    case "undefined":
                        className = "valueStringToken-Undefined";
                        break;
                    case "null":
                        className = "valueStringToken-Null";
                        break;
                    case "boolean":
                        className = "valueStringToken-Bool";
                        break;
                    case "number":
                        className = "valueStringToken-Number";
                        break;
                    case "string":
                        className = "valueStringToken-String";
                        break;
                    case "function":
                        className = "valueStringToken-Function";
                        break;
                    case "array":
                        className = "valueStringToken-Array";
                        break;
                    case "object":
                        className = "valueStringToken-Object";
                        break;
                    default:
                        className = "valueStringToken-Default";
                }
                return "<span class ='" + className + "'>" + property.propertyValue.valueString + "</span>";
            };
            TreeViewValueStringBuilder.createPropertyNameToken = function createPropertyNameToken(property) {
                var className = "valueStringToken-PropertyName";
                var escapedPropertyName = Common.RemoteHelpers.htmlEscapeRemote(property.propertyName);
                return "<span class ='" + className + "'>" + escapedPropertyName + "</span>";
            };
            TreeViewValueStringBuilder.createPropertyValueString = function createPropertyValueString(propertyValue, obj) {
                try  {
                    switch(propertyValue.detailedType) {
                        case "array":
                            var delimiterIndex = (propertyValue.value).indexOf(":");
                            if(delimiterIndex !== -1) {
                                return "Array[" + obj.length + "]";
                                break;
                            }
                        case "object":
                            var delimiterIndex = propertyValue.name.indexOf(" ");
                            if(delimiterIndex !== -1) {
                                return (propertyValue.name.substr(delimiterIndex + 1, propertyValue.name.length - delimiterIndex - 2)) + " {...}";
                                break;
                            }
                    }
                } catch (ex) {
                }
                return propertyValue.detailedType;
            };
            TreeViewValueStringBuilder.formatPropertyValueString = function formatPropertyValueString(valueString) {
                if(valueString && typeof (valueString) === "string") {
                    var newValueString = valueString.length > 15 ? valueString.substr(0, 12) + "...\"" : valueString;
                    newValueString = String.prototype.replace.call(newValueString, /(\r\n|\n\r|\r|\n)/g, "  ");
                    newValueString = Common.RemoteHelpers.htmlEscapeRemote(newValueString);
                    return newValueString;
                }
                return valueString;
            };
            return TreeViewValueStringBuilder;
        })();
        ObjectView.TreeViewValueStringBuilder = TreeViewValueStringBuilder;        
    })(Common.ObjectView || (Common.ObjectView = {}));
    var ObjectView = Common.ObjectView;
})(Common || (Common = {}));
//@ sourceMappingURL=treeViewUtilities.js.map

// SIG // Begin signature block
// SIG // MIIasQYJKoZIhvcNAQcCoIIaojCCGp4CAQExCzAJBgUr
// SIG // DgMCGgUAMGcGCisGAQQBgjcCAQSgWTBXMDIGCisGAQQB
// SIG // gjcCAR4wJAIBAQQQEODJBs441BGiowAQS9NQkAIBAAIB
// SIG // AAIBAAIBAAIBADAhMAkGBSsOAwIaBQAEFFmFIuLfAb5a
// SIG // 0tWBsd194S76yCaKoIIVgjCCBMMwggOroAMCAQICEzMA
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
// SIG // L54/LlUWa8kTo/0xggSbMIIElwIBATCBkDB5MQswCQYD
// SIG // VQQGEwJVUzETMBEGA1UECBMKV2FzaGluZ3RvbjEQMA4G
// SIG // A1UEBxMHUmVkbW9uZDEeMBwGA1UEChMVTWljcm9zb2Z0
// SIG // IENvcnBvcmF0aW9uMSMwIQYDVQQDExpNaWNyb3NvZnQg
// SIG // Q29kZSBTaWduaW5nIFBDQQITMwAAALARrwqL0Duf3QAB
// SIG // AAAAsDAJBgUrDgMCGgUAoIG0MBkGCSqGSIb3DQEJAzEM
// SIG // BgorBgEEAYI3AgEEMBwGCisGAQQBgjcCAQsxDjAMBgor
// SIG // BgEEAYI3AgEVMCMGCSqGSIb3DQEJBDEWBBSCHa2aWK3p
// SIG // 5dHGjdxkeRH5hthNdjBUBgorBgEEAYI3AgEMMUYwRKAq
// SIG // gCgAdAByAGUAZQBWAGkAZQB3AFUAdABpAGwAaQB0AGkA
// SIG // ZQBzAC4AagBzoRaAFGh0dHA6Ly9taWNyb3NvZnQuY29t
// SIG // MA0GCSqGSIb3DQEBAQUABIIBAIXCQGknfE++QmCO0y1Z
// SIG // CSH3J4WMrZ5yRhHY64bEiaaP9zkgKtU3BVf7JQipuKyC
// SIG // hAg3RZRQc1MRa9FY39k3iFdJ86+pceVPqzWfZu7JFUih
// SIG // 7mA44Z5M5JoXnBukQN9XVEOSsf4C49zKZoBc1c8yOhG3
// SIG // UmZ0DxwAeppRaiPcnE1sVhFem9yt0kZJyyecy1B528M2
// SIG // MQ5emHxJCA+udABjYxWmehHCHuYQsnVH/b4UvIqtf86s
// SIG // 2RoirvzZWlW3M6/5MXfx5AGU3b499ftOX/JvSbX54PvR
// SIG // wv/QxEx2cCtPtXR17OwrwGWScKRAZ0D8W1QL563meBfs
// SIG // JH4vtcUe/pf9/tWhggIoMIICJAYJKoZIhvcNAQkGMYIC
// SIG // FTCCAhECAQEwgY4wdzELMAkGA1UEBhMCVVMxEzARBgNV
// SIG // BAgTCldhc2hpbmd0b24xEDAOBgNVBAcTB1JlZG1vbmQx
// SIG // HjAcBgNVBAoTFU1pY3Jvc29mdCBDb3Jwb3JhdGlvbjEh
// SIG // MB8GA1UEAxMYTWljcm9zb2Z0IFRpbWUtU3RhbXAgUENB
// SIG // AhMzAAAAKzkySMGyyUjzAAAAAAArMAkGBSsOAwIaBQCg
// SIG // XTAYBgkqhkiG9w0BCQMxCwYJKoZIhvcNAQcBMBwGCSqG
// SIG // SIb3DQEJBTEPFw0xMzEwMDUwODUxMzVaMCMGCSqGSIb3
// SIG // DQEJBDEWBBS5jnRWfUMdosBN7hQg6lXzWOIh4zANBgkq
// SIG // hkiG9w0BAQUFAASCAQCBgfw8tTtAz5RBOJGIl8j2xB85
// SIG // gOJ1O6ZXZ547ODuHXTkCfn8vfLsFYv4534tjsZuhrqh9
// SIG // LVWDMeEmA9NYwtO4aObAlG/qq13lcNtOV/wxfvCAGYNv
// SIG // s5ddn9znRlo51Okb1T0/USFQpmJUYHMJwmMT2BXXjfuK
// SIG // THzlSCsYV5qBr5jAGp5XKPIWelllgt4hL0vlHfYn0A0U
// SIG // cooxX5cima7YL4GvXARuYNlBwA0E6uHd9Nan0swvBJJw
// SIG // fETYNMN0HrfbIAAT+xZkRVIGv5IT9C2AK/Mk9nohs9hC
// SIG // nFCfAf1yzv5mPWeXgj25+yvZljrlAiw2vnNQ5uuS4b9C
// SIG // aQAq+K5i
// SIG // End signature block
