var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var attandenceModel = new Schema({
   
   
    date: {
        type: Date,
        required: true,
        default: new Date()
    },
    student: {
        type: Schema.Types.ObjectId,
        ref: "Students"
    },

});
module.exports = mongoose.model('Attandence', attandenceModel);