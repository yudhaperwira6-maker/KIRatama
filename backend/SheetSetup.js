
/**
 * Run this function once to setup the database structure.
 */
function setupDatabase() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  const schema = {
    'Customers': ['ID', 'Name', 'Email', 'Address', 'Phone', 'Created_At'],
    'Inventory': ['ID', 'Name', 'SKU', 'Category', 'Stock_Qty', 'Unit_Price', 'Min_Stock', 'Location'],
    'SalesOrder': ['SO_ID', 'Customer_ID', 'Date', 'Status', 'Items_JSON', 'Total_Amount', 'Created_By'],
    'DeliveryOrder': ['DO_ID', 'SO_ID', 'Dispatch_Date', 'Courier', 'Tracking_No', 'Status'],
    'PurchaseOrder': ['PO_ID', 'Supplier_ID', 'Date', 'Status', 'Items_JSON', 'Total_Cost'],
    'GoodsReceipt': ['GR_ID', 'PO_ID', 'Date', 'Received_By', 'Items_Received_JSON'],
    'Suppliers': ['ID', 'Name', 'Email', 'Contact_Person', 'Phone', 'Address', 'Status'],
    'GeneralLedger': ['Trans_ID', 'Date', 'Account_Code', 'Debit', 'Credit', 'Description', 'Ref_ID'],
    'Users': ['User_Email', 'Role', 'Active']
  };

  Object.keys(schema).forEach(sheetName => {
    let sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
      // Set Headers
      const headers = schema[sheetName];
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#e0e0e0');
    }
  });
  
  // Add some dummy data to Inventory
  const invSheet = ss.getSheetByName('Inventory');
  if (invSheet.getLastRow() === 1) {
    invSheet.appendRow(['P001', 'Quantum Processor X1', 'QP-X1', 'Electronics', 124, 4500000, 20, 'A-01']);
    invSheet.appendRow(['P002', 'Neon Filament', 'NF-02', 'Raw Material', 5000, 15000, 1000, 'B-05']);
  }
}
