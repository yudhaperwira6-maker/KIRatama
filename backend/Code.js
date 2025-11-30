
/**
 * KIRATAMA ERP - Backend Logic
 * 
 * Instructions:
 * 1. Copy this content into your Google Apps Script project (Code.gs).
 * 2. Deploy as a Web App (Execute as: Me, Access: Anyone).
 * 3. Copy the Deployment URL to your Frontend config.
 */

// --- CONFIGURATION ---
const APP_NAME = "KiratamaERP";
const EMAILS = {
  MANAGER: "manager@example.com", // Replace with real emails
  FINANCE: "finance@example.com",
  WAREHOUSE: "warehouse@example.com"
};

// --- HTTP HANDLERS ---

function doGet(e) {
  // If we serve the HTML directly from GAS
  return HtmlService.createTemplateFromFile('index')
    .evaluate()
    .setTitle(APP_NAME)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function doPost(e) {
  // REST-like endpoint handler
  // Expects JSON payload: { action: "createOrder", data: { ... } }
  
  try {
    const payload = JSON.parse(e.postData.contents);
    const action = payload.action;
    const data = payload.data;
    let result;

    switch (action) {
      case 'getInventory':
        result = getInventory();
        break;
      case 'createSalesOrder':
        result = createSalesOrder(data);
        break;
      case 'getSalesStats':
        result = getSalesStats();
        break;
      case 'createPurchaseOrder':
        result = createPurchaseOrder(data);
        break;
      case 'getPurchaseOrders':
        result = getPurchaseOrders();
        break;
      case 'approvePurchaseOrder':
        result = approvePurchaseOrder(data);
        break;
      case 'rejectPurchaseOrder':
        result = rejectPurchaseOrder(data);
        break;
      case 'createSupplier':
        result = createSupplier(data);
        break;
      case 'updateSupplier':
        result = updateSupplier(data);
        break;
      case 'createCustomer':
        result = createCustomer(data);
        break;
      case 'updateCustomer':
        result = updateCustomer(data);
        break;
      case 'postJournalEntry':
        result = postJournalEntry(data);
        break;
      case 'getGeneralLedger':
        result = getGeneralLedger();
        break;
      case 'getDeliveryOrders':
        result = getDeliveryOrders();
        break;
      case 'createDeliveryOrder':
        result = createDeliveryOrder(data);
        break;
      case 'updateDeliveryStatus':
        result = updateDeliveryStatus(data);
        break;
      // --- WMS Actions ---
      case 'getWarehouseTasks':
        result = getWarehouseTasks();
        break;
      case 'updateWarehouseTask':
        result = updateWarehouseTask(data);
        break;
      default:
        throw new Error('Unknown action: ' + action);
    }

    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      data: result
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// --- CORE FUNCTIONS ---

function getDbSheet(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    // Auto-create if missing (simplified for demo)
    sheet = ss.insertSheet(name);
  }
  return sheet;
}

function getInventory() {
  const sheet = getDbSheet('Inventory');
  const data = sheet.getDataRange().getValues();
  const headers = data.shift();
  
  // Convert to array of objects
  return data.map(row => {
    return {
      id: row[0],
      name: row[1],
      sku: row[2],
      stock: row[4],
      price: row[5]
    };
  });
}

function createSalesOrder(orderData) {
  // Data Validation
  if (!orderData.items || orderData.items.length === 0) {
    throw new Error("Order must contain items");
  }

  const soSheet = getDbSheet('SalesOrder');
  const soId = 'SO-' + new Date().getTime(); // Simple auto-numbering
  const timestamp = new Date();
  
  // 1. Lock Inventory Check
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  
  try {
    // Logic to deduct stock would go here...
    
    // 2. Create Header
    soSheet.appendRow([
      soId,
      orderData.customerId,
      timestamp,
      'PENDING', // Status
      JSON.stringify(orderData.items), // Storing items as JSON for simplicity in this demo
      orderData.total,
      Session.getActiveUser().getEmail()
    ]);
    
    return { id: soId, status: 'CREATED' };
    
  } catch (e) {
    throw e;
  } finally {
    lock.releaseLock();
  }
}

function getSalesStats() {
  return {
    totalRevenue: 1200000000,
    monthlyGrowth: 0.12,
    pendingOrders: 14
  };
}

function createPurchaseOrder(poData) {
  if (!poData.items || poData.items.length === 0) {
    throw new Error("Purchase Order must contain items");
  }

  const poSheet = getDbSheet('PurchaseOrder');
  const poId = 'PO-' + new Date().getTime();
  const timestamp = new Date();

  // Initial Status is always PENDING_APPROVAL_MANAGER
  const initialStatus = 'PENDING_APPROVAL_MANAGER';

  poSheet.appendRow([
    poId,
    poData.supplierId,
    timestamp,
    initialStatus,
    JSON.stringify(poData.items),
    poData.total
  ]);

  // Send Email Notification to Manager
  try {
    MailApp.sendEmail({
      to: EMAILS.MANAGER,
      subject: `[KiratamaERP] New Purchase Order Approval Required: ${poId}`,
      htmlBody: `
        <h2>New Purchase Order Request</h2>
        <p><strong>PO ID:</strong> ${poId}</p>
        <p><strong>Total Amount:</strong> ${poData.total}</p>
        <p>Please log in to the system to approve or reject this order.</p>
      `
    });
  } catch (e) {
    console.log("Email failed: " + e.toString());
  }

  return { id: poId, status: initialStatus };
}

function getPurchaseOrders() {
  const sheet = getDbSheet('PurchaseOrder');
  const data = sheet.getDataRange().getValues();
  // Remove headers
  data.shift();

  // Simple mapping, assuming columns order matches schema: 
  // PO_ID, Supplier_ID, Date, Status, Items_JSON, Total_Cost
  return data.map(row => {
    return {
      id: row[0],
      supplierId: row[1],
      date: row[2],
      status: row[3],
      total: row[5]
    };
  });
}

function approvePurchaseOrder(data) {
  const { poId, role } = data; // role: 'MANAGER' or 'FINANCE'
  const sheet = getDbSheet('PurchaseOrder');
  const values = sheet.getDataRange().getValues();
  let rowIndex = -1;

  // Find the row
  for (let i = 1; i < values.length; i++) {
    if (values[i][0] === poId) {
      rowIndex = i + 1; // +1 because array index is 0-based, sheet row is 1-based
      break;
    }
  }

  if (rowIndex === -1) throw new Error("Purchase Order not found");

  const currentStatus = values[rowIndex - 1][3];
  let newStatus = currentStatus;
  let emailRecipient = "";
  let emailSubject = "";

  // Workflow Logic
  if (role === 'PURCHASING_MANAGER' && currentStatus === 'PENDING_APPROVAL_MANAGER') {
    newStatus = 'PENDING_APPROVAL_FINANCE';
    emailRecipient = EMAILS.FINANCE;
    emailSubject = `[KiratamaERP] Finance Approval Required: ${poId}`;
  } else if (role === 'FINANCE_HEAD' && currentStatus === 'PENDING_APPROVAL_FINANCE') {
    newStatus = 'APPROVED';
    emailRecipient = EMAILS.WAREHOUSE; // Notify warehouse to expect goods
    emailSubject = `[KiratamaERP] PO Approved: ${poId}`;
  } else {
    throw new Error(`Invalid approval attempt. Role: ${role}, Status: ${currentStatus}`);
  }

  // Update Sheet
  sheet.getRange(rowIndex, 4).setValue(newStatus);

  // Send Notification
  if (emailRecipient) {
    try {
       MailApp.sendEmail({
        to: emailRecipient,
        subject: emailSubject,
        htmlBody: `
          <h2>Purchase Order Update</h2>
          <p><strong>PO ID:</strong> ${poId}</p>
          <p><strong>New Status:</strong> ${newStatus}</p>
          <p>Approved by: ${role}</p>
        `
      });
    } catch (e) { console.log("Email error: " + e); }
  }

  return { id: poId, status: newStatus };
}

function rejectPurchaseOrder(data) {
  const { poId, reason, user } = data;
  const sheet = getDbSheet('PurchaseOrder');
  const values = sheet.getDataRange().getValues();
  let rowIndex = -1;

  for (let i = 1; i < values.length; i++) {
    if (values[i][0] === poId) {
      rowIndex = i + 1;
      break;
    }
  }

  if (rowIndex === -1) throw new Error("PO not found");

  sheet.getRange(rowIndex, 4).setValue('REJECTED');
  
  // Optional: Log rejection reason in a Note or separate column
  sheet.getRange(rowIndex, 4).setNote(`Rejected by ${user}: ${reason}`);

  return { id: poId, status: 'REJECTED' };
}

function createSupplier(data) {
  const sheet = getDbSheet('Suppliers');
  const newId = 'S' + new Date().getTime();
  
  // ['ID', 'Name', 'Email', 'Contact_Person', 'Phone', 'Address', 'Status']
  sheet.appendRow([
    newId,
    data.name,
    data.email,
    data.contactPerson,
    data.phone,
    data.address,
    data.status
  ]);
  
  return { id: newId, ...data };
}

function updateSupplier(data) {
  const sheet = getDbSheet('Suppliers');
  const values = sheet.getDataRange().getValues();
  let rowIndex = -1;

  // Find row by ID
  for (let i = 1; i < values.length; i++) {
    if (values[i][0] === data.id) {
      rowIndex = i + 1;
      break;
    }
  }
  
  if (rowIndex === -1) throw new Error("Supplier not found");
  
  // Update fields: Name, Email, Contact, Phone, Address, Status
  sheet.getRange(rowIndex, 2, 1, 6).setValues([[
    data.name,
    data.email,
    data.contactPerson,
    data.phone,
    data.address,
    data.status
  ]]);
  
  return { success: true, id: data.id };
}

function createCustomer(data) {
  const sheet = getDbSheet('Customers');
  const newId = 'C' + new Date().getTime(); // Simple Autonumber
  
  // Schema: ['ID', 'Name', 'Email', 'Address', 'Phone', 'Created_At']
  sheet.appendRow([
    newId,
    data.name,
    data.email,
    data.address,
    data.phone,
    new Date() // Created At
  ]);
  
  return { id: newId, ...data };
}

function updateCustomer(data) {
  const sheet = getDbSheet('Customers');
  const values = sheet.getDataRange().getValues();
  let rowIndex = -1;

  // Find row by ID
  for (let i = 1; i < values.length; i++) {
    if (values[i][0] === data.id) {
      rowIndex = i + 1;
      break;
    }
  }
  
  if (rowIndex === -1) throw new Error("Customer not found");
  
  // Update fields: Name, Email, Address, Phone
  // Range: Row, Col 2 (Name), 1 Row, 4 Columns
  sheet.getRange(rowIndex, 2, 1, 4).setValues([[
    data.name,
    data.email,
    data.address,
    data.phone
  ]]);
  
  return { success: true, id: data.id };
}

function postJournalEntry(data) {
  // data: { transId, date, entries: [{accountCode, debit, credit, description}] }
  const sheet = getDbSheet('GeneralLedger');
  
  // Schema: ['Trans_ID', 'Date', 'Account_Code', 'Debit', 'Credit', 'Description', 'Ref_ID']
  
  data.entries.forEach(entry => {
     sheet.appendRow([
       data.transId,
       data.date,
       entry.accountCode,
       entry.debit,
       entry.credit,
       entry.description,
       data.transId // using transId as ref for grouping
     ]);
  });

  return { success: true, transId: data.transId };
}

function getGeneralLedger() {
  const sheet = getDbSheet('GeneralLedger');
  const data = sheet.getDataRange().getValues();
  data.shift(); // remove header

  return data.map((row, idx) => ({
    id: `GL-${idx}`,
    transId: row[0],
    date: row[1],
    accountCode: row[2],
    debit: row[3],
    credit: row[4],
    description: row[5],
    referenceId: row[6]
  }));
}

function createDeliveryOrder(data) {
  // data: { soId, customerName, destination, courier, estimatedArrival, ... }
  const sheet = getDbSheet('DeliveryOrder');
  const id = `DO-${Date.now().toString().slice(-6)}`;
  
  sheet.appendRow([
    id,
    data.soId,
    new Date(), // Dispatch Date
    data.courier,
    '', // Tracking No (initially empty)
    'PENDING' // Status
  ]);
  
  return { id, status: 'PENDING' };
}

function getDeliveryOrders() {
  const sheet = getDbSheet('DeliveryOrder');
  const data = sheet.getDataRange().getValues();
  data.shift();
  
  // Map simplified for demo
  return data.map(row => ({
    id: row[0],
    soId: row[1],
    dispatchDate: row[2],
    courier: row[3],
    trackingNumber: row[4],
    status: row[5]
  }));
}

function updateDeliveryStatus(data) {
  // data: { id, status, trackingNumber? }
  const sheet = getDbSheet('DeliveryOrder');
  const values = sheet.getDataRange().getValues();
  
  for (let i = 1; i < values.length; i++) {
    if (values[i][0] === data.id) {
       // Update Status (Col 6)
       sheet.getRange(i + 1, 6).setValue(data.status);
       // Update Tracking if provided (Col 5)
       if (data.trackingNumber) {
         sheet.getRange(i + 1, 5).setValue(data.trackingNumber);
       }
       return { success: true };
    }
  }
  throw new Error("DO not found");
}

function getWarehouseTasks() {
  // Assuming a 'WarehouseTasks' sheet exists, or we infer from POs/SOs
  // For demo, we'll assume a dedicated sheet
  const sheet = getDbSheet('WarehouseTasks');
  const data = sheet.getDataRange().getValues();
  data.shift();

  // Mapping: ID, Type, RefID, Status, Priority, Description, Date
  return data.map(row => ({
    id: row[0],
    type: row[1],
    referenceId: row[2],
    status: row[3],
    priority: row[4],
    description: row[5],
    date: row[6]
  }));
}

function updateWarehouseTask(data) {
  const sheet = getDbSheet('WarehouseTasks');
  const values = sheet.getDataRange().getValues();
  
  for (let i = 1; i < values.length; i++) {
    if (values[i][0] === data.id) {
       sheet.getRange(i + 1, 4).setValue(data.status);
       return { success: true };
    }
  }
  
  // If task doesn't exist (simulating creation on fly from mock data in frontend)
  // In a real app, tasks would be created when PO is approved
  sheet.appendRow([
    data.id, 
    data.type, 
    data.referenceId, 
    data.status, 
    'MEDIUM', 
    'Auto-generated Task', 
    new Date()
  ]);
  return { success: true };
}
