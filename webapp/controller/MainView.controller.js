sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox"
], (Controller, MessageBox) => {
    "use strict";

    return Controller.extend("com.training.exercise7.controller.MainView", {
        onInit() {
        },

        onCancel() {
            //Show messagebox for Cancel
            MessageBox.information("Cancel button pressed on Main View");
        },
        
        onSubmit() {
            //Show messagebox for Submit
            MessageBox.information("Submit button pressed on Main View");
        },

        onNavigate() {
            //Navigate to Second View
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.navTo("RouteSecondView");
        }
    });
});