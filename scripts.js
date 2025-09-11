// ===================================
// ACCOUNTING WEB APP - MAIN JAVASCRIPT
// ===================================

// Sample data structure for the application
const appData = {
    invoices: [
        { id: 'INV-001', customer: 'Acme Corporation', amount: 2500.00, status: 'Paid', issueDate: '2025-01-15', dueDate: '2025-02-15' },
        { id: 'INV-002', customer: 'Tech Solutions Ltd', amount: 1800.00, status: 'Overdue', issueDate: '2025-01-20', dueDate: '2025-02-20' },
        { id: 'INV-003', customer: 'Global Industries', amount: 3200.00, status: 'Sent', issueDate: '2025-02-01', dueDate: '2025-03-01' }
    ],
    bills: [
        { id: 'BILL-001', vendor: 'Office Supplies Inc', amount: 450.00, status: 'Paid', issueDate: '2025-01-10', dueDate: '2025-02-10' },
        { id: 'BILL-002', vendor: 'Software Services Co', amount: 1200.00, status: 'Overdue', issueDate: '2025-01-25', dueDate: '2025-02-25' }
    ],
    inventory: [
        { id: 'ITEM-001', name: 'Laptop Computer', sku: 'LAP-001', stock: 15, committed: 3, available: 12, cost: 899.99, reorderPoint: 15 },
        { id: 'ITEM-002', name: 'Wireless Mouse', sku: 'MOU-001', stock: 50, committed: 10, available: 40, cost: 29.99, reorderPoint: 20 }
    ],
    kpis: {
        totalRevenue: 75000,
        totalExpenses: 45000,
        netProfit: 30000,
        cashBalance: 125000,
        overdueInvoices: 1,
        overdueAmount: 1800
    },
    user: {
        name: 'John Doe',
        email: 'john.doe@example.com',
        company: 'Doe Enterprises'
    }
};

class NavigationManager {
    constructor() {
        this.navLinks = document.querySelectorAll('.nav-menu a');
        this.modules = document.querySelectorAll('.module');
        this.init();
    }

    init() {
        this.setupNavigationListeners();
        this.loadModule('dashboard');
        this.updateUserInfo();
        const initialLink = document.querySelector('.nav-menu a[href="#dashboard"]');
        if (initialLink) {
            this.updateActiveNav(initialLink);
        }
    }

