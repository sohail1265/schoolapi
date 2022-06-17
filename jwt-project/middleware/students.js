var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var SomeModelSchema = new Schema({
    rollno: {
        type: String,
        required: true,
        default: "no asigned"
    },
    name: String,
    fathername: String,
    class: String,
    group: String,
    
    address: String,

});
module.exports = mongoose.model('Students', SomeModelSchema);