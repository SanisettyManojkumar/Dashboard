const mongoose = require("mongoose");

const EmployeeSchema = new mongoose.Schema({
  username: String,
  phonenumber: String,
  paymenttype: String,
  paymentamount: String,
  tcid: String,
  date_year: String,
});

const EmployeesModel = mongoose.model("userData", EmployeeSchema);

module.exports = EmployeesModel;
