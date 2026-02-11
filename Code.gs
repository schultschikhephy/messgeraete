function onEdit() {
var s = SpreadsheetApp.getActiveSheet();
if( s.getName() == "Sheet1" ) { //checks that we're on Sheet1 or not
var r = s.getActiveCell();
if( r.getColumn() == 1 ) { //checks that the cell being edited is in column A
var nextCell = r.offset(0, 10);
nextCell.setValue(new Date());
}
if( r.getColumn() == 2 ) { //checks that the cell being edited is in column A
var nextCell = r.offset(0, 9);
nextCell.setValue(new Date());
}
if( r.getColumn() == 3 ) { //checks that the cell being edited is in column A
var nextCell = r.offset(0, 8);
nextCell.setValue(new Date());
}
if( r.getColumn() == 4 ) { //checks that the cell being edited is in column A
var nextCell = r.offset(0, 7);
nextCell.setValue(new Date());
}
if( r.getColumn() == 5 ) { //checks that the cell being edited is in column A
var nextCell = r.offset(0, 6);
nextCell.setValue(new Date());
}
if( r.getColumn() == 6 ) { //checks that the cell being edited is in column A
var nextCell = r.offset(0, 5);
nextCell.setValue(new Date());
}
if( r.getColumn() == 7 ) { //checks that the cell being edited is in column A
var nextCell = r.offset(0, 4);
nextCell.setValue(new Date());
}
if( r.getColumn() == 8 ) { //checks that the cell being edited is in column A
var nextCell = r.offset(0, 3);
nextCell.setValue(new Date());
}
if( r.getColumn() == 9 ) { //checks that the cell being edited is in column A
var nextCell = r.offset(0, 2);
nextCell.setValue(new Date());
}
if( r.getColumn() == 10 ) { //checks that the cell being edited is in column A
var nextCell = r.offset(0, 1);
nextCell.setValue(new Date());
}
}
}
function zeileEinfuegen(){
 var sheet=SpreadsheetApp.getActiveSheet();
 var rowNumberToInsert=1;
 sheet.insertRows(16);
}

function doGet(e) {
  e = e || { parameter: { row: 6 } };  // default for IDE testing

  const row = parseInt(e.parameter.row, 10);

  const template = HtmlService.createTemplateFromFile("MobileForm");
  template.row = row; // <-- THIS PASSES THE ROW NUMBER INTO THE HTML

  return template.evaluate()
    .setSandboxMode(HtmlService.SandboxMode.IFRAME);
}

function getData(row) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName("Sheet1");
  const deviceCol = 1;
  const locationCol = 6;
  const remarksCol = 9;

  // Read device name & existing values
  const deviceName = sheet.getRange(row, deviceCol).getValue();
  const existingLocation = sheet.getRange(row, locationCol).getValue();
  const existingRemarks = sheet.getRange(row, remarksCol).getValue();

  // Read dropdown values from Locations sheet
  const locationSheet = ss.getSheetByName("Locations");
  const values = locationSheet.getRange("A2:A").getValues();
  const locations = values.flat().filter(v => v); // flatten + remove blanks

  return {
    deviceName,
    locations,
    existingLocation,
    existingRemarks
  };
}

function saveData(row, location, remarks) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName("Sheet1");

  sheet.getRange(row, 6).setValue(location); // F
  sheet.getRange(row, 9).setValue(remarks);  // I

  return "OK";
}
