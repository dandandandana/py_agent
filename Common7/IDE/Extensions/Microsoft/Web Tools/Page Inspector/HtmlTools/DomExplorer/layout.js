// Expected global variables:
/*global clipboardData domExplorerCode jQuery */

(function ($) {
    /// <summary>
    ///     TabItem - JQuery extension for constructing a tab item, 
    ///     The tabItem object can be initialized by calling tabItem on a jQuery object.
    ///     Requires:
    ///     - layout.css
    /// </summary>
    
    var methods = {
    
        // Default constructor
        init: function (selectedCallback) {
            /// <summary>
            ///     Creates a new TabItem
            /// </summary>
            /// <param name="selectedCallback" type="Function">
            ///     The callback to fire when the tab is changed
            /// </param>
            /// <returns type="Object">
            ///     The jquery object for the new TabItem
            /// </returns>
            
            this.addClass("BPT-Tab-Item");
            
            // Add the click and focus handlers
            this.bind("click focus", function () {
            
                // Ensure we aren't currently editing a textbox
                if (document.activeElement && document.activeElement.type !== "text") {
                    var item = $(this);
                    
                    // Get the currently selected tab from the siblings of the one clicked (or focused)
                    var currentElement = item.siblings(".BPT-Tab-Item.BPT-Tab-Item-Active");

                    // Ensure the tab has changed
                    if (currentElement[0]) {
                        currentElement.removeClass("BPT-Tab-Item-Active");
                        currentElement.addClass("BPT-Tab-Item-Inactive");
                        currentElement.removeAttr("tabindex");
                        
                        item.attr("tabindex", "1");
                        item.removeClass("BPT-Tab-Item-Inactive");
                        item.addClass("BPT-Tab-Item-Active");
                        if (selectedCallback) {
                            selectedCallback();
                        }
                    }
                }
            });
        },
        
        isActive: function () {
            /// <summary>
            ///     Gets a value indicating if this TabItem is the currently selected one
            /// </summary>  
            /// <returns type="Boolean">
            ///     True if this item is active, false otherwise
            /// </returns>
            
            return this.hasClass("BPT-Tab-Item-Active");
        }
    };

    $.fn.tabItem = function (method) {
        if (methods[method]) {
            return methods[method].apply(this, Array.prototype.slice.call(arguments, 1));
        } else if (typeof method !== "object" || !method) {
            return methods.init.apply(this, arguments);
        }
    };
}(jQuery));


(function ($) {
    /// <summary>
    ///     HorizontalPane - JQuery extension for constructing a horizontal resizable pane, 
    ///     The horizontalPane object can be initialized by calling horizontalPane on a jQuery object.
    ///     Requires:
    ///     - layout.css
    /// </summary>   

    var methods = {
    
        // Default constructor
        init: function () {
            /// <summary>
            ///     Creates a new HorizontalPane
            /// </summary>
            /// <returns type="Object">
            ///     The jquery object for the new HorizontalPane
            /// </returns>
            
            var item = this;
            var rightPane = item.children(".BPT-HorizontalPane-Right");
            item.children().addClass("BPT-Pane");

            var windowWidth = $(window).width();
            
            var curWidth = (windowWidth > 0 ? (windowWidth / 100) * 40 : 300);

//+VWD
            if (vwdCode.external && vwdCode.external.LastRightPaneWidth >= 0) {
                curWidth = vwdCode.external.LastRightPaneWidth;
            }
//-VWD
            var minPaneSize = 200;
            var setPaneWidth = function (newWidth) {
                if (newWidth <= 0) {
                    return;
                }
                curWidth = newWidth = Math.max(minPaneSize, newWidth);
                curWidth = newWidth = Math.round(curWidth); // Clamp to nearest pixel
                var paneSize = item.outerWidth();
                if (paneSize < minPaneSize * 2) {
                    newWidth = paneSize >> 1;
                } else if (paneSize - newWidth < minPaneSize) {
                    newWidth = paneSize - minPaneSize;
                }
//+VWD
                if (vwdCode.external) {
                    vwdCode.external.LastRightPaneWidth = newWidth;
                }
//-VWD                
                item.css("paddingRight", newWidth + "px");
                rightPane.css("marginRight", "-" + newWidth + "px");
                rightPane.css("width", newWidth + "px");
            };
            
            $(window).resize(function () {
                setPaneWidth(curWidth);
            });
            
            setPaneWidth(curWidth);

            var divider = $("<div class='BPT-Pane-Divider'></div>");
            rightPane.prepend(divider);
            divider.mousedown(function (evt) {
                var prevCursor = document.body.style.cursor;
                document.body.style.cursor = "w-resize";

                // Create mouse handlers for resizing
                var mouseMoveHandler, mouseUpHandler;
                mouseMoveHandler = function (evt) {
                    // If the user triggered the 'mouseup' event outside the tool window
                    if (!window.event.button && !window.event.buttons) {
                        mouseUpHandler();
                    }
                    var dividerLoc = divider.offset().left;
                    setPaneWidth(rightPane.width() - evt.pageX + dividerLoc);
                };
                mouseUpHandler = function () {
                    $(document).unbind("mousemove", mouseMoveHandler);
                    $(document).unbind("mouseup", mouseUpHandler);
                    document.body.style.cursor = prevCursor;
                };
                $(document).bind("mousemove", mouseMoveHandler);
                $(document).bind("mouseup", mouseUpHandler);
                
                // Prevent highlighting text while resizing
                // This also stops resizing while the cursor is outside our window.
                evt.stopImmediatePropagation();
                evt.preventDefault();
            });

        }
    };
    
    $.fn.horizontalPane = function (method) {
        if (methods[method]) {
            return methods[method].apply(this, Array.prototype.slice.call(arguments, 1));
        } else if (typeof method !== "object" || !method) {
            return methods.init.apply(this, arguments);
        }
    };    
        
}(jQuery));