    setupNavigationListeners() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const moduleId = link.getAttribute('href').substring(1);
                this.loadModule(moduleId);
                this.updateActiveNav(link);
            });
        });
    }

    loadModule(moduleId) {
        this.modules.forEach(module => module.classList.remove('active'));
        const targetModule = document.getElementById(moduleId);
        if (targetModule) {
            targetModule.classList.add('active');
            this.populateModule(moduleId);
        }
    }

    updateActiveNav(activeLink) {
        this.navLinks.forEach(link => link.classList.remove('active'));
        activeLink.classList.add('active');
    }

    updateUserInfo() {
        const userNameElement = document.getElementById('user-name');
        if (userNameElement) {
            userNameElement.textContent = appData.user.name;
        }
    }

    populateModule(moduleId) {
        const modulePopulators = {
            'dashboard': this.populateDashboard,
            'ar-list': this.populateARList,
            'ap-list': this.populateAPList,
            'inventory': this.populateInventory,
            'reporting': this.populateReporting,
            'settings': this.populateSettings
        };
        if (modulePopulators[moduleId]) {
            modulePopulators[moduleId].call(this);
        }
    }

    populateDashboard() {
        const dashboard = document.getElementById('dashboard');
        const kpis = appData.kpis;
        const formatCurrency = (num) => `$${num.toLocaleString('en-US')}`;
        dashboard.innerHTML = `<div class="page-content"><h1>Dashboard</h1><p class="module-description">A real-time overview of your key financial metrics.</p><div class="kpi-grid"><div class="kpi-card"><h2>Total Revenue</h2><p class="kpi-value">${formatCurrency(kpis.totalRevenue)}</p></div><div class="kpi-card"><h2>Net Profit</h2><p class="kpi-value">${formatCurrency(kpis.netProfit)}</p></div><div class="kpi-card"><h2>Cash Balance</h2><p class="kpi-value">${formatCurrency(kpis.cashBalance)}</p></div><div class="kpi-card status-overdue"><h2>Overdue Amount</h2><p class="kpi-value">${formatCurrency(kpis.overdueAmount)}</p><small>${kpis.overdueInvoices} invoice(s)</small></div></div></div>`;
    }

    populateARList() {
        const arListSection = document.getElementById('ar-list');
        const tableRows = appData.invoices.map(inv => `<tr><td>${inv.id}</td><td>${inv.customer}</td><td>${inv.issueDate}</td><td>$${inv.amount.toFixed(2)}</td><td><span class="status ${inv.status.toLowerCase()}">${inv.status}</span></td></tr>`).join('');
        arListSection.innerHTML = `<div class="page-content"><h1>Accounts Receivable</h1><p class="module-description">Manage all money coming into your business.</p><div class="table-container"><table><thead><tr><th>Invoice ID</th><th>Customer</th><th>Issue Date</th><th>Amount</th><th>Status</th></tr></thead><tbody>${tableRows}</tbody></table></div></div>`;
    }

    populateAPList() {
        const apListSection = document.getElementById('ap-list');
        const tableRows = appData.bills.map(bill => `<tr><td>${bill.id}</td><td>${bill.vendor}</td><td>${bill.issueDate}</td><td>$${bill.amount.toFixed(2)}</td><td><span class="status ${bill.status.toLowerCase()}">${bill.status}</span></td></tr>`).join('');
        apListSection.innerHTML = `<div class="page-content"><h1>Accounts Payable</h1><p class="module-description">Track and manage all outstanding bills.</p><div class="table-container"><table><thead><tr><th>Bill ID</th><th>Vendor</th><th>Issue Date</th><th>Amount</th><th>Status</th></tr></thead><tbody>${tableRows}</tbody></table></div></div>`;
    }

    populateInventory() {
        const inventorySection = document.getElementById('inventory');
        const tableRows = appData.inventory.map(item => `<tr><td>${item.name}</td><td>${item.sku}</td><td>${item.stock}</td><td>${item.committed}</td><td>${item.available} ${item.available <= item.reorderPoint ? '<span class="status low-stock">Low Stock</span>' : ''}</td></tr>`).join('');
        inventorySection.innerHTML = `<div class="page-content"><h1>Inventory Management</h1><p class="module-description">Monitor stock levels and reorder points.</p><div class="table-container"><table><thead><tr><th>Item Name</th><th>SKU</th><th>Total Stock</th><th>Committed</th><th>Available</th></tr></thead><tbody>${tableRows}</tbody></table></div></div>`;
    }

    populateReporting() {
        const reportingSection = document.getElementById('reporting');
        reportingSection.innerHTML = `<div class="page-content"><h1>Reporting</h1><p class="module-description">Generate, view, and export financial reports.</p><div class="report-grid"><div class="report-card"><h3>Profit & Loss</h3><p>Analyze your revenue and expenses.</p><button class="btn">Generate Report</button></div><div class="report-card"><h3>Balance Sheet</h3><p>Get a snapshot of your company's financial health.</p><button class="btn">Generate Report</button></div><div class="report-card"><h3>A/R Aging</h3><p>View a breakdown of outstanding invoices.</p><button class="btn">Generate Report</button></div><div class="report-card"><h3>Sales Tax Summary</h3><p>Review total sales tax collected.</p><button class="btn">Generate Report</button></div></div></div>`;
    }

    populateSettings() {
        const settingsSection = document.getElementById('settings');
        const user = appData.user;
        settingsSection.innerHTML = `<div class="page-content"><h1>Settings</h1><p class="module-description">Manage your profile and company information.</p><div class="settings-form"><div class="form-section"><h2>User Profile</h2><div class="form-group"><label for="user-name-setting">Full Name</label><input type="text" id="user-name-setting" value="${user.name}"></div><div class="form-group"><label for="user-email-setting">Email Address</label><input type="email" id="user-email-setting" value="${user.email}"></div></div><div class="form-section"><h2>Company Information</h2><div class="form-group"><label for="company-name-setting">Company Name</label><input type="text" id="company-name-setting" value="${user.company}"></div></div><button class="btn btn-primary">Save Changes</button></div></div>`;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new NavigationManager();
});