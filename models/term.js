const mongoose = require('mongoose');

const termSchema = new mongoose.Schema({
    term: String,
    definition: String
})

const Term = mongoose.model('Term', termSchema);

module.exports = Term;