(function ($) {
    /// <summary>
    ///     EditTextbox - JQuery extension for constructing a double click editbox,
    ///     Takes a span element and replaces it with a textbox that has the same contents as the original span.  
    ///     Triggers a callback function when the changes are being submitted.    
    ///     The EditTextbox object can be initialized by calling editTextbox on a jQuery object.
    ///
    ///     Requires:
    ///     - layout.css
    /// </summary>
    
    var textBox = $("<input type='text' class='BPT-EditBox'></input>");
    var replacedObj = null;
    var editChangeCallback = null;
    var editClosedCallback = null;
    var originalValue = null;
    var originalOverflow = "";
    var lastCommitedValue = null;
    var arrowKeysUsed = false;
    
    var methods = {
    
        // Default constructor
        init: function (changeCallback, closedCallback) {
            /// <summary>
            ///     Creates a new EditTextbox
            /// </summary>
            /// <param name="changeCallback" type="Function" optional="true">
            ///     Optional parameter specifying a callback for when the edit box has changed text
            /// </param> 
            /// <param name="closedCallback" type="Function" optional="true">
            ///     Optional parameter specifying a callback for when the edit box has closed
            /// </param>                           
            /// <returns type="Object">
            ///     The jquery object for the new EditTextbox
            /// </returns>
            
            var removeAndFocusParentContainer, removeTextbox;
            removeAndFocusParentContainer = function (evt, wasCancelled) {
                var container = textBox.parents(".BPT-DataTree-Container");
                container = (container.length > 0 ? container : textBox.parents(".BPT-HtmlTree-Container"));
                container = (container.length > 0 ? container : textBox.parents(".BPT-EditContainer:first"));
                
                removeTextbox(wasCancelled);

                if (container.length > 0) {
                    container.data("mouseActivate", true); // Stop the default 'scroll into view' behavior
                    container.focus();
                    try {
                        container.data("mouseActivate", true); // Stop the default 'scroll into view' behavior
                        container[0].setActive();
                    } catch (ex) {
                        // Setting the active element can sometimes cause an 'Incorrect Function' exception in IE9/10,
                        // We should fail gracefully in this situation.
                    }
                }
            };
            
            removeTextbox = function (wasCancelled) {
                $(document).unbind("mousedown", removeAndFocusParentContainer);
                
                var newValue = textBox.attr("value");
                
                if (wasCancelled) {
                    // We need to reset the value because it was cancelled
                    newValue = originalValue;
                    
                    // We need to fire another change, if the arrow keys were used to change the value dynamically
                    if (arrowKeysUsed && lastCommitedValue !== originalValue) {
                        if (editChangeCallback) {
                            editChangeCallback(originalValue);
                        }
                    }
                } else if (arrowKeysUsed && lastCommitedValue !== newValue) {
                    // Fire a change because the arrow keys changed the value dynamically, but then the user changed the text manually
                    if (editChangeCallback) {
                        editChangeCallback(newValue);
                    }
                } else if (newValue !== originalValue) {
                    // Fire a change because the user changed the text manually
                    if (editChangeCallback) {
                        editChangeCallback(newValue);
                    }
                } 
                
                // Update the real value
                if (replacedObj) {
                    // Restore the parent's style
                    textBox.parent().css("overflow", originalOverflow);
            
                    textBox.replaceWith(replacedObj);
                    replacedObj.text(newValue);
                    replacedObj = null;

                    // Fire the closed callback
                    if (editClosedCallback) {
                        editClosedCallback(newValue, wasCancelled);
                    }
                }
            };
           
            var stopPropagationHandler = function (evt) {
                evt.stopPropagation();
            };
            
            var keyPressHandler = function (evt) {
                if (evt.keyCode === 9 || evt.keyCode === 13 || evt.keyCode === 27) { // Tab(9), Enter(13), Escape(27)
                
                    removeAndFocusParentContainer(evt, evt.keyCode === 27);   // Escape(27) means the commit was cancelled
                    evt.stopImmediatePropagation();
                    return false;
                } else if (event.keyCode === 38 || event.keyCode === 40) { // Up(38) or Down(40)
                
                    // Get the value and check for a single number
                    var text = textBox.val();
                    var number = parseInt(text, 10);
                    if (!isNaN(number)) {

                        // Change the number
                        var changeAmount = (evt.shiftKey ? 10 : 1);
                        var newNumber = number + (event.keyCode === 38 ? (1 * changeAmount) : (-1 * changeAmount));
                        var newText = text.replace("" + number, newNumber);
                        textBox.val(newText);
                        
                        // Fire the callback
                        if (editChangeCallback) {
                            // Mark the usage of arrow keys to change the value
                            arrowKeysUsed = true;
                            lastCommitedValue = newText;
                            editChangeCallback(newText);
                        }
                    }            
                }
            };
    
            // If we are trying to create an edit box for a non-existent element, then quit early
            if (this.length === 0) {
                return;
            }
            
            // Remove any existing textbox
            if (replacedObj) {
                // Inform caller that the commit was cancelled
                removeTextbox(true);
            }

            // Set the variables and create the textbox
            editChangeCallback = changeCallback;
            editClosedCallback = closedCallback;
            originalValue = this.text();
            lastCommitedValue = null;
            arrowKeysUsed = false;
            
            // Try to have the textbox at around the same size as the thing we are replacing
            textBox.attr("size", Math.max(originalValue.length, 8));
            
            // Save the parent's original style and change it to always allow the textbox to be seen
            originalOverflow = this.parent().css("overflow");
            this.parent().css("overflow", "visible");
            
            replacedObj = this.replaceWith(textBox.attr("value", originalValue));
            
            // Add event handlers
            $(document).bind("mousedown", removeAndFocusParentContainer, true);
            textBox.keydown(keyPressHandler);
            textBox.bind("mousedown mouseup click dblclick", stopPropagationHandler);
            
            textBox.bind("contextmenu", function (e) {
                var x = e.clientX;
                var y = e.clientY;
                if (e.clientX <= 0 || e.clientY <= 0) {
                    // Keyboard activation
                    x = textBox.offset().left;
                    y = textBox.offset().top;
                }
                
                // Get the context menu parameters
                var selectedText = document.selection.createRange().text;
                var pasteText = clipboardData.getData("Text");
                var canCut = (selectedText !== "");
                var canCopy = canCut;
                var canPaste = (pasteText && pasteText !== "" ? true : false);
                var menuParams = [
                    canCut,
                    canCopy,
                    canPaste
                ];
                
                var callback = function (id, selectedMenuItem) {
                    if (id === "menuTextControl") {
                        switch (selectedMenuItem) {
                            case "menuTextControlCut":
                                document.selection.createRange().execCommand("Cut");
                                break;
                                
                            case "menuTextControlCopy":
                                clipboardData.setData("Text", selectedText);
                                break;
                                
                            case "menuTextControlPaste":
                                var textElement = textBox[0];
                                var startPos = textElement.selectionStart;
                                var endPos = textElement.selectionEnd;

                                textElement.value = textElement.value.substring(0, startPos) + pasteText + textElement.value.substring(endPos, textElement.value.length);
                                break;
                        }
                    }
                };
//                domExplorerCode.externalApis.vsBridge.showContextMenu("menuTextControl", x, y, callback, menuParams);
                domExplorerCode.externalApis.resources.showContextMenu("menuTextControl", x, y, callback, menuParams);

                // Stop the real context menu
                stopPropagationHandler(e);
                return false;
            });

            // Now select and focus the new textbox
            textBox.select().focus();
        }
    };
    
    $.fn.editTextbox = function (method) {
        if (methods[method]) {
            return methods[method].apply(this, Array.prototype.slice.call(arguments, 1));
        } else if (typeof method !== "object" || !method) {
            return methods.init.apply(this, arguments);
        }
    };      
}(jQuery));

