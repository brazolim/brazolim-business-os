# Brazolim Business OS

A small, local-first business management dashboard for micro and small businesses, built by Brazolim Solutions. The project is an early-stage open-source MVP, intended to reduce the barrier to basic financial organization.

**Language:** English · [Português brasileiro](README.pt-BR.md)  
**License:** [MIT](LICENSE) · **Version:** 0.1.0

## Features

- Overview with income, expenses, net balance, received sales and expense categories.
- Six-month cash flow chart.
- Create, edit, delete and filter income and expense records.
- Record received product sales (integrated with income records, not counted twice).
- Customer and supplier contact records.
- Export transactions and contacts as spreadsheet-friendly CSV.
- Export and restore a complete JSON backup.
- English and Brazilian Portuguese, BRL and USD display.
- Optional fictional demo data, clearly identified and removable.
- Responsive web interface, no external JavaScript dependencies or account required.

The application stores records in browser local storage. It is not an accounting, inventory, payment, tax filing or invoicing platform. Currency changes are display-only and do not convert values.

## Quick start

Install Python 3 (or use any static HTTP server), then clone or download the repository.

```sh
python3 -m http.server 8000
```

Open **http://localhost:8000**. Select **Explore demo** if you want to experiment with fictional business records.

No build step or package installation is required. Opening `index.html` directly as a file is not supported in all browsers because the application uses JavaScript modules.

## Run tests

Install Node.js 20 or newer. From the project root:

```sh
npm test
```

The built-in Node.js test runner verifies money parsing, validation, income/expense totals, monthly filtering, backup integrity, demo data, and CSV escaping.

## Deploy to GitHub Pages

1. Create a public repository named `brazolim-business-os`.
2. Upload the contents of this project directory to its root, including `src/`, `assets/`, and `index.html`.
3. In repository settings, open **Pages**.
4. Under Build and deployment, select **Deploy from a branch**, branch `main`, folder `/ (root)`, then save.
5. Wait for GitHub Pages to publish the site. The Pages settings will display its actual URL.

## Privacy and limitations

Data is stored in the selected browser profile and origin. It is not sent to a project server by this application. Local storage is not an encrypted vault: do not enter confidential details on shared devices. Clearing browser data can erase your records. Use the backup feature regularly, and store exported files securely. There is no multi-user access, cloud synchronization, encryption or authentication in the MVP.

No adoption, download, contributor or business-impact metrics are claimed at this stage. All preloaded demo records are fictional.

## Roadmap

Ideas for future releases, not implemented in v0.1.0:

- Recurring transactions and accounts receivable/payable.
- Inventory management and more detailed reports.
- Accessible data entry improvements and more languages.
- Optional secure, self-hosted storage with authentication and database backups.

## Contributing

Suggestions, bug reports, translations and focused pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please use fictional or anonymized data in issues and examples.

## Security

See [SECURITY.md](SECURITY.md) for the project's security scope. This project is provided without warranty under the MIT license.
