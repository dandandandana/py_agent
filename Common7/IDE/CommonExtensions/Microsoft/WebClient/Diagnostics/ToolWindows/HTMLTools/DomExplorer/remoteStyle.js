var __extends = this.__extends || function (d, b) {
    function __() { this.constructor = d; }
    __.prototype = b.prototype;
    d.prototype = new __();
};
var F12;
(function (F12) {
    (function (RemoteDom) {
        var AppliedStyleRule = (function () {
            function AppliedStyleRule(targetElement, cachedStyle) {
                this.properties = [];
                this.uid = cachedStyle.uid;
                this.isInlined = targetElement.style === cachedStyle.style;
                var cssRule = cachedStyle.rule;
                this.selector = cssRule ? cssRule.selectorText : undefined;
                this.parent = this.computeParentMediaRule(cssRule);
                this.declarationLocation = cachedStyle.source;
                if(cssRule && cssRule.parentStyleSheet) {
                    this.styleHref = cssRule.parentStyleSheet.href;
                }
            }
            AppliedStyleRule.prototype.setIsInheritedAndTarget = function (isInherited, messageHandlers, targetElement) {
                this.isInherited = isInherited;
                this.target = new AppliedStyleTarget(this.isInherited ? messageHandlers.getElementUid(targetElement) : this.uid, targetElement);
            };
            AppliedStyleRule.prototype.computeParentMediaRule = function (ruleApplied) {
                var parentRule = null;
                if(ruleApplied) {
                    var mediaParentRule = ruleApplied.parentRule;
                    if(mediaParentRule && mediaParentRule.media) {
                        parentRule = "@media " + mediaParentRule.media.mediaText;
                    } else if(ruleApplied.parentStyleSheet) {
                        var linkElement = ruleApplied.parentStyleSheet.owningElement;
                        if(linkElement.tagName === "LINK" && linkElement.media) {
                            parentRule = "media " + linkElement.media;
                        }
                    }
                }
                return parentRule;
            };
            AppliedStyleRule.prototype.addProperty = function (property, position) {
                this.properties.splice(position, 0, property);
            };
            AppliedStyleRule.prototype.removeProperty = function (property) {
                for(var i = 0; i < this.properties.length; i++) {
                    if(this.properties[i] === property) {
                        this.properties.splice(i, 1);
                        return;
                    }
                }
            };
            AppliedStyleRule.prototype.clearProperties = function () {
                this.properties = [];
            };
            AppliedStyleRule.prototype.forEachProperty = function (func) {
                for(var i = 0; i < this.properties.length; i++) {
                    func(this.properties[i]);
                }
            };
            return AppliedStyleRule;
        })();
        RemoteDom.AppliedStyleRule = AppliedStyleRule;        
        var AppliedStyleTarget = (function () {
            function AppliedStyleTarget(uid, element) {
                this.uid = uid;
                this.tagName = element.tagName.toLowerCase();
            }
            return AppliedStyleTarget;
        })();
        RemoteDom.AppliedStyleTarget = AppliedStyleTarget;        
        var AppliedStyleProperty = (function () {
            function AppliedStyleProperty(name, value, isImportant, isEnabled, status) {
                this.name = name;
                this.value = value;
                this.isImportant = isImportant;
                this.isEnabled = isEnabled;
                this.status = status;
                this.longhand = [];
                this.isApplied = true;
                this.uid = remoteHelpers.getUid();
            }
            AppliedStyleProperty.prototype.addLonghandProperty = function (property, position) {
                this.longhand.splice(position, 0, property);
            };
            AppliedStyleProperty.prototype.clearLonghandProperties = function () {
                this.longhand = [];
            };
            return AppliedStyleProperty;
        })();
        RemoteDom.AppliedStyleProperty = AppliedStyleProperty;        
        var MappedStylePropertyCollection = (function () {
            function MappedStylePropertyCollection() {
                this._mappedProperties = [];
            }
            Object.defineProperty(MappedStylePropertyCollection.prototype, "propertyNames", {
                get: function () {
                    var names = "";
                    this._mappedProperties.forEach(function (mappedProperty) {
                        names += "." + mappedProperty.appliedProperty.name;
                    });
                    return names;
                },
                enumerable: true,
                configurable: true
            });
            MappedStylePropertyCollection.prototype.addProperty = function (mappedProperty, position) {
                if (typeof position === "undefined") { position = -1; }
                if(position < 0 || position >= this._mappedProperties.length) {
                    this._mappedProperties.push(mappedProperty);
                    this._mappedProperties.length - 1;
                    position = this._mappedProperties.length;
                } else {
                    this._mappedProperties.splice(position, 0, mappedProperty);
                }
                this.addAppliedProperty(mappedProperty.appliedProperty, position);
            };
            Object.defineProperty(MappedStylePropertyCollection.prototype, "isEmpty", {
                get: function () {
                    return !this._mappedProperties.length;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(MappedStylePropertyCollection.prototype, "hasAppliedProperties", {
                get: function () {
                    for(var i = 0; i < this._mappedProperties.length; i++) {
                        if(this._mappedProperties[i].appliedProperty.isApplied) {
                            return true;
                        }
                    }
                    return false;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(MappedStylePropertyCollection.prototype, "length", {
                get: function () {
                    return this._mappedProperties.length;
                },
                enumerable: true,
                configurable: true
            });
            MappedStylePropertyCollection.prototype.addAppliedProperty = function (appliedProperty, position) {
            };
            MappedStylePropertyCollection.prototype.removeProperty = function (removeMappedProperty) {
                for(var i = 0; i < this._mappedProperties.length; i++) {
                    var mappedProperty = this._mappedProperties[i];
                    if(mappedProperty === removeMappedProperty) {
                        this._mappedProperties.splice(i, 1);
                        this.removeAppliedProperty(mappedProperty.appliedProperty);
                    }
                }
            };
            MappedStylePropertyCollection.prototype.removeAppliedProperty = function (appliedProperty) {
            };
            MappedStylePropertyCollection.prototype.forEachProperty = function (func) {
                for(var i = 0; i < this._mappedProperties.length; i++) {
                    if(func(this._mappedProperties[i], i)) {
                        return i;
                    }
                }
                return -1;
            };
            MappedStylePropertyCollection.prototype.clearProperties = function () {
                this._mappedProperties = [];
                this.clearAppliedProperties();
            };
            MappedStylePropertyCollection.prototype.clearAppliedProperties = function () {
            };
            MappedStylePropertyCollection.prototype.lookupMappedProperty = function (matches) {
                for(var i = 0; i < this._mappedProperties.length; i++) {
                    var mappedProperty = this._mappedProperties[i];
                    var matched = matches(mappedProperty);
                    if(matched) {
                        return matched;
                    }
                }
            };
            MappedStylePropertyCollection.prototype.lookupMappedPropertyPosition = function (mappedProperty) {
                for(var i = 0; i < this._mappedProperties.length; i++) {
                    if(mappedProperty === this._mappedProperties[i]) {
                        return i;
                    }
                }
                return -1;
            };
            return MappedStylePropertyCollection;
        })();
        RemoteDom.MappedStylePropertyCollection = MappedStylePropertyCollection;        
        var MappedStyleProperty = (function (_super) {
            __extends(MappedStyleProperty, _super);
            function MappedStyleProperty(appliedProperty, mappedRule, diagProperty) {
                        _super.call(this);
                this.appliedProperty = appliedProperty;
                this.mappedRule = mappedRule;
                this.diagProperty = diagProperty;
            }
            MappedStyleProperty.prototype.setEnabled = function (isEnabled) {
                this.forEachProperty(function (mappedProperty) {
                    mappedProperty.setEnabled(isEnabled);
                });
                this.diagProperty.enabled = isEnabled;
                this.appliedProperty.isEnabled = isEnabled;
            };
            MappedStyleProperty.prototype.setValue = function (value, isImportant, wasEnabledOrInvalid) {
                var _this = this;
                var oldValue = this.appliedProperty.value;
                var oldImportant = this.appliedProperty.isImportant;
                var setFunc = function () {
                    _this.appliedProperty.value = value;
                    _this.appliedProperty.isImportant = isImportant;
                };
                var resetFunc = function () {
                    _this.appliedProperty.value = oldValue;
                    _this.appliedProperty.isImportant = oldImportant;
                };
                var succeeded = this.mappedRule.commitChanges(setFunc, resetFunc, this.mappedRule.lookupMappedPropertyPosition(this));
                if(succeeded) {
                    this.diagProperty.enabled = !this.diagProperty.isEmptyInvalid && wasEnabledOrInvalid && this.diagProperty.isValid;
                    this.appliedProperty.isEnabled = this.diagProperty.enabled;
                }
                return succeeded;
            };
            MappedStyleProperty.prototype.setName = function (name) {
                var _this = this;
                var oldName = this.appliedProperty.name;
                var setFunc = function () {
                    _this.appliedProperty.name = name;
                };
                var resetFunc = function () {
                    _this.appliedProperty.name = oldName;
                };
                var succeeded = this.mappedRule.commitChanges(setFunc, resetFunc, this.mappedRule.lookupMappedPropertyPosition(this));
                if(succeeded) {
                    this.mappedRule.setAppliedState(this);
                }
                return succeeded;
            };
            MappedStyleProperty.prototype.addAppliedProperty = function (appliedProperty, position) {
                this.appliedProperty.addLonghandProperty(appliedProperty, position);
            };
            MappedStyleProperty.prototype.clearAppliedProperties = function () {
                this.appliedProperty.clearLonghandProperties();
            };
            return MappedStyleProperty;
        })(MappedStylePropertyCollection);
        RemoteDom.MappedStyleProperty = MappedStyleProperty;        
        var StylePropertyMap = (function () {
            function StylePropertyMap() {
                this._properties = {
                };
            }
            StylePropertyMap.prototype.add = function (uid, property) {
                this._properties[uid] = property;
            };
            StylePropertyMap.prototype.remove = function (uid) {
                delete this._properties[uid];
            };
            StylePropertyMap.prototype.lookupByUid = function (uid) {
                return this._properties[uid];
            };
            StylePropertyMap.prototype.clear = function () {
                this._properties = {
                };
            };
            StylePropertyMap.prototype.forEach = function (func) {
                for(var uid in this._properties) {
                    func(this._properties[uid]);
                }
            };
            return StylePropertyMap;
        })();
        RemoteDom.StylePropertyMap = StylePropertyMap;        
        var MappedStyleRule = (function (_super) {
            __extends(MappedStyleRule, _super);
            function MappedStyleRule(_styleUtilities, appliedRule, cachedStyle) {
                        _super.call(this);
                this._styleUtilities = _styleUtilities;
                this.appliedRule = appliedRule;
                this.cachedStyle = cachedStyle;
            }
            MappedStyleRule.prototype.addAppliedProperty = function (appliedProperty, position) {
                this.appliedRule.addProperty(appliedProperty, position);
            };
            MappedStyleRule.prototype.removeAppliedProperty = function (appliedProperty) {
                this.appliedRule.removeProperty(appliedProperty);
            };
            MappedStyleRule.prototype.clearAppliedProperties = function () {
                this.appliedRule.clearProperties();
            };
            MappedStyleRule.prototype.lookupActiveMappedProperty = function (propertyName) {
                return this.lookupMappedProperty(function (mappedProperty) {
                    if(mappedProperty.diagProperty.enabled && mappedProperty.diagProperty.activeInBlock && mappedProperty.appliedProperty.name === propertyName) {
                        return mappedProperty;
                    }
                    return mappedProperty.lookupMappedProperty(function (mappedProperty) {
                        if(mappedProperty.diagProperty.enabled && mappedProperty.diagProperty.activeInBlock && mappedProperty.appliedProperty.name === propertyName) {
                            return mappedProperty;
                        }
                    });
                });
            };
            MappedStyleRule.prototype.setAppliedState = function (mappedProperty) {
                mappedProperty.appliedProperty.isApplied = this._styleUtilities.getAppliedState(mappedProperty);
            };
            MappedStyleRule.prototype.propertyAdd = function (name, value, isImportant, isEnabled, mappedProperty, beforeUid) {
                var _this = this;
                var appliedProperty;
                if(mappedProperty) {
                    appliedProperty = mappedProperty.appliedProperty;
                    appliedProperty.name = name;
                    appliedProperty.value = value;
                    appliedProperty.isImportant = isImportant;
                    appliedProperty.isEnabled = isEnabled;
                    mappedProperty.diagProperty = null;
                    mappedProperty.mappedRule = this;
                } else {
                    appliedProperty = new AppliedStyleProperty(name, value, isImportant, isEnabled, "Valid");
                    mappedProperty = new MappedStyleProperty(appliedProperty, this, null);
                }
                var beforeProperty = beforeUid ? this.lookupMappedProperty(function (afterProperty) {
                    if(afterProperty.appliedProperty.uid === beforeUid) {
                        return afterProperty;
                    }
                }) : null;
                var position = beforeProperty ? this.lookupMappedPropertyPosition(beforeProperty) : this.length;
                var setFunc = function () {
                    _this.addProperty(mappedProperty, position);
                };
                var resetFunc = function () {
                    _this.removeProperty(mappedProperty);
                };
                if(this.commitChanges(setFunc, resetFunc, position)) {
                    this._styleUtilities.mapProperty(mappedProperty);
                    this.setAppliedState(mappedProperty);
                    return mappedProperty;
                }
            };
            MappedStyleRule.prototype.propertyRemove = function (mappedProperty) {
                var _this = this;
                var position = this.lookupMappedPropertyPosition(mappedProperty);
                var setFunc = function () {
                    _this.removeProperty(mappedProperty);
                };
                var resetFunc = function () {
                    _this.addProperty(mappedProperty, position);
                };
                if(this.commitChanges(setFunc, resetFunc)) {
                    this._styleUtilities.unmapProperty(mappedProperty);
                    return true;
                }
                return false;
            };
            MappedStyleRule.prototype.RemoveAllProperties = function () {
                var _this = this;
                var properties = [];
                this.forEachProperty(function (mappedProperty) {
                    properties.push(mappedProperty);
                });
                var setFunc = function () {
                    _this.clearProperties();
                };
                var resetFunc = function () {
                    properties.forEach(function (mappedProperty) {
                        _this.addProperty(mappedProperty);
                    });
                };
                return this.commitChanges(setFunc, resetFunc);
            };
            MappedStyleRule.prototype.movePropertiesFromRule = function (otherRule) {
                var _this = this;
                var setFunc = function () {
                    otherRule.forEachProperty(function (mappedProperty) {
                        _this.addProperty(mappedProperty);
                        mappedProperty.mappedRule = _this;
                    });
                };
                var resetFunc = function () {
                    otherRule.forEachProperty(function (mappedProperty) {
                        _this.removeProperty(mappedProperty);
                        mappedProperty.mappedRule = otherRule;
                    });
                };
                return this.commitChanges(setFunc, resetFunc) && otherRule.RemoveAllProperties();
            };
            MappedStyleRule.prototype.reconcileProperty = function (updateApplied, mappedProperty, diagProperty) {
                var _this = this;
                var appliedProperty = mappedProperty.appliedProperty;
                mappedProperty.diagProperty = diagProperty;
                var changed = false;
                try  {
                    var wasEnabled = appliedProperty.isEnabled;
                    if(diagProperty.isValid) {
                        appliedProperty.isEnabled = diagProperty.enabled = appliedProperty.isEnabled || appliedProperty.status !== "Valid";
                    } else {
                        appliedProperty.isEnabled = false;
                    }
                    if(wasEnabled !== appliedProperty.isEnabled) {
                        changed = true;
                    }
                    if(updateApplied) {
                        if(appliedProperty.name !== diagProperty.propertyName || appliedProperty.value !== diagProperty.value || appliedProperty.status !== diagProperty.status || appliedProperty.isImportant !== diagProperty.important) {
                            changed = true;
                            appliedProperty.name = diagProperty.propertyName;
                            appliedProperty.value = diagProperty.value;
                            appliedProperty.status = diagProperty.status;
                            appliedProperty.isImportant = diagProperty.important;
                        }
                        var subPropertyNames = mappedProperty.propertyNames;
                        if(subPropertyNames.length && subPropertyNames === diagProperty.longhandNames) {
                            mappedProperty.forEachProperty(function (mappedLonghand, index) {
                                var longhandDiag = diagProperty.longhands[index];
                                var longhandApplied = mappedLonghand.appliedProperty;
                                mappedLonghand.diagProperty = diagProperty.longhands[index];
                                longhandApplied.value = longhandDiag.value;
                                longhandApplied.isImportant = longhandDiag.important;
                                longhandApplied.isEnabled = longhandDiag.enabled;
                            });
                        } else {
                            mappedProperty.forEachProperty(function (mappedSubProperty) {
                                _this._styleUtilities.unmapProperty(mappedSubProperty);
                            });
                            mappedProperty.clearProperties();
                            appliedProperty.longhand = [];
                            if(diagProperty.isShorthand) {
                                for(var i = 0; i < diagProperty.longhands.length; i++) {
                                    var diagLonghand = diagProperty.longhands[i];
                                    try  {
                                        var appliedLonghand = new AppliedStyleProperty(diagLonghand.propertyName, diagLonghand.value, diagLonghand.important, diagLonghand.enabled, diagLonghand.status);
                                        var mappedLonghand = new MappedStyleProperty(appliedLonghand, this, diagLonghand);
                                        mappedProperty.addProperty(mappedLonghand);
                                        this._styleUtilities.mapProperty(mappedLonghand);
                                    } catch (ex) {
                                        Common.RemoteHelpers.encounteredException(ex);
                                    }
                                }
                            }
                        }
                    } else {
                        mappedProperty.forEachProperty(function (mappedLonghand, index) {
                            mappedLonghand.diagProperty = diagProperty.longhands[index];
                        });
                    }
                } catch (ex) {
                    Common.RemoteHelpers.encounteredException(ex);
                }
                return changed;
            };
            Object.defineProperty(MappedStyleRule.prototype, "cssText", {
                get: function () {
                    var text = "";
                    this.forEachProperty(function (mappedProperty) {
                        var appliedProperty = mappedProperty.appliedProperty;
                        text += MappedStyleRule.preparePropertyName(appliedProperty.name) + ": ";
                        text += MappedStyleRule.preparePropertyValue(appliedProperty.value + (appliedProperty.isImportant ? " !important" : "")) + "; ";
                    });
                    return text;
                },
                enumerable: true,
                configurable: true
            });
            MappedStyleRule.prototype.commitChanges = function (setFunc, resetFunc, index) {
                if (typeof index === "undefined") { index = -1; }
                var _this = this;
                var oldLength = this.length;
                setFunc();
                var expectedLength = this.length;
                var isRemove = oldLength > expectedLength;
                if(!this.cachedStyle.update(this.cssText)) {
                    resetFunc();
                    return false;
                }
                var propertyList = this.cachedStyle.propertyList;
                var updateSucceeded = propertyList.length === expectedLength;
                if(!updateSucceeded) {
                    resetFunc();
                    this.cachedStyle.update(this.cssText);
                    propertyList = this.cachedStyle.propertyList;
                }
                this.forEachProperty(function (mappedProperty, nextIndex) {
                    var diagProperty = propertyList[nextIndex];
                    var needAppliedUpdate = updateSucceeded && !isRemove && (index < 0 || nextIndex === index);
                    _this.reconcileProperty(needAppliedUpdate, mappedProperty, diagProperty);
                });
                this._lastCssText = this.cachedStyle.style.cssText;
                this._lastPropertyNames = this.cachedStyle.propertyNames;
                return updateSucceeded;
            };
            MappedStyleRule.prototype.refresh = function () {
                var _this = this;
                var changes = [];
                if(this._lastCssText !== this.cachedStyle.style.cssText) {
                    var propertyList = this.cachedStyle.propertyList;
                    if(this._lastPropertyNames === this.cachedStyle.propertyNames) {
                        this.forEachProperty(function (mappedProperty, index) {
                            if(_this.reconcileProperty(true, mappedProperty, propertyList[index])) {
                                changes.push({
                                    event: "updateProperty",
                                    uid: mappedProperty.appliedProperty.uid,
                                    obj: mappedProperty.appliedProperty,
                                    "select": false
                                });
                            }
                        });
                    } else {
                        var listCopy = [];
                        this.forEachProperty(function (mappedProperty, index) {
                            listCopy.push(mappedProperty);
                        });
                        propertyList.forEach(function (diagProperty) {
                            for(var i = 0; i < listCopy.length; i++) {
                                var mappedProperty = listCopy[i];
                                if(mappedProperty.diagProperty.propertyName === diagProperty.propertyName) {
                                    listCopy.splice(i, 1);
                                    if(_this.reconcileProperty(true, mappedProperty, diagProperty)) {
                                        changes.push({
                                            event: "updateProperty",
                                            uid: mappedProperty.appliedProperty.uid,
                                            obj: mappedProperty.appliedProperty,
                                            "select": false
                                        });
                                    }
                                    return;
                                }
                            }
                            var mappedProperty = _this._styleUtilities.processPropertyFromAppliedStyle(_this, _this, _this.cachedStyle, diagProperty);
                            if(mappedProperty) {
                                _this.addProperty(mappedProperty);
                                _this._styleUtilities.mapProperty(mappedProperty);
                                mappedProperty.appliedProperty.isApplied = _this._styleUtilities.getAppliedState(mappedProperty);
                                changes.push({
                                    event: "addProperty",
                                    uid: mappedProperty.mappedRule.appliedRule.uid,
                                    obj: mappedProperty.appliedProperty,
                                    "select": false
                                });
                            }
                        });
                        listCopy.forEach(function (mappedProperty) {
                            _this.removeProperty(mappedProperty);
                            _this._styleUtilities.unmapProperty(mappedProperty);
                            changes.push({
                                event: "removeProperty",
                                uid: mappedProperty.appliedProperty.uid,
                                "select": false
                            });
                        });
                        this._lastPropertyNames = this.cachedStyle.propertyNames;
                    }
                    this._lastCssText = this.cachedStyle.style.cssText;
                }
                return changes;
            };
            MappedStyleRule.prepareSelector = function prepareSelector(selector) {
                return selector;
            };
            MappedStyleRule.preparePropertyName = function preparePropertyName(name) {
                return name;
            };
            MappedStyleRule.preparePropertyValue = function preparePropertyValue(value) {
                return value;
            };
            return MappedStyleRule;
        })(MappedStylePropertyCollection);
        RemoteDom.MappedStyleRule = MappedStyleRule;        
        var DiagnosticProperty = (function () {
            function DiagnosticProperty(diagProperty, isParsed, _cachedStyle) {
                this.isParsed = isParsed;
                this._cachedStyle = _cachedStyle;
                this.update(diagProperty);
                if(this.isEmptyInvalid) {
                    this.enabled = false;
                }
            }
            DiagnosticProperty.InvalidEmptyProperties = [
                "background", 
                "background-image", 
                "background-attachment", 
                "background-repeat", 
                "background-position-x", 
                "background-position-y", 
                "background-size", 
                "background-origin", 
                "background-clip", 
                "background-color", 
                "content", 
                "font-family", 
                "quotes", 
                
            ];
            DiagnosticProperty.prototype.update = function (diagProperty) {
                this.isParsed = false;
                if(this._diagProperty && this.isParsed) {
                    this._diagProperty.enabled = false;
                }
                this._diagProperty = diagProperty;
                this.longhands = [];
                if(diagProperty.longhands && diagProperty.longhands.length) {
                    for(var i = 0; i < diagProperty.longhands.length; i++) {
                        try  {
                            var longhandDiag = diagProperty.longhands[i];
                            if(longhandDiag.status) {
                                this.longhands.push(new DiagnosticProperty(longhandDiag, false, this._cachedStyle));
                            }
                        } catch (ex) {
                            Common.RemoteHelpers.encounteredException(ex);
                        }
                    }
                }
            };
            Object.defineProperty(DiagnosticProperty.prototype, "longhandNames", {
                get: function () {
                    var names = "";
                    if(this.isShorthand) {
                        this.longhands.forEach(function (longhandDiagProperty) {
                            names += "." + longhandDiagProperty.propertyName;
                        });
                    }
                    return names;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(DiagnosticProperty.prototype, "activeInBlock", {
                get: function () {
                    return this._diagProperty.activeInBlock;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(DiagnosticProperty.prototype, "enabled", {
                get: function () {
                    return this._diagProperty.enabled;
                },
                set: function (value) {
                    var wasAllowed = this._cachedStyle.allowMutations;
                    this._cachedStyle.allowMutations = false;
                    this._diagProperty.enabled = value;
                    this._cachedStyle.allowMutations = wasAllowed;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(DiagnosticProperty.prototype, "important", {
                get: function () {
                    return this._diagProperty.important;
                },
                set: function (newImportant) {
                    this._diagProperty.important = newImportant;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(DiagnosticProperty.prototype, "isShorthand", {
                get: function () {
                    return this.isValid && this._diagProperty.longhands.length > 0;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(DiagnosticProperty.prototype, "propertyName", {
                get: function () {
                    return this._diagProperty.propertyName;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(DiagnosticProperty.prototype, "value", {
                get: function () {
                    return this._diagProperty.value;
                },
                set: function (newValue) {
                    this._diagProperty.value = newValue;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(DiagnosticProperty.prototype, "status", {
                get: function () {
                    return this.isEmptyInvalid ? "InvalidValue" : this._diagProperty.status;
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(DiagnosticProperty.prototype, "isValid", {
                get: function () {
                    return this.status === "Valid";
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(DiagnosticProperty.prototype, "isEmptyInvalid", {
                get: function () {
                    return this._diagProperty.value.length === 0 && DiagnosticProperty.InvalidEmptyProperties.indexOf(this._diagProperty.propertyName) >= 0;
                },
                enumerable: true,
                configurable: true
            });
            return DiagnosticProperty;
        })();
        RemoteDom.DiagnosticProperty = DiagnosticProperty;        
        var StyleRuleMap = (function () {
            function StyleRuleMap() {
                this._rules = {
                };
            }
            StyleRuleMap.prototype.add = function (uid, rule) {
                this._rules[uid] = rule;
            };
            StyleRuleMap.prototype.remove = function (uid) {
                delete this._rules[uid];
            };
            StyleRuleMap.prototype.lookupByUid = function (uid) {
                return this._rules[uid];
            };
            StyleRuleMap.prototype.clear = function () {
                this._rules = {
                };
            };
            return StyleRuleMap;
        })();
        RemoteDom.StyleRuleMap = StyleRuleMap;        
        var CachedStyle = (function () {
            function CachedStyle(style, rule) {
                this.style = style;
                this.rule = rule;
                this.allowMutations = true;
                this.uid = remoteHelpers.getUid();
                if(this.rule) {
                    try  {
                        var location = styles.getSourceLocation(this.style);
                        if(location && location.fileURI) {
                            this.source = {
                                uri: location.fileURI,
                                line: location.line,
                                column: location.column
                            };
                        }
                    } catch (e) {
                        Common.RemoteHelpers.encounteredException(e);
                    }
                }
            }
            Object.defineProperty(CachedStyle.prototype, "propertyList", {
                get: function () {
                    this.refresh(false);
                    return this._propertyList;
                },
                enumerable: true,
                configurable: true
            });
            CachedStyle.prototype.update = function (cssText) {
                try  {
                    this.allowMutations = false;
                    this.style.cssText = cssText;
                    this.refresh(true);
                    this.allowMutations = true;
                    return true;
                } catch (e) {
                    this.allowMutations = true;
                    return false;
                }
            };
            CachedStyle.prototype.refresh = function (force) {
                if(force || !this._propertyList || this._lastCssText !== this.style.cssText) {
                    var parsedList = styles.getParsedPropertyList(this.style);
                    var mergedList = [];
                    this.propertyNames = "";
                    for(var i = 0; i < parsedList.length; i++) {
                        this.addProperty(parsedList[i], true, mergedList);
                    }
                    var dynamicList = styles.getDynamicPropertyList(this.style);
                    for(i = 0; i < dynamicList.length; i++) {
                        var dynamicProperty = dynamicList[i];
                        var found = false;
                        for(var j = mergedList.length - 1; !found && j >= 0; j--) {
                            var parsedProperty = mergedList[j];
                            try  {
                                if(parsedProperty.propertyName === dynamicProperty.propertyName) {
                                    parsedProperty.update(dynamicProperty);
                                    found = true;
                                }
                            } catch (e) {
                                Common.RemoteHelpers.encounteredException(e);
                            }
                        }
                        if(!found) {
                            this.addProperty(dynamicProperty, false, mergedList);
                        }
                    }
                    this._propertyList = mergedList;
                    this._lastCssText = this.style.cssText;
                }
            };
            CachedStyle.prototype.addProperty = function (diagProperty, isParsed, mergedList) {
                var prop;
                try  {
                    prop = new DiagnosticProperty(diagProperty, isParsed, this);
                } catch (ex) {
                    Common.RemoteHelpers.encounteredException(ex);
                }
                if(prop) {
                    mergedList.push(prop);
                    this.propertyNames += "." + diagProperty.propertyName;
                }
            };
            return CachedStyle;
        })();
        RemoteDom.CachedStyle = CachedStyle;        
        var StyleCache = (function () {
            function StyleCache(_styleUtilities, _messageHandlers) {
                this._styleUtilities = _styleUtilities;
                this._messageHandlers = _messageHandlers;
                this._cache = [];
            }
            StyleCache.prototype.lookup = function (style, element) {
                var cachedStyle;
                for(var i = 0; i < this._cache.length; i++) {
                    if(this._cache[i].style === style) {
                        cachedStyle = this._cache[i];
                        break;
                    }
                }
                if(!cachedStyle) {
                    var rule = Common.RemoteHelpers.getRuleForStyleObject(style, element);
                    cachedStyle = new CachedStyle(style, rule);
                    this._cache.push(cachedStyle);
                }
                return cachedStyle;
            };
            StyleCache.prototype.clear = function () {
                this._cache = [];
            };
            return StyleCache;
        })();
        RemoteDom.StyleCache = StyleCache;        
        var StyleUtilities = (function () {
            function StyleUtilities(_messageHandlers, _domUtilities) {
                this._messageHandlers = _messageHandlers;
                this._domUtilities = _domUtilities;
                this._propertyMap = new StylePropertyMap();
                this._ruleMap = new StyleRuleMap();
                this._currentRules = [];
                this.styleProperties = [
                    "margin-top", 
                    "margin-right", 
                    "margin-left", 
                    "margin-bottom", 
                    "padding-top", 
                    "padding-right", 
                    "padding-left", 
                    "padding-bottom", 
                    "border-top-width", 
                    "border-right-width", 
                    "border-left-width", 
                    "border-bottom-width", 
                    "width", 
                    "height", 
                    "left", 
                    "top"
                ];
                this.elementProperties = [
                    "clientHeight", 
                    "clientWidth", 
                    "clientTop", 
                    "clientLeft", 
                    "offsetLeft", 
                    "offsetTop"
                ];
                this._styleCache = new StyleCache(this, this._messageHandlers);
            }
            StyleUtilities.prototype.getComputedStyle = function (element) {
                var doc = element.ownerDocument;
                var win = Common.RemoteHelpers.getDefaultView(doc);
                return Common.RemoteHelpers.getComputedStyle(win, element);
            };
            StyleUtilities.prototype.getRulesApplied = function (element) {
                if(element["msGetRulesApplied"]) {
                    return element["msGetRulesApplied"]();
                }
                return styleHelper.GetAppliedStyles(element);
            };
            StyleUtilities.prototype.standardizeLayoutUnits = function (value) {
                if(value === undefined || value === null) {
                    return;
                }
                var groups = String.prototype.match.call(value.toString(), /^(-?[0-9]+(?:\.[0-9]*)?)\s*([a-z]*)$/);
                if(groups && groups.length > 1) {
                    if(groups[1] === 0) {
                        value = "0";
                    } else {
                        var decIndex = groups[1].indexOf(".");
                        if(decIndex > -1 && (groups[1].length - decIndex) > 3) {
                            value = "" + parseFloat(groups[1]).toFixed(2) + groups[2];
                        }
                        if(!groups[2]) {
                            value += "px";
                        }
                    }
                }
                return value;
            };
            StyleUtilities.prototype.stylechange = function (changes) {
                this._domUtilities.mediaStyleChangeCallback(changes);
            };
            StyleUtilities.prototype.styleAttrModified = function (element) {
                try  {
                    for(var i = 0; i < this._currentRules.length; i++) {
                        var mappedRule = this._currentRules[i];
                        if(mappedRule.cachedStyle.style === element.style) {
                            if(mappedRule.cachedStyle.allowMutations) {
                                var changes = mappedRule.refresh();
                                if(changes.length) {
                                    this.stylechange(changes);
                                }
                            }
                            break;
                        }
                    }
                } catch (e) {
                }
            };
            StyleUtilities.prototype.refreshCurrentRules = function (element) {
                this._currentElement = element;
                this._currentRules = this.getCurrentRules();
                var retVal = [];
                for(var i = 0; i < this._currentRules.length; i++) {
                    var rule = this._currentRules[i].appliedRule;
                    retVal.push(rule);
                }
                return retVal;
            };
            StyleUtilities.prototype.lookupMappedRule = function (ruleUid) {
                return this._ruleMap.lookupByUid(ruleUid);
            };
            StyleUtilities.prototype.lookupMappedProperty = function (propertyUid) {
                return this._propertyMap.lookupByUid(propertyUid);
            };
            StyleUtilities.prototype.mapRule = function (mappedRule) {
                var _this = this;
                this._ruleMap.add(mappedRule.appliedRule.uid, mappedRule);
                mappedRule.forEachProperty(function (mappedProperty) {
                    _this.mapProperty(mappedProperty);
                    mappedProperty.forEachProperty(function (mappedSubProperty) {
                        _this.mapProperty(mappedSubProperty);
                    });
                });
            };
            StyleUtilities.prototype.unmapRule = function (mappedRule) {
                var _this = this;
                this._ruleMap.remove(mappedRule.appliedRule.uid);
                mappedRule.forEachProperty(function (mappedProperty) {
                    _this.unmapProperty(mappedProperty);
                    mappedProperty.forEachProperty(function (mappedSubProperty) {
                        _this.unmapProperty(mappedSubProperty);
                    });
                });
            };
            StyleUtilities.prototype.mapProperty = function (mappedProperty) {
                this._propertyMap.add(mappedProperty.appliedProperty.uid, mappedProperty);
            };
            StyleUtilities.prototype.unmapProperty = function (mappedProperty) {
                this._propertyMap.remove(mappedProperty.appliedProperty.uid);
            };
            StyleUtilities.prototype.findStyleSheetByTitle = function (title) {
                for(var i = 0; i < mainBrowser.document.styleSheets.length; i++) {
                    var sheet = mainBrowser.document.styleSheets[i];
                    if(sheet.title === title) {
                        return sheet;
                    }
                }
            };
            StyleUtilities.prototype.addRule = function (selector) {
                var mappedRule;
                try  {
                    var styleElement = mainBrowser.document.createElement("style");
                    mainBrowser.document.getElementsByTagName("head")[0].appendChild(styleElement);
                    styleElement.title = "__BROWSERTOOLS_DOMEXPLORER_DYNAMIC_STYLES";
                    var sheet = this.findStyleSheetByTitle(styleElement.title);
                    styleElement.title = "";
                    if(sheet.insertRule) {
                        sheet.insertRule(MappedStyleRule.prepareSelector(selector) + "{ }", 0);
                    } else {
                        sheet.addRule(selector, "cursor: inherit;", 0);
                    }
                    var rule = sheet.rules[0];
                    rule.style.cssText = "";
                    styles.calculateTracedStyles(this._currentElement);
                    var tracedStyles = styles.getTracedStyles(this._currentElement);
                    mappedRule = this.processRuleFromAppliedStyle(this._currentElement, this._styleCache.lookup(rule.style, this._currentElement), false);
                    this.determineAppliedAndWinningState(mappedRule, tracedStyles);
                    this._currentRules.push(mappedRule);
                } catch (ex) {
                }
                return mappedRule;
            };
            StyleUtilities.prototype.addNewRule = function (selector) {
                var mappedRule = this.addRule(selector);
                if(mappedRule) {
                    this.mapRule(mappedRule);
                }
                return mappedRule;
            };
            StyleUtilities.prototype.getCurrentRules = function () {
                var _this = this;
                styles.calculateTracedStyles(this._currentElement);
                var rules = [];
                var haveInlineStyle;
                this._tracedStyles = styles.getTracedStyles(this._currentElement);
                var styleObjectsEncountered = [];
                var mappedRule;
                this._tracedStyles.getInheritanceChain().forEach(function (traceElement) {
                    var isInherited = traceElement !== _this._currentElement;
                    var appliedStyles = styles.getTracedStyles(traceElement).getAppliedStyles();
                    appliedStyles.forEach(function (style) {
                        if(styleObjectsEncountered.indexOf(style) < 0) {
                            styleObjectsEncountered.push(style);
                            try  {
                                var isInline = style === traceElement.style;
                                if(isInline && traceElement === _this._currentElement) {
                                    haveInlineStyle = true;
                                }
                                rules.push(_this.processRuleFromAppliedStyle(traceElement, _this._styleCache.lookup(style, traceElement), isInherited));
                            } catch (ex) {
                            }
                        }
                    });
                });
                if(!haveInlineStyle) {
                    var inlineStyle = this._styleCache.lookup(this._currentElement.style, this._currentElement);
                    mappedRule = this.processRuleFromAppliedStyle(this._currentElement, inlineStyle, false);
                    rules.unshift(mappedRule);
                }
                var winningRuleMap = {
                };
                var appliedRules = [];
                rules.forEach(function (mappedRule) {
                    _this.determineAppliedAndWinningState(mappedRule, winningRuleMap);
                    if((mappedRule.appliedRule.isInlined && !mappedRule.appliedRule.isInherited) || mappedRule.hasAppliedProperties) {
                        appliedRules.push(mappedRule);
                    }
                });
                return appliedRules;
            };
            StyleUtilities.prototype.determineAppliedAndWinningState = function (mappedRule, winningRuleMap) {
                var _this = this;
                mappedRule.forEachProperty(function (mappedProperty) {
                    var isApplied = _this.getAppliedState(mappedProperty);
                    mappedProperty.appliedProperty.isApplied = isApplied;
                    mappedProperty.appliedProperty.isWinning = isApplied && _this.getWinningState(mappedProperty, winningRuleMap);
                });
            };
            StyleUtilities.prototype.getAppliedState = function (mappedProperty) {
                return !mappedProperty.mappedRule.appliedRule.isInherited || mappedProperty.diagProperty.status === "UnrecognizedProperty" || this._tracedStyles.isInheritable(mappedProperty.diagProperty.propertyName);
            };
            StyleUtilities.prototype.getWinningState = function (mappedProperty, winningRuleMap) {
                var _this = this;
                var diagProperty = mappedProperty.diagProperty;
                try  {
                    var styleUid = mappedProperty.mappedRule.cachedStyle.uid;
                    if(mappedProperty.isEmpty) {
                        return diagProperty.activeInBlock && diagProperty.enabled && diagProperty.isValid && this.calculateWinningStyle(diagProperty.propertyName, winningRuleMap) === styleUid;
                    }
                    var winningCount = 0;
                    if(diagProperty.activeInBlock) {
                        mappedProperty.forEachProperty(function (longhandMappedProperty) {
                            longhandMappedProperty.appliedProperty.isWinning = _this.getWinningState(longhandMappedProperty, winningRuleMap);
                            if(longhandMappedProperty.appliedProperty.isWinning) {
                                winningCount++;
                            }
                        });
                    }
                    return winningCount > 0;
                } catch (ex) {
                    Common.RemoteHelpers.encounteredException(ex);
                }
                return false;
            };
            StyleUtilities.prototype.processRuleFromAppliedStyle = function (element, cachedStyle, isInherited) {
                var mappedRule = this.lookupMappedRule(cachedStyle.uid);
                if(!mappedRule) {
                    var appliedRule = new AppliedStyleRule(element, cachedStyle);
                    var mappedRule = new MappedStyleRule(this, appliedRule, cachedStyle);
                    this.processPropertyListFromAppliedStyle(mappedRule, mappedRule, cachedStyle, cachedStyle.propertyList);
                    this.mapRule(mappedRule);
                }
                mappedRule.refresh();
                mappedRule.appliedRule.setIsInheritedAndTarget(isInherited, this._messageHandlers, element);
                return mappedRule;
            };
            StyleUtilities.prototype.processPropertyListFromAppliedStyle = function (mappedPropertyCollection, mappedRule, cachedStyle, propertyList) {
                if(propertyList) {
                    for(var propertyIndex = 0; propertyIndex < propertyList.length; propertyIndex++) {
                        var diagProperty = propertyList[propertyIndex];
                        try  {
                            var mappedProperty = this.processPropertyFromAppliedStyle(mappedPropertyCollection, mappedRule, cachedStyle, diagProperty);
                            if(mappedProperty) {
                                mappedPropertyCollection.addProperty(mappedProperty);
                            }
                        } catch (e) {
                            Common.RemoteHelpers.encounteredException(e);
                        }
                    }
                }
            };
            StyleUtilities.prototype.processPropertyFromAppliedStyle = function (mappedPropertyCollection, mappedRule, cachedStyle, diagProperty) {
                var propertyName = diagProperty.propertyName;
                var isEnabled = diagProperty.enabled && diagProperty.isValid;
                var property = new AppliedStyleProperty(propertyName, diagProperty.value, diagProperty.important, isEnabled, diagProperty.status);
                var mappedProperty = new MappedStyleProperty(property, mappedRule, diagProperty);
                property.isImportant = diagProperty.important;
                if(diagProperty.isShorthand) {
                    this.processPropertyListFromAppliedStyle(mappedProperty, mappedRule, cachedStyle, diagProperty.longhands);
                }
                return mappedProperty;
            };
            StyleUtilities.prototype.checkPropertyListForWinningProperty = function (propertyName, propertyList) {
                if(propertyList) {
                    for(var p = 0; p < propertyList.length; p++) {
                        var diagProperty = propertyList[p];
                        try  {
                            if(diagProperty.enabled && diagProperty.activeInBlock) {
                                if(diagProperty.longhands && diagProperty.longhands.length) {
                                    for(var l = 0; l < diagProperty.longhands.length; l++) {
                                        try  {
                                            var longhand = diagProperty.longhands[l];
                                            if(longhand.activeInBlock && longhand.enabled && longhand.propertyName === propertyName) {
                                                return true;
                                            }
                                        } catch (e) {
                                            Common.RemoteHelpers.encounteredException(e);
                                        }
                                    }
                                } else if(diagProperty.propertyName === propertyName) {
                                    return true;
                                }
                            }
                        } catch (e) {
                            Common.RemoteHelpers.encounteredException(e);
                        }
                    }
                }
            };
            StyleUtilities.prototype.checkInheritanceChainForWinningStyle = function (propertyName) {
                styles.calculateTracedStyles(this._currentElement);
                var tracedStyles = styles.getTracedStyles(this._currentElement);
                try  {
                    var inheritanceChain = tracedStyles.getInheritanceChain(propertyName);
                    var styleObjectsEncountered = [];
                    for(var i = 0; i < inheritanceChain.length; i++) {
                        var traceElement = inheritanceChain[i];
                        var appliedStyles = styles.getTracedStyles(traceElement).getAppliedStyles(propertyName);
                        for(var j = 0; j < appliedStyles.length; j++) {
                            var style = this._styleCache.lookup(appliedStyles[j], traceElement);
                            var property = this.checkPropertyListForWinningProperty(propertyName, style.propertyList);
                            if(property) {
                                return style.uid;
                            }
                        }
                    }
                } catch (e) {
                    Common.RemoteHelpers.encounteredException(e);
                }
            };
            StyleUtilities.prototype.calculateWinningStyle = function (propertyName, winningRuleMap) {
                var winningStyle;
                if(winningRuleMap && winningRuleMap.hasOwnProperty(propertyName)) {
                    winningStyle = winningRuleMap[propertyName];
                } else {
                    winningStyle = this.checkInheritanceChainForWinningStyle(propertyName);
                    if(winningRuleMap) {
                        winningRuleMap[propertyName] = winningStyle;
                    }
                }
                return winningStyle;
            };
            StyleUtilities.prototype.getWinningProperty = function (propertyName) {
                var winningStyleUid = this.calculateWinningStyle(propertyName);
                for(var i = 0; i < this._currentRules.length; i++) {
                    var currentRule = this._currentRules[i];
                    if(currentRule.cachedStyle.uid === winningStyleUid) {
                        var mappedProperty = currentRule.lookupActiveMappedProperty(propertyName);
                        if(mappedProperty) {
                            return mappedProperty;
                        }
                    }
                }
            };
            StyleUtilities.prototype.copyElementWithStyle = function (element) {
                var elementCopier = new F12.RemoteDom.RemoteElementCopier(styles);
                return elementCopier.computeHtmlForAncestorsAndDescendants(element);
            };
            StyleUtilities.prototype.clearCache = function () {
                this._styleCache.clear();
                this._ruleMap.clear();
                this._propertyMap.clear();
            };
            return StyleUtilities;
        })();
        RemoteDom.StyleUtilities = StyleUtilities;        
    })(F12.RemoteDom || (F12.RemoteDom = {}));
    var RemoteDom = F12.RemoteDom;
})(F12 || (F12 = {}));
//@ sourceMappingURL=remoteStyle.js.map

// SIG // Begin signature block
// SIG // MIIapQYJKoZIhvcNAQcCoIIaljCCGpICAQExCzAJBgUr
// SIG // DgMCGgUAMGcGCisGAQQBgjcCAQSgWTBXMDIGCisGAQQB
// SIG // gjcCAR4wJAIBAQQQEODJBs441BGiowAQS9NQkAIBAAIB
// SIG // AAIBAAIBAAIBADAhMAkGBSsOAwIaBQAEFBTvMJGiHoiX
// SIG // Fby47QYUjPnEN5OloIIVgjCCBMMwggOroAMCAQICEzMA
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
// SIG // L54/LlUWa8kTo/0xggSPMIIEiwIBATCBkDB5MQswCQYD
// SIG // VQQGEwJVUzETMBEGA1UECBMKV2FzaGluZ3RvbjEQMA4G
// SIG // A1UEBxMHUmVkbW9uZDEeMBwGA1UEChMVTWljcm9zb2Z0
// SIG // IENvcnBvcmF0aW9uMSMwIQYDVQQDExpNaWNyb3NvZnQg
// SIG // Q29kZSBTaWduaW5nIFBDQQITMwAAALARrwqL0Duf3QAB
// SIG // AAAAsDAJBgUrDgMCGgUAoIGoMBkGCSqGSIb3DQEJAzEM
// SIG // BgorBgEEAYI3AgEEMBwGCisGAQQBgjcCAQsxDjAMBgor
// SIG // BgEEAYI3AgEVMCMGCSqGSIb3DQEJBDEWBBRM1FigrfXR
// SIG // WqNSM9ZsarKxQfLyBDBIBgorBgEEAYI3AgEMMTowOKAe
// SIG // gBwAcgBlAG0AbwB0AGUAUwB0AHkAbABlAC4AagBzoRaA
// SIG // FGh0dHA6Ly9taWNyb3NvZnQuY29tMA0GCSqGSIb3DQEB
// SIG // AQUABIIBAIYeQ1uylFmOpk+58/w0gNW59fipWaBN5WAh
// SIG // unRNrj8YNECOjGRbzNbic3w4w5uvlaepUZf+RzwHjViu
// SIG // 506RJUZvtWxdAY5N1NIy0g2dbNKGsy3Tb5VtAvwZsjoY
// SIG // ExInZi1e+07dtPHAYBzJj9QL4z50btvk55/2JJjW2uf4
// SIG // /snbQM9LQHWJrtLg7E0PLLnbE4wMbSiR56lrv4n/9el8
// SIG // adI91hJ6rD2DhF4KY+Mly7qHCkf2kJHS4uTIEMPHzoAp
// SIG // EYnyyKr/hhB5JAG7GsjigcRCfWXhns1461aLvkwVgEk/
// SIG // SGx3413NyLTw5zf0ye6ecFO0WlfHqix0+JdlYzMB4vGh
// SIG // ggIoMIICJAYJKoZIhvcNAQkGMYICFTCCAhECAQEwgY4w
// SIG // dzELMAkGA1UEBhMCVVMxEzARBgNVBAgTCldhc2hpbmd0
// SIG // b24xEDAOBgNVBAcTB1JlZG1vbmQxHjAcBgNVBAoTFU1p
// SIG // Y3Jvc29mdCBDb3Jwb3JhdGlvbjEhMB8GA1UEAxMYTWlj
// SIG // cm9zb2Z0IFRpbWUtU3RhbXAgUENBAhMzAAAANCQxQMmg
// SIG // wXmNAAAAAAA0MAkGBSsOAwIaBQCgXTAYBgkqhkiG9w0B
// SIG // CQMxCwYJKoZIhvcNAQcBMBwGCSqGSIb3DQEJBTEPFw0x
// SIG // MzEwMDUwODUxMjlaMCMGCSqGSIb3DQEJBDEWBBRjujmU
// SIG // ABtdRp3l1X57CKMrFL61ETANBgkqhkiG9w0BAQUFAASC
// SIG // AQC1uuI+p0zA+QMZ99W6La3KAOQNeQ501c5CpmUvZ1UJ
// SIG // 1WeK0OLsFycgM2nAh8UHcJNNqBMGgkPH8+rROwFb4pjo
// SIG // lcZYenPW5dSNq5uHHchdIC6CmYDqjnAvXgL1zWPSRvfl
// SIG // OxpJTaCAd5HSbQeC/K+6g08xI7Qhjhsl552lqqnU6jkj
// SIG // a7OJ3ZjDX8mvCtE9+b+uSBp9BZSeLyk3kwbcnfoGmhJ4
// SIG // MtkbFL+AnmVZWo2JdHdHb8HuKy14Zu+Ayg71xp2f9pqg
// SIG // 6sMVuLt6etarA04EFI/oZTXIw6Y8+XsGTxN1gUgFHK9Y
// SIG // 8XKh5HNRu+6gcj8s+m7o6CFXepzPP0jbXJT/
// SIG // End signature block
