// ===================================
// ACCOUNTING WEB APP - MAIN JAVASCRIPT
// ===================================

// Sample data structure for the application
const appData = {
    invoices: [
        { id: 'INV-001', customer: 'Acme Corporation', amount: 2500.00, status: 'Paid', issueDate: '2025-01-15' },
        { id: 'INV-002', customer: 'Tech Solutions Ltd', amount: 1800.00, status: 'Overdue', issueDate: '2025-01-20' },
        { id: 'INV-003', customer: 'Global Industries', amount: 3200.00, status: 'Sent', issueDate: '2025-02-01' }
    ],
    bills: [
        { id: 'BILL-001', vendor: 'Office Supplies Inc', amount: 450.00, status: 'Paid', issueDate: '2025-01-10' },
        { id: 'BILL-002', vendor: 'Software Services Co', amount: 1200.00, status: 'Overdue', issueDate: '2025-01-25' }
    ],
    inventory: [
        { id: 'ITEM-001', name: 'Laptop Computer', sku: 'LAP-001', stock: 15, committed: 3, available: 12, reorderPoint: 15 },
        { id: 'ITEM-002', name: 'Wireless Mouse', sku: 'MOU-001', stock: 50, committed: 10, available: 40, reorderPoint: 20 }
    ],
    vendors: [
        { id: 'VEND-A', name: 'Office Supplies Inc', contact: 'sales@officesupplies.com', balance: 0.00 },
        { id: 'VEND-B', name: 'Software Services Co', contact: 'accounts@softwareco.com', balance: 1200.00 }
    ],
    ar_payments: [
        { id: 'PAY-001', invoiceId: 'INV-001', date: '2025-02-10', amount: 2500.00, method: 'Bank Transfer' }
    ],
    orders: [
        { id: 'ORD-101', customer: 'Acme Corporation', date: '2025-01-10', amount: 2500.00, status: 'Shipped' },
        { id: 'ORD-102', customer: 'Tech Solutions Ltd', date: '2025-01-18', amount: 1800.00, status: 'Processing' }
    ],
    kpis: { totalRevenue: 75000, netProfit: 30000, cashBalance: 125000, overdueAmount: 1800, overdueInvoices: 1 },
    user: { name: 'John Doe', email: 'john.doe@example.com', company: 'Doe Enterprises' }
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
        if (initialLink) this.updateActiveNav(initialLink);
    }

    setupNavigationListeners() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const parentLi = link.parentElement;
                if (parentLi.classList.contains('has-submenu')) {
                    // Only toggle if clicking the parent, not a child
                    if (link.nextElementSibling && link.nextElementSibling.classList.contains('submenu')) {
                        parentLi.classList.toggle('open');
                    }
                }
                
                this.navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                const submenuParent = link.closest('.has-submenu');
                if (submenuParent) {
                    submenuParent.querySelector('a').classList.add('active');
                }

                const moduleId = link.getAttribute('href').substring(1);
                if (document.getElementById(moduleId)) {
                    this.loadModule(moduleId);
                }
            });
        });
    }

    loadModule(moduleId) {
        this.modules.forEach(module => module.classList.remove('active'));
        const targetModule = document.getElementById(moduleId);
        if (targetModule) {
            targetModule.classList.add('active');
            // Only populate content the first time a module is loaded
            if (!targetModule.dataset.populated) {
                this.populateModule(moduleId);
                targetModule.dataset.populated = 'true';
            }
        }
    }

    updateActiveNav(activeLink) {
        this.navLinks.forEach(link => link.classList.remove('active'));
        activeLink.classList.add('active');
        const parentLi = activeLink.closest('.has-submenu');
        if (parentLi) {
            parentLi.classList.add('open');
            parentLi.querySelector('a').classList.add('active');
        }
    }

    updateUserInfo() {
        document.getElementById('user-name').textContent = appData.user.name;
    }

    populateModule(moduleId) {
        const populators = {
            'dashboard': this.populateDashboard,
            // A/R
            'ar-orders': this.populateAROrders,
            'ar-invoices': this.populateARInvoices,
            'ar-payments': this.populateARPayments,
            // A/P
            'ap-bills': this.populateAPBills,
            'ap-vendors': this.populateAPVendors,
            // Inventory
            'inventory-list': this.populateInventoryList,
            // Main
            'reporting': this.populateReporting,
            'settings': this.populateSettings
        };
        if (populators[moduleId]) populators[moduleId].call(this);
    }
    
    // --- MAIN MODULES ---
    populateDashboard() {
        const kpis = appData.kpis;
        const formatCurrency = (num) => `$${num.toLocaleString('en-US')}`;
        document.getElementById('dashboard').innerHTML = `<div class="page-content"><h1>Dashboard</h1><p class="module-description">A real-time overview of your key financial metrics.</p><div class="kpi-grid"><div class="kpi-card"><h2>Total Revenue</h2><p class="kpi-value">${formatCurrency(kpis.totalRevenue)}</p></div><div class="kpi-card"><h2>Net Profit</h2><p class="kpi-value">${formatCurrency(kpis.netProfit)}</p></div><div class="kpi-card"><h2>Cash Balance</h2><p class="kpi-value">${formatCurrency(kpis.cashBalance)}</p></div><div class="kpi-card status-overdue"><h2>Overdue Amount</h2><p class="kpi-value">${formatCurrency(kpis.overdueAmount)}</p><small>${kpis.overdueInvoices} invoice(s)</small></div></div></div>`;
    }

    populateReporting() {
        document.getElementById('reporting').innerHTML = `<div class="page-content"><h1>Reporting</h1><p class="module-description">Generate, view, and export financial reports.</p><div class="report-grid"><div class="report-card"><h3>Profit & Loss</h3><p>Analyze your revenue and expenses.</p><button class="btn">Generate Report</button></div><div class="report-card"><h3>Balance Sheet</h3><p>Get a snapshot of your company's financial health.</p><button class="btn">Generate Report</button></div></div></div>`;
    }

    populateSettings() {
        const user = appData.user;
        document.getElementById('settings').innerHTML = `<div class="page-content"><h1>Settings</h1><p class="module-description">Manage your profile and company information.</p><div class="settings-form"><div class="form-section"><h2>User Profile</h2><div class="form-group"><label>Full Name</label><input type="text" value="${user.name}"></div><div class="form-group"><label>Email Address</label><input type="email" value="${user.email}"></div></div><div class="form-section"><h2>Company Information</h2><div class="form-group"><label>Company Name</label><input type="text" value="${user.company}"></div></div><button class="btn btn-primary">Save Changes</button></div></div>`;
    }

    // --- ACCOUNTS RECEIVABLE MODULES ---
    populateAROrders() {
        const tableRows = appData.orders.map(o => `<tr><td>${o.id}</td><td>${o.customer}</td><td>${o.date}</td><td>$${o.amount.toFixed(2)}</td><td><span class="status ${o.status.toLowerCase()}">${o.status}</span></td></tr>`).join('');
        document.getElementById('ar-orders').innerHTML = `<div class="page-content"><h1>Orders</h1><p class="module-description">Track all customer sales orders.</p><div class="table-container"><table><thead><tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead><tbody>${tableRows}</tbody></table></div></div>`;
    }

    populateARInvoices() {
        const tableRows = appData.invoices.map(inv => `<tr><td>${inv.id}</td><td>${inv.customer}</td><td>${inv.issueDate}</td><td>$${inv.amount.toFixed(2)}</td><td><span class="status ${inv.status.toLowerCase()}">${inv.status}</span></td></tr>`).join('');
        document.getElementById('ar-invoices').innerHTML = `<div class="page-content"><h1>Invoices</h1><p class="module-description">Manage all money coming into your business.</p><div class="table-container"><table><thead><tr><th>Invoice ID</th><th>Customer</th><th>Issue Date</th><th>Amount</th><th>Status</th></tr></thead><tbody>${tableRows}</tbody></table></div></div>`;
    }
    
    populateARPayments() {
        const tableRows = appData.ar_payments.map(p => `<tr><td>${p.id}</td><td>${p.invoiceId}</td><td>${p.date}</td><td>$${p.amount.toFixed(2)}</td><td>${p.method}</td></tr>`).join('');
        document.getElementById('ar-payments').innerHTML = `<div class="page-content"><h1>Payments Received</h1><p class="module-description">A log of all payments from customers.</p><div class="table-container"><table><thead><tr><th>Payment ID</th><th>Invoice ID</th><th>Date</th><th>Amount</th><th>Method</th></tr></thead><tbody>${tableRows}</tbody></table></div></div>`;
    }

    // --- ACCOUNTS PAYABLE MODULES ---
    populateAPBills() {
        const tableRows = appData.bills.map(bill => `<tr><td>${bill.id}</td><td>${bill.vendor}</td><td>${bill.issueDate}</td><td>$${bill.amount.toFixed(2)}</td><td><span class="status ${bill.status.toLowerCase()}">${bill.status}</span></td></tr>`).join('');
        document.getElementById('ap-bills').innerHTML = `<div class="page-content"><h1>Bills</h1><p class="module-description">Track and manage all outstanding bills to vendors.</p><div class="table-container"><table><thead><tr><th>Bill ID</th><th>Vendor</th><th>Issue Date</th><th>Amount</th><th>Status</th></tr></thead><tbody>${tableRows}</tbody></table></div></div>`;
    }

    populateAPVendors() {
        const tableRows = appData.vendors.map(v => `<tr><td>${v.name}</td><td>${v.contact}</td><td>$${v.balance.toFixed(2)}</td></tr>`).join('');
        document.getElementById('ap-vendors').innerHTML = `<div class="page-content"><h1>Vendors</h1><p class="module-description">Manage your list of suppliers and vendors.</p><div class="table-container"><table><thead><tr><th>Vendor Name</th><th>Contact Email</th><th>Balance Due</th></tr></thead><tbody>${tableRows}</tbody></table></div></div>`;
    }

    // --- INVENTORY MODULES ---
    populateInventoryList() {
        const tableRows = appData.inventory.map(item => `<tr><td>${item.name}</td><td>${item.sku}</td><td>${item.stock}</td><td>${item.committed}</td><td>${item.available} ${item.available <= item.reorderPoint ? '<span class="status low-stock">Low Stock</span>' : ''}</td></tr>`).join('');
        document.getElementById('inventory-list').innerHTML = `<div class="page-content"><h1>Inventory List</h1><p class="module-description">Monitor stock levels for all items.</p><div class="table-container"><table><thead><tr><th>Item Name</th><th>SKU</th><th>Total Stock</th><th>Committed</th><th>Available</th></tr></thead><tbody>${tableRows}</tbody></table></div></div>`;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new NavigationManager();
});