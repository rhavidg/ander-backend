const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express();
const router = express.Router();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(
  cors({
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type'],
  }),
);
app.use(router);

router.post('/calcular-frete', async (req, res) => {
  try {
    const { cepDestino } = req.body;

    if (!cepDestino) {
      return res.status(400).json({
        erro: 'CEP de destino é obrigatório',
      });
    }

    const response = await axios.post(
      'https://www.melhorenvio.com.br/api/v2/me/shipment/calculate',
      {
        from: {
          postal_code: '30140071', // CEP da sua loja
        },
        to: {
          postal_code: cepDestino,
        },
        products: [
          {
            id: 1,
            nome: 'Panela Elétrica',
            valor: 199.9,
            quantidade: 1,
            peso: 2.5,
            largura: 25,
            altura: 20,
            comprimento: 30,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.MELHOR_ENVIO_TOKEN}`,
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
      },
    );

    res.json(response.data);
  } catch (error) {
    console.error(error.response?.data || error);

    res.status(500).json({
      erro: 'Erro ao calcular frete',
    });
  }
});
// router.post('/calcular-frete', async (req, res) => {
//   try {
//     const { cepDestino, produtos } = req.body;

//     if (!cepDestino) {
//       return res.status(400).json({
//         erro: 'CEP de destino é obrigatório',
//       });
//     }

//     if (!produtos || produtos.length === 0) {
//       return res.status(400).json({
//         erro: 'Nenhum produto informado',
//       });
//     }

//     const products = produtos.map((produto) => ({
//       id: String(produto.id),
//       width: Number(produto.largura),
//       height: Number(produto.altura),
//       length: Number(produto.comprimento),
//       weight: Number(produto.peso),
//       insurance_value: Number(produto.valor),
//       quantity: Number(produto.quantidade),
//     }));

//     const response = await axios.post(
//       'https://www.melhorenvio.com.br/api/v2/me/shipment/calculate',
//       {
//         from: {
//           postal_code: '30140071', // CEP da sua loja
//         },
//         to: {
//           postal_code: cepDestino,
//         },
//         products,
//       },
//       {
//         headers: {
//           Authorization: `Bearer ${process.env.MELHOR_ENVIO_TOKEN}`,
//           Accept: 'application/json',
//           'Content-Type': 'application/json',
//         },
//       },
//     );

//     res.json(response.data);
//   } catch (error) {
//     console.error(error.response?.data || error);

//     res.status(500).json({
//       erro: 'Erro ao calcular frete',
//     });
//   }
// });

require('./controllers/produtoController')(app);
app.listen(5000, () => {
  //console.log('Server is running on port 5000');
});
