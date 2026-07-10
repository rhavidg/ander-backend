const mongoose = require('../database');

// Counter schema
const CounterSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  seq: { type: Number, default: 0 },
});

const Counter = mongoose.model('Counter', CounterSchema);

// Produto schema
const ProdutoSchema = new mongoose.Schema(
  {
    _id: { type: Number },
    descricao: { type: String, required: true },
    valorVenda: { type: Number },
    valorCusto: { type: Number },
    quantidade: { type: Number },
    imagem: { type: String, default: null },
  },
  { _id: false, versionKey: false },
);

// Auto-increment ID
ProdutoSchema.pre('save', async function (next) {
  if (this.isNew) {
    const counter = await Counter.findByIdAndUpdate(
      'produtoId',
      { $inc: { seq: 1 } },
      { new: true, upsert: true },
    );
    this._id = counter.seq;
  }
  next();
});

const Produto = mongoose.model('Produto', ProdutoSchema);

module.exports = Produto;
