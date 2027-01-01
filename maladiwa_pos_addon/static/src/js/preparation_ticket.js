import { patch } from '@web/core/utils/patch';
import { _t } from '@web/core/l10n/translation';
import { PosTicketPrinterPlugin } from '@point_of_sale/app/plugins/pos_ticket_printer_plugin';
import { GeneratePrinterData } from '@point_of_sale/app/utils/printer/generate_printer_data';

patch(PosTicketPrinterPlugin.prototype, {
  async printOrderChanges(params) {
    const printers = params.printers || this.preparationPrinters;
    const standardPrinters = printers.filter((printer) => !printer.maladiwa_ticket_type);
    const ticketPrinters = printers.filter((printer) => printer.maladiwa_ticket_type);

    if (!ticketPrinters.length) {
      return super.printOrderChanges(params);
    }

    let printed = false;
    if (standardPrinters.length) {
      printed = await super.printOrderChanges({ ...params, printers: standardPrinters });
    }
    // Odoo shares one render iframe, so finish each printer before starting the next.
    for (const printer of ticketPrinters) {
      const result = await super.printOrderChanges({
        ...params,
        printers: [printer],
        opts: { ...params.opts, maladiwaTicketType: printer.maladiwa_ticket_type },
      });
      printed = result || printed;
    }
    return printed;
  },
});

patch(GeneratePrinterData.prototype, {
  generatePreparationData(categoryIds, opts) {
    const tickets = super.generatePreparationData(...arguments);
    const labels = {
      kot: _t('KOT'),
      bot: _t('BOT'),
    };
    const label = labels[opts?.maladiwaTicketType];
    if (label) {
      for (const ticket of tickets) {
        ticket.changes.title = opts.maladiwaManualTicket ? label : `${label} - ${ticket.changes.title}`;
      }
    }
    return tickets;
  },
});
