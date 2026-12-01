const mongoose = require('mongoose');

const transacaoSchema = new mongoose.Schema(
  {
    tipo: {
      type: String,
      enum: ['receita', 'despesa'],
      required: [true, 'O tipo é obrigatório (receita ou despesa)'],
    },
    descricao: {
      type: String,
      required: [true, 'A descrição é obrigatória'],
      trim: true,
    },
    categoria: {
      type: String,
      required: [true, 'A categoria é obrigatória'],
      trim: true,
    },
    valor: {
      type: Number,
      required: [true, 'O valor é obrigatório'],
      min: [0.01, 'O valor deve ser maior que zero'],
    },
    data: {
      type: Date,
      required: [true, 'A data é obrigatória'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Transacao', transacaoSchema);
