import { patch } from '@web/core/utils/patch';
import { BurgerMenuDialog } from '@point_of_sale/app/components/navbar/burger_menu/burger_menu_dialog';
import { PosAccessRightPlugin } from '@point_of_sale/app/plugins/access_right_plugin';
import { ControlButtonsPopup } from '@point_of_sale/app/screens/product_screen/control_buttons/control_buttons';

patch(BurgerMenuDialog.prototype, {
  get showMaladiwaOrderActions() {
    const order = this.pos.getOrder();
    return this.pos.accessRight.maladiwaCashier &&
      this.pos.router.currentScreen() === 'ProductScreen' &&
      Boolean(order && !order.finalized && !order.isEmpty());
  },

  openMaladiwaOrderActions() {
    this.closeAndRun(() => this.dialog.add(ControlButtonsPopup));
  },
});

patch(PosAccessRightPlugin.prototype, {
  get maladiwaCashier() {
    return Boolean(this.data.models['res.users'].getFirst()?.maladiwa_cashier);
  },

  get canAccessCustomerDisplay() {
    return !this.maladiwaCashier && super.canAccessCustomerDisplay;
  },

  get canInstallApp() {
    return !this.maladiwaCashier && super.canInstallApp;
  },

  get hasProductCreationAccess() {
    return !this.maladiwaCashier && super.hasProductCreationAccess;
  },

  get canGoToBackend() {
    return !this.maladiwaCashier && super.canGoToBackend;
  },

  get canCloseSession() {
    return !this.maladiwaCashier && super.canCloseSession;
  },
});
