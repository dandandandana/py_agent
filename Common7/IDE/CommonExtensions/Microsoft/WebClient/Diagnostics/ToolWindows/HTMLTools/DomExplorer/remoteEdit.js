var F12;
(function (F12) {
    (function (RemoteDom) {
        var EditStylePropertyEnable = (function () {
            function EditStylePropertyEnable(_styleUtilities, _mappedProperty, _newValue) {
                this._styleUtilities = _styleUtilities;
                this._mappedProperty = _mappedProperty;
                this._newValue = _newValue;
                this._oldValue = this._mappedProperty.appliedProperty.isEnabled;
                this.type = "EditStylePropertyEnable";
            }
            EditStylePropertyEnable.prototype.description = function () {
                return this.type;
            };
            EditStylePropertyEnable.prototype.performUndo = function () {
                if(this._newValue !== this._oldValue) {
                    this._mappedProperty.setEnabled(this._oldValue);
                    this._styleUtilities.stylechange([
                        {
                            event: "updateProperty",
                            uid: this._mappedProperty.appliedProperty.uid,
                            obj: this._mappedProperty.appliedProperty,
                            "select": true
                        }
                    ]);
                    return true;
                }
                return false;
            };
            EditStylePropertyEnable.prototype.performEdit = function (isRedo) {
                if(this._newValue !== this._oldValue) {
                    this._mappedProperty.setEnabled(this._newValue);
                    if(isRedo) {
                        this._styleUtilities.stylechange([
                            {
                                event: "updateProperty",
                                uid: this._mappedProperty.appliedProperty.uid,
                                obj: this._mappedProperty.appliedProperty,
                                "select": true
                            }
                        ]);
                    }
                    return true;
                }
                return false;
            };
            return EditStylePropertyEnable;
        })();
        RemoteDom.EditStylePropertyEnable = EditStylePropertyEnable;        
        var RemoveAttribute = (function () {
            function RemoveAttribute(_styleUtilities, htmlTreeHelpers, uid, _name) {
                this._styleUtilities = _styleUtilities;
                this._name = _name;
                this.type = "RemoveAttribute";
                var mappedNode = htmlTreeHelpers.mapping[uid];
                if(!mappedNode || !htmlTreeHelpers.isElementAccessible(mappedNode.ele)) {
                    return;
                }
                this._element = mappedNode.ele;
                if(this._name === "value" && htmlTreeHelpers.hasSpecialValueAttribute(this._element)) {
                    this._oldValue = this._element.value;
                    this._valueSpecialCase = true;
                } else {
                    this._oldValue = this._element.getAttribute(this._name);
                    this._valueSpecialCase = false;
                }
            }
            RemoveAttribute.prototype.description = function () {
                return this.type;
            };
            RemoveAttribute.prototype.performUndo = function () {
                if(this._valueSpecialCase) {
                    this._element.value = this._oldValue;
                    return true;
                } else {
                    this._element.setAttribute(this._name, this._oldValue);
                    if(this._name === "style" && Common.RemoteHelpers.getDocumentMode() < 9) {
                        this._styleUtilities.styleAttrModified(this._element);
                    }
                    return true;
                }
            };
            RemoveAttribute.prototype.performEdit = function () {
                if(this._valueSpecialCase) {
                    this._element.value = "";
                    return true;
                } else {
                    if(this._name === "style") {
                        this._element.setAttribute(this._name, "color:inherit");
                        if(Common.RemoteHelpers.getDocumentMode() < 9) {
                            this._styleUtilities.styleAttrModified(this._element);
                        }
                    }
                    this._element.removeAttribute(this._name);
                    return true;
                }
            };
            return RemoveAttribute;
        })();
        RemoteDom.RemoveAttribute = RemoveAttribute;        
        var EditAttribute = (function () {
            function EditAttribute(_styleUtilities, htmlTreeHelpers, _element, _name, _newValue) {
                this._styleUtilities = _styleUtilities;
                this._element = _element;
                this._name = _name;
                this._newValue = _newValue;
                this._htmlTreeHelpers = htmlTreeHelpers;
                this.type = "EditAttribute";
                this._specialCaseValue = this._name === "value" && htmlTreeHelpers.hasSpecialValueAttribute(this._element);
                if(this._specialCaseValue) {
                    this._oldValue = this._element.value;
                } else {
                    this._oldValue = this._element.getAttribute(this._name);
                }
            }
            EditAttribute.prototype.description = function () {
                return this.type;
            };
            EditAttribute.prototype.performUndo = function () {
                if(this._specialCaseValue) {
                    this._element.value = this._oldValue;
                    return true;
                } else {
                    if(!this._oldValue) {
                        if(this._name === "style") {
                            this._element.setAttribute(this._name, "color:inherit");
                            if(Common.RemoteHelpers.getDocumentMode() < 9) {
                                this._styleUtilities.styleAttrModified(this._element);
                            }
                        }
                        this._element.removeAttribute(this._name);
                    } else {
                        this._element.setAttribute(this._name, this._oldValue);
                    }
                    return true;
                }
            };
            EditAttribute.prototype.performEdit = function () {
                if(this._specialCaseValue) {
                    this._element.value = this._newValue;
                    RemoteDom.domUtilities.getMutationManager().fireAttributeModified(this._element, this._name, this._newValue, 1);
                    return true;
                } else {
                    try  {
                        this._element.setAttribute(this._name, this._newValue);
                        if(this._name === "style" && Common.RemoteHelpers.getDocumentMode() < 9) {
                            this._styleUtilities.styleAttrModified(this._element);
                        }
                    } catch (ex) {
                        return false;
                    }
                    return true;
                }
            };
            return EditAttribute;
        })();
        RemoteDom.EditAttribute = EditAttribute;        
        var EditText = (function () {
            function EditText(_element, _newValue) {
                this._element = _element;
                this._newValue = _newValue;
                this.type = "EditText";
                this._oldValue = this._element.textContent;
                this._textNodeCase = (this._element.nodeName === "#text");
                this._parentNode = this._element.parentNode;
            }
            EditText.prototype.description = function () {
                return this.type;
            };
            EditText.prototype.performUndo = function () {
                if(this._textNodeCase) {
                    this._parentNode.replaceChild(this._element, this._newElement);
                }
                this._element.textContent = this._oldValue;
                return true;
            };
            EditText.prototype.performEdit = function () {
                if(this._textNodeCase) {
                    var doc = this._element.ownerDocument;
                    if(!this._newElement) {
                        this._newElement = doc.createTextNode("");
                        ;
                    }
                    this._parentNode.replaceChild(this._newElement, this._element);
                    if(Common.RemoteHelpers.getDocumentMode() < 9) {
                        this._newElement.nodeValue = this._newValue;
                    } else {
                        this._newElement.textContent = this._newValue;
                    }
                    return true;
                } else {
                    this._element.textContent = this._newValue;
                    return true;
                }
            };
            return EditText;
        })();
        RemoteDom.EditText = EditText;        
        ;
        var EditStylePropertyValue = (function () {
            function EditStylePropertyValue(_styleUtilities, _mappedProperty, _newValue, _newIsImportant) {
                this._styleUtilities = _styleUtilities;
                this._mappedProperty = _mappedProperty;
                this._newValue = _newValue;
                this._newIsImportant = _newIsImportant;
                this.type = "EditStylePropertyValue";
                this._oldValue = this._mappedProperty.appliedProperty.value;
                this._oldIsImportant = this._mappedProperty.appliedProperty.isImportant;
                this._oldIsEnabled = this._mappedProperty.appliedProperty.isEnabled;
                try  {
                    this._oldIsInvalid = !this._mappedProperty.diagProperty.isValid;
                } catch (ex) {
                    Common.RemoteHelpers.encounteredException(ex);
                    this._oldIsInvalid = true;
                }
            }
            EditStylePropertyValue.prototype.getOldValue = function () {
                return {
                    value: this._oldValue,
                    isImportant: this._oldIsImportant,
                    isEnabled: this._oldIsEnabled,
                    isInvalid: this._oldIsInvalid
                };
            };
            EditStylePropertyValue.prototype.setOldValue = function (newOldValue) {
                this._oldValue = newOldValue.value;
                this._oldIsImportant = newOldValue.isImportant;
                this._oldIsEnabled = newOldValue.isEnabled;
                this._oldIsInvalid = newOldValue.isInvalid;
            };
            EditStylePropertyValue.prototype.hasValueChanged = function () {
                return this._oldValue != this._newValue || this._oldIsImportant != this._newIsImportant;
            };
            EditStylePropertyValue.prototype.description = function () {
                return this.type + " " + this._mappedProperty.appliedProperty.name + "=" + this._newValue + " oldValue =" + this._oldValue + " chainingid=" + this.chainingUid;
            };
            EditStylePropertyValue.prototype.performUndo = function () {
                this._mappedProperty.setValue(this._oldValue, this._oldIsImportant, this._oldIsEnabled);
                this._styleUtilities.stylechange([
                    {
                        event: "updateProperty",
                        uid: this._mappedProperty.appliedProperty.uid,
                        obj: this._mappedProperty.appliedProperty,
                        "select": true
                    }
                ]);
                return true;
            };
            EditStylePropertyValue.prototype.performEdit = function (isRedo) {
                var isSuccess = this._mappedProperty.setValue(this._newValue, this._newIsImportant, isRedo ? this._newIsEnabled : this._oldIsEnabled || this._oldIsInvalid);
                if(isSuccess) {
                    this._newIsEnabled = this._mappedProperty.appliedProperty.isEnabled;
                    this.result = this._mappedProperty.appliedProperty;
                    if(isRedo) {
                        this._styleUtilities.stylechange([
                            {
                                event: "updateProperty",
                                uid: this._mappedProperty.appliedProperty.uid,
                                obj: this._mappedProperty.appliedProperty,
                                "select": true
                            }
                        ]);
                    }
                }
                return isSuccess;
            };
            return EditStylePropertyValue;
        })();
        RemoteDom.EditStylePropertyValue = EditStylePropertyValue;        
        var EditStylePropertyName = (function () {
            function EditStylePropertyName(_styleUtilities, _mappedProperty, _newName) {
                this._styleUtilities = _styleUtilities;
                this._mappedProperty = _mappedProperty;
                this._newName = _newName;
                this.type = "EditStylePropertyName";
                this._oldName = this._mappedProperty.appliedProperty.name;
            }
            EditStylePropertyName.prototype.description = function () {
                return this.type + " " + this._oldName + "=" + this._newName + " chainingid=" + this.chainingUid;
            };
            EditStylePropertyName.prototype.performUndo = function () {
                this._mappedProperty.setName(this._oldName);
                this._styleUtilities.stylechange([
                    {
                        event: "updateProperty",
                        uid: this._mappedProperty.appliedProperty.uid,
                        obj: this._mappedProperty.appliedProperty,
                        "select": true
                    }
                ]);
                return true;
            };
            EditStylePropertyName.prototype.performEdit = function (isRedo) {
                var isSuccess = this._mappedProperty.setName(this._newName);
                if(isSuccess) {
                    this.result = this._mappedProperty.appliedProperty;
                    if(isRedo) {
                        this._styleUtilities.stylechange([
                            {
                                event: "updateProperty",
                                uid: this._mappedProperty.appliedProperty.uid,
                                obj: this._mappedProperty.appliedProperty,
                                "select": true
                            }
                        ]);
                    }
                }
                return isSuccess;
            };
            return EditStylePropertyName;
        })();
        RemoteDom.EditStylePropertyName = EditStylePropertyName;        
        var EditStylePropertyRemove = (function () {
            function EditStylePropertyRemove(_styleUtilities, _mappedProperty) {
                this._styleUtilities = _styleUtilities;
                this._mappedProperty = _mappedProperty;
                this.type = "EditStylePropertyRemove";
                this._mappedRule = this._mappedProperty.mappedRule;
                var appliedProperty = this._mappedProperty.appliedProperty;
                this._oldName = appliedProperty.name;
                this._oldValue = appliedProperty.value;
                this._oldIsImportant = appliedProperty.isImportant;
                this._oldEnabled = appliedProperty.isEnabled;
            }
            EditStylePropertyRemove.prototype.description = function () {
                return this.type + " " + this._oldName + " chainingid=" + this.chainingUid;
            };
            EditStylePropertyRemove.prototype.performUndo = function () {
                this._mappedRule.propertyAdd(this._oldName, this._oldValue, this._oldIsImportant, this._oldEnabled, this._mappedProperty, this._oldBeforeUid);
                this._styleUtilities.stylechange([
                    {
                        event: "addProperty",
                        uid: this._mappedRule.appliedRule.uid,
                        obj: this._mappedProperty.appliedProperty,
                        beforeUid: this._oldBeforeUid,
                        "select": true
                    }
                ]);
                return true;
            };
            EditStylePropertyRemove.prototype.performEdit = function (isRedo) {
                var _this = this;
                if(!isRedo) {
                    var found = false;
                    this._mappedRule.forEachProperty(function (mappedProperty) {
                        if(found) {
                            _this._oldBeforeUid = mappedProperty.appliedProperty.uid;
                            return true;
                        } else if(mappedProperty === _this._mappedProperty) {
                            found = true;
                        }
                    });
                }
                var isSuccess = this._mappedRule.propertyRemove(this._mappedProperty);
                if(isSuccess && isRedo) {
                    this._styleUtilities.stylechange([
                        {
                            event: "removeProperty",
                            uid: this._mappedProperty.appliedProperty.uid,
                            "select": true
                        }
                    ]);
                }
                return isSuccess;
            };
            return EditStylePropertyRemove;
        })();
        RemoteDom.EditStylePropertyRemove = EditStylePropertyRemove;        
        var EditStyleRuleAdd = (function () {
            function EditStyleRuleAdd(_styleUtilities, _selector, _newName, _newValue, _newIsImportant) {
                this._styleUtilities = _styleUtilities;
                this._selector = _selector;
                this._newName = _newName;
                this._newValue = _newValue;
                this._newIsImportant = _newIsImportant;
                this.type = "EditStyleRuleAdd";
            }
            EditStyleRuleAdd.prototype.description = function () {
                return this.type;
            };
            EditStyleRuleAdd.prototype.performEdit = function (isRedo) {
                if(!isRedo) {
                    this._mappedRule = this._styleUtilities.addNewRule(this._selector);
                }
                if(this._mappedRule) {
                    this._mappedProperty = this._mappedRule.propertyAdd(this._newName, this._newValue, this._newIsImportant, true, this._mappedProperty);
                    if(isRedo) {
                        this._styleUtilities.stylechange();
                    }
                    this.result = this._mappedRule.appliedRule;
                    return true;
                }
                return false;
            };
            EditStyleRuleAdd.prototype.performUndo = function () {
                this._mappedRule.RemoveAllProperties();
                this._styleUtilities.stylechange();
                return true;
            };
            return EditStyleRuleAdd;
        })();
        RemoteDom.EditStyleRuleAdd = EditStyleRuleAdd;        
        var EditStyleRuleSelector = (function () {
            function EditStyleRuleSelector(_styleUtilities, _oldMappedRule, _newSelector) {
                this._styleUtilities = _styleUtilities;
                this._oldMappedRule = _oldMappedRule;
                this._newSelector = _newSelector;
                var _this = this;
                this.type = "EditStyleRuleSelector";
                this._oldSelector = this._oldMappedRule.appliedRule.selector;
                this._oldProperties = [];
                this._oldMappedRule.forEachProperty(function (mappedProperty) {
                    _this._oldProperties.push(mappedProperty);
                });
            }
            EditStyleRuleSelector.prototype.description = function () {
                return this.type;
            };
            EditStyleRuleSelector.prototype.performEdit = function (isRedo) {
                if(!isRedo) {
                    this._newMappedRule = this._styleUtilities.addNewRule(this._newSelector);
                }
                if(this._newMappedRule && this._newMappedRule.movePropertiesFromRule(this._oldMappedRule)) {
                    if(isRedo) {
                        this._styleUtilities.stylechange();
                    }
                    this.result = this._newMappedRule.appliedRule;
                    return true;
                }
                return false;
            };
            EditStyleRuleSelector.prototype.performUndo = function () {
                if(this._oldMappedRule.movePropertiesFromRule(this._newMappedRule)) {
                    this._styleUtilities.stylechange();
                    return true;
                }
                return false;
            };
            return EditStyleRuleSelector;
        })();
        RemoteDom.EditStyleRuleSelector = EditStyleRuleSelector;        
        var EditStylePropertyAdd = (function () {
            function EditStylePropertyAdd(_styleUtilities, _mappedRule, _newName, _newValue, _newIsImportant, _beforeUid) {
                this._styleUtilities = _styleUtilities;
                this._mappedRule = _mappedRule;
                this._newName = _newName;
                this._newValue = _newValue;
                this._newIsImportant = _newIsImportant;
                this._beforeUid = _beforeUid;
                this.type = "EditStylePropertyAdd";
            }
            EditStylePropertyAdd.prototype.description = function () {
                return this.type;
            };
            EditStylePropertyAdd.prototype.performEdit = function (isRedo) {
                this._mappedProperty = this._mappedRule.propertyAdd(this._newName, this._newValue, this._newIsImportant, true, this._mappedProperty, this._beforeUid);
                if(this._mappedProperty) {
                    if(isRedo) {
                        this._styleUtilities.stylechange([
                            {
                                event: "addProperty",
                                uid: this._mappedRule.appliedRule.uid,
                                obj: this._mappedProperty.appliedProperty,
                                "select": true,
                                beforeUid: this._beforeUid
                            }
                        ]);
                    } else {
                        this._mappedProperty.appliedProperty.isApplied = true;
                    }
                    this.result = this._mappedProperty.appliedProperty;
                    return true;
                }
                return false;
            };
            EditStylePropertyAdd.prototype.performUndo = function () {
                this._mappedRule.propertyRemove(this._mappedProperty);
                this._styleUtilities.stylechange([
                    {
                        event: "removeProperty",
                        uid: this._mappedProperty.appliedProperty.uid,
                        "select": true
                    }
                ]);
                return true;
            };
            return EditStylePropertyAdd;
        })();
        RemoteDom.EditStylePropertyAdd = EditStylePropertyAdd;        
        var ReparentEdit = (function () {
            function ReparentEdit(_moveThisNode, _byThisNode, _reparentAction) {
                this._moveThisNode = _moveThisNode;
                this._byThisNode = _byThisNode;
                this._reparentAction = _reparentAction;
                this.type = "reparent";
                this._originalParent = this._moveThisNode.parentNode;
                this._originalNextSibling = this._moveThisNode.nextSibling;
            }
            ReparentEdit.prototype.description = function () {
                return this.type;
            };
            ReparentEdit.prototype.performEdit = function () {
                if(!this._moveThisNode || !this._moveThisNode.parentNode || !this._byThisNode || !this._byThisNode.parentNode) {
                    return false;
                }
                if(!this._moveThisNode.ownerDocument || !this._byThisNode.ownerDocument || this._moveThisNode.ownerDocument !== this._byThisNode.ownerDocument) {
                    return false;
                }
                if(this._reparentAction === 'first child') {
                    this._byThisNode.insertBefore(this._moveThisNode, this._byThisNode.firstChild);
                } else if(this._reparentAction === 'last child') {
                    this._byThisNode.appendChild(this._moveThisNode);
                } else if(this._reparentAction === 'before sibling') {
                    this._byThisNode.parentNode.insertBefore(this._moveThisNode, this._byThisNode);
                } else if(this._reparentAction === 'after sibling') {
                    this._byThisNode.parentNode.insertBefore(this._moveThisNode, this._byThisNode.nextSibling);
                }
                return true;
            };
            ReparentEdit.prototype.performUndo = function () {
                if(!this._moveThisNode || !this._moveThisNode.parentNode || !this._originalParent) {
                    return false;
                }
                if(!this._moveThisNode.ownerDocument || !this._originalParent.ownerDocument || this._moveThisNode.ownerDocument !== this._originalParent.ownerDocument) {
                    return false;
                }
                if(this._originalNextSibling) {
                    this._originalParent.insertBefore(this._moveThisNode, this._originalNextSibling);
                } else {
                    this._originalParent.appendChild(this._moveThisNode);
                }
                return true;
            };
            return ReparentEdit;
        })();
        RemoteDom.ReparentEdit = ReparentEdit;        
        var DeleteElement = (function () {
            function DeleteElement(_element, _isStyle) {
                this._element = _element;
                this._isStyle = _isStyle;
                this.type = "DeleteElement";
            }
            DeleteElement.prototype.description = function () {
                return this.type;
            };
            DeleteElement.prototype.performUndo = function () {
                if(this._isStyle) {
                    this._element.innerHTML = this._oldStyle;
                    return true;
                } else {
                    if(this._nextSibling) {
                        this._oldParent.insertBefore(this._element, this._nextSibling);
                    } else {
                        this._oldParent.appendChild(this._element);
                    }
                    return true;
                }
            };
            DeleteElement.prototype.performEdit = function () {
                if(this._isStyle) {
                    this._oldStyle = this._element.innerHTML;
                    this._element.innerHTML = "";
                    return true;
                } else {
                    this._nextSibling = (this._element.nextElementSibling ? this._element.nextElementSibling : this._element.nextSibling);
                    this._oldParent = this._element.parentNode;
                    this._element.parentNode.removeChild(this._element);
                    if(Common.RemoteHelpers.getDocumentMode() >= 9) {
                        this._element.parentNode = null;
                    }
                    return true;
                }
            };
            return DeleteElement;
        })();
        RemoteDom.DeleteElement = DeleteElement;        
        var AddElement = (function () {
            function AddElement(_element, _beforeElement, _htmlText) {
                this._element = _element;
                this._beforeElement = _beforeElement;
                this._htmlText = _htmlText;
                this._newElements = [];
                this.type = "AddElement";
            }
            AddElement.prototype.description = function () {
                return this.type;
            };
            AddElement.prototype.performUndo = function () {
                for(var i = 0; i < this._newElements.length; i++) {
                    this._element.removeChild(this._newElements[i]);
                }
                return true;
            };
            AddElement.prototype.performEdit = function () {
                this._newElements = AddElement.createElements(this._element.ownerDocument, this._htmlText);
                for(var i = 0; i < this._newElements.length; i++) {
                    if(!this._beforeElement) {
                        this._element.appendChild(this._newElements[i]);
                    } else {
                        this._element.insertBefore(this._newElements[i], this._beforeElement);
                    }
                }
                return true;
            };
            AddElement.createElements = function createElements(document, htmlText) {
                var div = document.createElement('div');
                var view = Common.RemoteHelpers.getDefaultView(document);
                if(view.WinJS) {
                    view.WinJS.Utilities.setInnerHTMLUnsafe(div, htmlText);
                } else {
                    div.innerHTML = htmlText;
                }
                var newElements = [];
                for(var i = 0; i < div.childNodes.length; i++) {
                    var element = div.childNodes.item(i);
                    newElements.push(element);
                }
                return newElements;
            };
            return AddElement;
        })();
        RemoteDom.AddElement = AddElement;        
        var ReplaceElement = (function () {
            function ReplaceElement(_element, _htmlText) {
                this._element = _element;
                this._htmlText = _htmlText;
                this._newElements = [];
                this.type = "ReplaceElement";
                this._parentElement = (_element).parentElement || _element.parentNode;
                this._nextSibling = (this._element).nextElementSibling || this._element.nextSibling;
            }
            ReplaceElement.prototype.description = function () {
                return this.type;
            };
            ReplaceElement.prototype.performUndo = function () {
                for(var i = 0; i < this._newElements.length; i++) {
                    this._parentElement.removeChild(this._newElements[i]);
                }
                if(this._nextSibling) {
                    this._parentElement.insertBefore(this._element, this._nextSibling);
                } else {
                    this._parentElement.appendChild(this._element);
                }
                return true;
            };
            ReplaceElement.prototype.performEdit = function () {
                this._newElements = AddElement.createElements(this._parentElement.ownerDocument, this._htmlText);
                var fragment = this._parentElement.ownerDocument.createDocumentFragment();
                for(var i = 0; i < this._newElements.length; i++) {
                    fragment.appendChild(this._newElements[i]);
                }
                if(this._nextSibling) {
                    this._parentElement.insertBefore(fragment, this._nextSibling);
                } else {
                    this._parentElement.appendChild(fragment);
                }
                this._parentElement.removeChild(this._element);
                return true;
            };
            return ReplaceElement;
        })();
        RemoteDom.ReplaceElement = ReplaceElement;        
    })(F12.RemoteDom || (F12.RemoteDom = {}));
    var RemoteDom = F12.RemoteDom;
})(F12 || (F12 = {}));
//@ sourceMappingURL=remoteEdit.js.map

