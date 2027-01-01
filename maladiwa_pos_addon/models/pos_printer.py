from odoo import api, fields, models


class PosPrinter(models.Model):
    _inherit = "pos.printer"

    maladiwa_ticket_type = fields.Selection(
        [
            ("kot", "Kitchen Order Ticket (KOT)"),
            ("bot", "Bar Order Ticket (BOT)"),
        ],
        string="Preparation Ticket",
        help="Choose a ticket heading for this preparation printer. "
        "Printed Product Categories controls which items go to it.",
    )

    @api.model
    def _load_pos_data_fields(self, config):
        return [*super()._load_pos_data_fields(config), "maladiwa_ticket_type"]
