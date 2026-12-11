import { check } from 'k6';
import { listarProdutosSemFiltros } from './helpers/requests/getProducts.js'

export const options = {
   stages:[
        { duration: '5s', target: 10},
        { duration: '10s', target: 10},
        { duration: '20s', target: 15},
        { duration: '5s', target: 0},
      ],
};

export default function() {
  let resGetProdutos = listarProdutosSemFiltros();
  check(resGetProdutos, { "status is 200": (res) => res.status === 200 });
}