// SIG // Begin signature block
// SIG // MIIaowYJKoZIhvcNAQcCoIIalDCCGpACAQExCzAJBgUr
// SIG // DgMCGgUAMGcGCisGAQQBgjcCAQSgWTBXMDIGCisGAQQB
// SIG // gjcCAR4wJAIBAQQQEODJBs441BGiowAQS9NQkAIBAAIB
// SIG // AAIBAAIBAAIBADAhMAkGBSsOAwIaBQAEFBq3HIuczP2d
// SIG // /govjRCI1K/yf+mXoIIVgjCCBMMwggOroAMCAQICEzMA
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
// SIG // L54/LlUWa8kTo/0xggSNMIIEiQIBATCBkDB5MQswCQYD
// SIG // VQQGEwJVUzETMBEGA1UECBMKV2FzaGluZ3RvbjEQMA4G
// SIG // A1UEBxMHUmVkbW9uZDEeMBwGA1UEChMVTWljcm9zb2Z0
// SIG // IENvcnBvcmF0aW9uMSMwIQYDVQQDExpNaWNyb3NvZnQg
// SIG // Q29kZSBTaWduaW5nIFBDQQITMwAAALARrwqL0Duf3QAB
// SIG // AAAAsDAJBgUrDgMCGgUAoIGmMBkGCSqGSIb3DQEJAzEM
// SIG // BgorBgEEAYI3AgEEMBwGCisGAQQBgjcCAQsxDjAMBgor
// SIG // BgEEAYI3AgEVMCMGCSqGSIb3DQEJBDEWBBSN/wVQM9vn
// SIG // Dg3R1mBP9FesZuXAxzBGBgorBgEEAYI3AgEMMTgwNqAc
// SIG // gBoAcgBlAG0AbwB0AGUARQBkAGkAdAAuAGoAc6EWgBRo
// SIG // dHRwOi8vbWljcm9zb2Z0LmNvbTANBgkqhkiG9w0BAQEF
// SIG // AASCAQBfhrUR/9Ir4h5WaAVt/dD2Ou3ejqoA/YZ68n67
// SIG // xtaF7E8+N21e8DXUDji4qSssixxUdS0KilGFKRA6fNfJ
// SIG // 15JIlCi+okHUFtd6iEc56kDdHFXbL0PJuP5Vta+PIvKw
// SIG // UnkyEDMHVNm2Ia18yckDs4A+e/akd8nmwHCIVEo/vZrM
// SIG // cON2mAhpha3kzXBtzeg2U32CNp6hJRXVlOKQB3CniUZu
// SIG // 4hTfPx42hiVS/hq++recUXt42dY3E5GVmtO2nISksK7+
// SIG // bNrNiJDZLiKJPNZ3qKzLeNCS8okZrwY4DspgmdcygPa7
// SIG // VLirnAE/oOpCiLBzHI9OAOc+yPSHrDdl57lpaOyYoYIC
// SIG // KDCCAiQGCSqGSIb3DQEJBjGCAhUwggIRAgEBMIGOMHcx
// SIG // CzAJBgNVBAYTAlVTMRMwEQYDVQQIEwpXYXNoaW5ndG9u
// SIG // MRAwDgYDVQQHEwdSZWRtb25kMR4wHAYDVQQKExVNaWNy
// SIG // b3NvZnQgQ29ycG9yYXRpb24xITAfBgNVBAMTGE1pY3Jv
// SIG // c29mdCBUaW1lLVN0YW1wIFBDQQITMwAAACs5MkjBsslI
// SIG // 8wAAAAAAKzAJBgUrDgMCGgUAoF0wGAYJKoZIhvcNAQkD
// SIG // MQsGCSqGSIb3DQEHATAcBgkqhkiG9w0BCQUxDxcNMTMx
// SIG // MDA1MDg1MTI5WjAjBgkqhkiG9w0BCQQxFgQU0QESTLNC
// SIG // 5aP1O85co5njNE5vY64wDQYJKoZIhvcNAQEFBQAEggEA
// SIG // j9TiBUhgWqIE/maIG2VBC17Bgtmj6vwSKPz4flEzZbzL
// SIG // RmXHsXorZHFn9CJuKnzQ+u1JLtkUqexHYCFMDLymdX23
// SIG // yr9ZK6aszuThZIMTecTo8fWKvT7ZBEec07/q96gJHaWq
// SIG // l3BqS494V4BnXpowbrYbF4Uzi77H93zaKZTXnRmaW+VK
// SIG // BfKjKftyGiHcVJNQzPozJyLM3WP84MQrXQlleCGJTfhO
// SIG // 4ToxcqcR/dkd6viH5d7QdRzrCUp+l0oYWc4zIWsI9nuM
// SIG // nlEvmeVygyQ878/zo+TJvcrq3Gv5T3eFOxamb/W5D3L7
// SIG // 2krnG6vmqBvio/MPBr4rDlgWqQNJQS9k5g==
// SIG // End signature block