// SIG // Begin signature block
// SIG // MIIaywYJKoZIhvcNAQcCoIIavDCCGrgCAQExCzAJBgUr
// SIG // DgMCGgUAMGcGCisGAQQBgjcCAQSgWTBXMDIGCisGAQQB
// SIG // gjcCAR4wJAIBAQQQEODJBs441BGiowAQS9NQkAIBAAIB
// SIG // AAIBAAIBAAIBADAhMAkGBSsOAwIaBQAEFJHblWEyhomx
// SIG // AvFOwfKV9lDWfTEDoIIVgjCCBMMwggOroAMCAQICEzMA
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
// SIG // L54/LlUWa8kTo/0xggS1MIIEsQIBATCBkDB5MQswCQYD
// SIG // VQQGEwJVUzETMBEGA1UECBMKV2FzaGluZ3RvbjEQMA4G
// SIG // A1UEBxMHUmVkbW9uZDEeMBwGA1UEChMVTWljcm9zb2Z0
// SIG // IENvcnBvcmF0aW9uMSMwIQYDVQQDExpNaWNyb3NvZnQg
// SIG // Q29kZSBTaWduaW5nIFBDQQITMwAAALARrwqL0Duf3QAB
// SIG // AAAAsDAJBgUrDgMCGgUAoIHOMBkGCSqGSIb3DQEJAzEM
// SIG // BgorBgEEAYI3AgEEMBwGCisGAQQBgjcCAQsxDjAMBgor
// SIG // BgEEAYI3AgEVMCMGCSqGSIb3DQEJBDEWBBT/2Psexgcw
// SIG // z22qvX+IHQpfE4ApuDBuBgorBgEEAYI3AgEMMWAwXqBE
// SIG // gEIATQBpAGMAcgBvAHMAbwBmAHQAIABWAGkAcwB1AGEA
// SIG // bAAgAFMAdAB1AGQAaQBvACAAVwBlAGIAIABUAG8AbwBs
// SIG // AHOhFoAUaHR0cDovL3d3dy5hc3AubmV0LyAwDQYJKoZI
// SIG // hvcNAQEBBQAEggEAVq1GsjchCUa/0e6y4LkF4WJSt8df
// SIG // Ok2J7TLglNLDfjKbTlkvWFbxRz2ZEhOXPQ7/x5DiM0iC
// SIG // cIJOzD5YKo4FVSS0vV4649igzLwchXXTzSpmt5CEU8TI
// SIG // hjIOKPPS2pidm4Ovy+cHn0zZE2NNUm6xmttyreHwQNNQ
// SIG // zYOOjwshiQtlc98Rj1pXWnmbkExTSfKOZ6H007H/fcIN
// SIG // 4gRyGgLL2qk8skFkLFVzk6NdKvcciRpQJ8HL3GZJIE/B
// SIG // B7Y8LfsnRyZDUOg6sCMSPSEYnJAbJrLHtQEzvBkKxGiL
// SIG // cPPHZiZVjCfE3sOehhz3pJxNlDW2bqyG2J2zRs7+/Fk1
// SIG // fBkedaGCAigwggIkBgkqhkiG9w0BCQYxggIVMIICEQIB
// SIG // ATCBjjB3MQswCQYDVQQGEwJVUzETMBEGA1UECBMKV2Fz
// SIG // aGluZ3RvbjEQMA4GA1UEBxMHUmVkbW9uZDEeMBwGA1UE
// SIG // ChMVTWljcm9zb2Z0IENvcnBvcmF0aW9uMSEwHwYDVQQD
// SIG // ExhNaWNyb3NvZnQgVGltZS1TdGFtcCBQQ0ECEzMAAAAz
// SIG // 5SeGow5KKoAAAAAAADMwCQYFKw4DAhoFAKBdMBgGCSqG
// SIG // SIb3DQEJAzELBgkqhkiG9w0BBwEwHAYJKoZIhvcNAQkF
// SIG // MQ8XDTEzMDkyNzA2NDgxM1owIwYJKoZIhvcNAQkEMRYE
// SIG // FM/LePds/ea1YAfunX07endNrIp4MA0GCSqGSIb3DQEB
// SIG // BQUABIIBALYNJ1y/5VogICjshqrR+0QPGy2ID5WIag3g
// SIG // 1q6pk0mrxE4ySI0SmZtrEuIdWCg3IADjpqQuksxvHg1Y
// SIG // FaE2LYdhTp58quFnh1FaMFVDj9+WXjsnOBzrDA64fkPp
// SIG // W6L8u0MaXcaMmJH5G1IOQA2g6F/v6fZgj9m1mQQ9rmCG
// SIG // bckOZo6wchZFOKi9Ti62VlvAkNTs3szx7uIwm23JFkNL
// SIG // pm8jh2xb6cRBDo0SvZY2/AnqRJ2ImNZpkhH+C9fZf6+X
// SIG // 3z180g3wYfQwRn/fwOlCYR+DMOnhegh9NXNKpxFpqc0t
// SIG // 0VmcXiFccxDiaznr0dDm/bkqZsZ1zpZ4lmPcuizjgiM=
// SIG // End signature block
