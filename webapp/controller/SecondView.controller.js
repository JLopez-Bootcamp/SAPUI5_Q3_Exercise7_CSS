sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox"
], (Controller, MessageBox) => {
    "use strict";

    return Controller.extend("com.training.exercise7.controller.SecondView", {
        onInit() {
        },

        onCancelSecond() {
            //Show messagebox for Cancel
            MessageBox.information("Cancel button pressed on Second View");
        },

        onSubmitSecond() {
            //Show messagebox for Submit
            MessageBox.information("Submit button pressed on Second View");
        },

        onNavigateSecond() {
            //Navigate to Main View
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.navTo("RouteMainView");
        }
    });
});