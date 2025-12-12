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
        // Show the search form
        const searchForm = document.getElementById('ar-orders-search-form');
        if (searchForm) searchForm.style.display = '';

        // Render table with (optionally) filtered data
        const renderTable = (filtered) => {
            const tableRows = filtered.map(o => `<tr><td>${o.id}</td><td>${o.customer}</td><td>${o.date}</td><td>$${o.amount.toFixed(2)}</td><td><span class="status ${o.status.toLowerCase()}">${o.status}</span></td></tr>`).join('');
            document.getElementById('ar-orders').querySelector('.page-content')?.remove();
            document.getElementById('ar-orders').insertAdjacentHTML('beforeend', `<div class="page-content"><h1>Orders</h1><p class="module-description">Track all customer sales orders.</p><div class="table-container"><table><thead><tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead><tbody>${tableRows}</tbody></table></div></div>`);
        };

        // Filtering logic
        const filterOrders = () => {
            let filtered = appData.orders;
            const number = document.getElementById('ar-orders-number').value.trim().toLowerCase();
            const customer = document.getElementById('ar-orders-customer').value.trim().toLowerCase();
            const dateFrom = document.getElementById('ar-orders-date-from').value;
            const dateTo = document.getElementById('ar-orders-date-to').value;
            const status = document.getElementById('ar-orders-status').value;

            filtered = filtered.filter(o => {
                let match = true;
                if (number && !o.id.toLowerCase().includes(number)) match = false;
                if (customer && !o.customer.toLowerCase().includes(customer)) match = false;
                if (dateFrom && o.date < dateFrom) match = false;
                if (dateTo && o.date > dateTo) match = false;
                if (status && o.status !== status) match = false;
                return match;
            });
            return filtered;
        };

        // Initial render
        renderTable(appData.orders);

        // Form event listeners
        if (searchForm && !searchForm.dataset.bound) {
            searchForm.addEventListener('submit', (e) => {
                e.preventDefault();
                renderTable(filterOrders());
            });
            document.getElementById('ar-orders-reset').addEventListener('click', () => {
                searchForm.reset();
                renderTable(appData.orders);
            });
            searchForm.dataset.bound = 'true';
        }
    }

    populateARInvoices() {
        // Show the search form
        const searchForm = document.getElementById('invoice-search-form');
        if (searchForm) searchForm.style.display = '';

        // Render table with (optionally) filtered data
        const renderTable = (filtered) => {
            const tableRows = filtered.map(inv => `<tr><td>${inv.id}</td><td>${inv.customer}</td><td>${inv.issueDate}</td><td>$${inv.amount.toFixed(2)}</td><td><span class="status ${inv.status.toLowerCase()}">${inv.status}</span></td></tr>`).join('');
            document.getElementById('ar-invoices').querySelector('.page-content')?.remove();
            document.getElementById('ar-invoices').insertAdjacentHTML('beforeend', `<div class="page-content"><h1>Invoices</h1><p class="module-description">Manage all money coming into your business.</p><div class="table-container"><table><thead><tr><th>Invoice ID</th><th>Customer</th><th>Issue Date</th><th>Amount</th><th>Status</th></tr></thead><tbody>${tableRows}</tbody></table></div></div>`);
        };

        // Filtering logic
        const filterInvoices = () => {
            let filtered = appData.invoices;
            const customer = document.getElementById('invoice-customer').value.trim().toLowerCase();
            const number = document.getElementById('invoice-number').value.trim().toLowerCase();
            const minAmt = parseFloat(document.getElementById('invoice-amount-min').value);
            const maxAmt = parseFloat(document.getElementById('invoice-amount-max').value);
            const dateFrom = document.getElementById('invoice-date-from').value;
            const dateTo = document.getElementById('invoice-date-to').value;
            const status = document.getElementById('invoice-status').value;

            filtered = filtered.filter(inv => {
                let match = true;
                if (customer && !inv.customer.toLowerCase().includes(customer)) match = false;
                if (number && !inv.id.toLowerCase().includes(number)) match = false;
                if (!isNaN(minAmt) && inv.amount < minAmt) match = false;
                if (!isNaN(maxAmt) && inv.amount > maxAmt) match = false;
                if (dateFrom && inv.issueDate < dateFrom) match = false;
                if (dateTo && inv.issueDate > dateTo) match = false;
                if (status && inv.status !== status) match = false;
                return match;
            });
            return filtered;
        };

        // Initial render
        renderTable(appData.invoices);

        // Form event listeners
        if (searchForm && !searchForm.dataset.bound) {
            searchForm.addEventListener('submit', (e) => {
                e.preventDefault();
                renderTable(filterInvoices());
            });
            document.getElementById('invoice-reset').addEventListener('click', () => {
                searchForm.reset();
                renderTable(appData.invoices);
            });
            searchForm.dataset.bound = 'true';
        }
    }
    
    populateARPayments() {
        // Show the search form
        const searchForm = document.getElementById('ar-payments-search-form');
        if (searchForm) searchForm.style.display = '';

        // Render table with (optionally) filtered data
        const renderTable = (filtered) => {
            const tableRows = filtered.map(p => `<tr><td>${p.id}</td><td>${p.invoiceId}</td><td>${p.date}</td><td>$${p.amount.toFixed(2)}</td><td>${p.method}</td></tr>`).join('');
            document.getElementById('ar-payments').querySelector('.page-content')?.remove();
            document.getElementById('ar-payments').insertAdjacentHTML('beforeend', `<div class="page-content"><h1>Payments Received</h1><p class="module-description">A log of all payments from customers.</p><div class="table-container"><table><thead><tr><th>Payment ID</th><th>Invoice ID</th><th>Date</th><th>Amount</th><th>Method</th></tr></thead><tbody>${tableRows}</tbody></table></div></div>`);
        };

        // Filtering logic
        const filterPayments = () => {
            let filtered = appData.ar_payments;
            const ref = document.getElementById('ar-payments-ref').value.trim().toLowerCase();
            const minAmt = parseFloat(document.getElementById('ar-payments-amount-min').value);
            const maxAmt = parseFloat(document.getElementById('ar-payments-amount-max').value);
            const dateFrom = document.getElementById('ar-payments-date-from').value;
            const dateTo = document.getElementById('ar-payments-date-to').value;
            const method = document.getElementById('ar-payments-method').value.trim().toLowerCase();

            filtered = filtered.filter(p => {
                let match = true;
                if (ref && !p.id.toLowerCase().includes(ref)) match = false;
                if (!isNaN(minAmt) && p.amount < minAmt) match = false;
                if (!isNaN(maxAmt) && p.amount > maxAmt) match = false;
                if (dateFrom && p.date < dateFrom) match = false;
                if (dateTo && p.date > dateTo) match = false;
                if (method && !p.method.toLowerCase().includes(method)) match = false;
                return match;
            });
            return filtered;
        };

        // Initial render
        renderTable(appData.ar_payments);

        // Form event listeners
        if (searchForm && !searchForm.dataset.bound) {
            searchForm.addEventListener('submit', (e) => {
                e.preventDefault();
                renderTable(filterPayments());
            });
            document.getElementById('ar-payments-reset').addEventListener('click', () => {
                searchForm.reset();
                renderTable(appData.ar_payments);
            });
            searchForm.dataset.bound = 'true';
        }
    }

    // --- ACCOUNTS PAYABLE MODULES ---
    populateAPBills() {
        // Show the search form
        const searchForm = document.getElementById('bills-search-form');
        if (searchForm) searchForm.style.display = '';

        // Render table with (optionally) filtered data
        const renderTable = (filtered) => {
            const tableRows = filtered.map(bill => `<tr><td>${bill.id}</td><td>${bill.vendor}</td><td>${bill.issueDate}</td><td>$${bill.amount.toFixed(2)}</td><td><span class="status ${bill.status.toLowerCase()}">${bill.status}</span></td></tr>`).join('');
            document.getElementById('ap-bills').querySelector('.page-content')?.remove();
            document.getElementById('ap-bills').insertAdjacentHTML('beforeend', `<div class="page-content"><h1>Bills</h1><p class="module-description">Track and manage all outstanding bills to vendors.</p><div class="table-container"><table><thead><tr><th>Bill ID</th><th>Vendor</th><th>Issue Date</th><th>Amount</th><th>Status</th></tr></thead><tbody>${tableRows}</tbody></table></div></div>`);
        };

        // Filtering logic
        const filterBills = () => {
            let filtered = appData.bills;
            const vendor = document.getElementById('bills-vendor').value.trim().toLowerCase();
            const number = document.getElementById('bills-number').value.trim().toLowerCase();
            const minAmt = parseFloat(document.getElementById('bills-amount-min').value);
            const maxAmt = parseFloat(document.getElementById('bills-amount-max').value);
            const dateFrom = document.getElementById('bills-date-from').value;
            const dateTo = document.getElementById('bills-date-to').value;
            const status = document.getElementById('bills-status').value;

            filtered = filtered.filter(bill => {
                let match = true;
                if (vendor && !bill.vendor.toLowerCase().includes(vendor)) match = false;
                if (number && !bill.id.toLowerCase().includes(number)) match = false;
                if (!isNaN(minAmt) && bill.amount < minAmt) match = false;
                if (!isNaN(maxAmt) && bill.amount > maxAmt) match = false;
                if (dateFrom && bill.issueDate < dateFrom) match = false;
                if (dateTo && bill.issueDate > dateTo) match = false;
                if (status && bill.status !== status) match = false;
                return match;
            });
            return filtered;
        };

        // Initial render
        renderTable(appData.bills);

        // Form event listeners
        if (searchForm && !searchForm.dataset.bound) {
            searchForm.addEventListener('submit', (e) => {
                e.preventDefault();
                renderTable(filterBills());
            });
            document.getElementById('bills-reset').addEventListener('click', () => {
                searchForm.reset();
                renderTable(appData.bills);
            });
            searchForm.dataset.bound = 'true';
        }
    }

    populateAPVendors() {
        const tableRows = appData.vendors.map(v => `<tr><td>${v.name}</td><td>${v.contact}</td><td>$${v.balance.toFixed(2)}</td></tr>`).join('');
        document.getElementById('ap-vendors').innerHTML = `<div class="page-content"><h1>Vendors</h1><p class="module-description">Manage your list of suppliers and vendors.</p><div class="table-container"><table><thead><tr><th>Vendor Name</th><th>Contact Email</th><th>Balance Due</th></tr></thead><tbody>${tableRows}</tbody></table></div></div>`;
    }

    // --- INVENTORY MODULES ---
    populateInventoryList() {
        // Show the search form
        const searchForm = document.getElementById('inventory-search-form');
        if (searchForm) searchForm.style.display = '';

        // Render table with (optionally) filtered data
        const renderTable = (filtered) => {
            const tableRows = filtered.map(item => `<tr><td>${item.name}</td><td>${item.sku}</td><td>${item.stock}</td><td>${item.committed}</td><td>${item.available} ${item.available <= item.reorderPoint ? '<span class="status low-stock">Low Stock</span>' : ''}</td></tr>`).join('');
            document.getElementById('inventory-list').querySelector('.page-content')?.remove();
            document.getElementById('inventory-list').insertAdjacentHTML('beforeend', `<div class="page-content"><h1>Inventory List</h1><p class="module-description">Monitor stock levels for all items.</p><div class="table-container"><table><thead><tr><th>Item Name</th><th>SKU</th><th>Total Stock</th><th>Committed</th><th>Available</th></tr></thead><tbody>${tableRows}</tbody></table></div></div>`);
        };

        // Filtering logic
        const filterInventory = () => {
            let filtered = appData.inventory;
            const sku = document.getElementById('inventory-sku').value.trim().toLowerCase();
            const name = document.getElementById('inventory-name').value.trim().toLowerCase();
            const category = document.getElementById('inventory-category').value.trim().toLowerCase();
            const brand = document.getElementById('inventory-brand').value.trim().toLowerCase();
            const stockStatus = document.getElementById('inventory-stock-status').value;
            const minPrice = parseFloat(document.getElementById('inventory-price-min').value);
            const maxPrice = parseFloat(document.getElementById('inventory-price-max').value);

            filtered = filtered.filter(item => {
                let match = true;
                if (sku && !item.sku.toLowerCase().includes(sku)) match = false;
                if (name && !item.name.toLowerCase().includes(name)) match = false;
                // Category and brand are not in sample data, but included for extensibility
                if (category && !(item.category && item.category.toLowerCase().includes(category))) match = false;
                if (brand && !(item.brand && item.brand.toLowerCase().includes(brand))) match = false;
                if (stockStatus === 'low' && !(item.available <= item.reorderPoint)) match = false;
                if (stockStatus === 'in' && !(item.available > 0)) match = false;
                if (stockStatus === 'out' && !(item.available === 0)) match = false;
                if (!isNaN(minPrice) && item.price !== undefined && item.price < minPrice) match = false;
                if (!isNaN(maxPrice) && item.price !== undefined && item.price > maxPrice) match = false;
                return match;
            });
            return filtered;
        };

        // Initial render
        renderTable(appData.inventory);

        // Form event listeners
        if (searchForm && !searchForm.dataset.bound) {
            searchForm.addEventListener('submit', (e) => {
                e.preventDefault();
                renderTable(filterInventory());
            });
            document.getElementById('inventory-reset').addEventListener('click', () => {
                searchForm.reset();
                renderTable(appData.inventory);
            });
            searchForm.dataset.bound = 'true';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new NavigationManager();
});