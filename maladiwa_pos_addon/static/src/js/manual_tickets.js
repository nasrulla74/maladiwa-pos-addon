import { _t } from '@web/core/l10n/translation';
import { patch } from '@web/core/utils/patch';
import { useAsyncLockedMethod } from '@point_of_sale/app/hooks/hooks';
import { ControlButtons } from '@point_of_sale/app/screens/product_screen/control_buttons/control_buttons';

patch(ControlButtons.prototype, {
  setup() {
    super.setup(...arguments);
    this.printMaladiwaTicket = useAsyncLockedMethod(this.printMaladiwaTicket.bind(this));
  },

  async printMaladiwaTicket(type) {
    const order = this.currentOrder;
    const config = this.pos.config;
    const categories = type === 'kot' ? config.maladiwa_kot_category_ids : config.maladiwa_bot_category_ids;
    const categoryIds = new Set(categories.map((category) => category.id));
    const printer = this.pos.ticketPrinter;
    const generator = printer.getGenerator({ models: printer.data.models, order });
    const tickets = generator.generatePreparationData(categoryIds, {
      maladiwaTicketType: type,
      orderChange: {
        addedQuantity: order.lines
          .filter((line) => line.qty > 0)
          .map((line) => order.dataMaker(line, line.qty).data),
        removedQuantity: [],
        noteUpdate: [],
        internal_note: order.internal_note,
      },
    });

    if (!tickets.length) {
      const message = type === 'kot' ? _t('No food items to print.') : _t('No beverage items to print.');
      this.notification.add(message, { type: 'info' });
      return;
    }

    for (const ticket of tickets) {
      ticket.extra_data.maladiwa_manual_ticket = true;
      const iframe = await printer.generateIframe('point_of_sale.pos_order_change_receipt', ticket);
      const receiptPrinter = printer.receiptPrinters.find((record) => record.id === printer.defaultPrinter?.id);
      await printer.printWithFallback({ iframe, printer: receiptPrinter || null });
    }
  },
});
