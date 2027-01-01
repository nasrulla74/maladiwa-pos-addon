{
    "name": "Maladiwa POS Addon",
    "version": "20.0.1.0.11",
    "summary": "Dine-in service charge and Maladiwa MVR/USD restaurant receipt",
    "category": "Sales/Point of Sale",
    "author": "Maladiwa",
    "license": "LGPL-3",
    "depends": ["pos_restaurant"],
    "data": [
        "security/cashier_security.xml",
        "views/settings.xml",
        "views/pos_printer.xml",
        "views/receipt.xml",
        "views/cashier_users.xml",
    ],
    "assets": {
        "point_of_sale._assets_pos": [
            "maladiwa_pos_addon/static/src/js/receipt.js",
            "maladiwa_pos_addon/static/src/js/preparation_ticket.js",
            "maladiwa_pos_addon/static/src/js/manual_tickets.js",
            "maladiwa_pos_addon/static/src/js/full_receipt_only.js",
            "maladiwa_pos_addon/static/src/js/cashier_permissions.js",
            "maladiwa_pos_addon/static/src/xml/cashier_menu.xml",
            "maladiwa_pos_addon/static/src/xml/manual_tickets.xml",
        ],
    },
    "installable": True,
    "application": False,
}
