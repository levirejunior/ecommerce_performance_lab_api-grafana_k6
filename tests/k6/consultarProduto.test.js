import { SharedArray } from 'k6/data';
import { check } from 'k6';
import { Trend, Counter } from 'k6/metrics';
import { consultarProdutoPorId } from './helpers/requests/getProducts.js'

const products = new SharedArray('Produtos',  function (){
  return JSON.parse(open('./fixtures/massaDeDados.json'));
})

const getProductDuration = new Trend('get_product_duration');
const getProductReqs = new Counter('get_product_reqs');

export const options = {
  scenarios: {
    modelo_aberto: {
      executor: 'constant-arrival-rate',
      duration: '20s',
      rate: 10,
      timeUnit: '1s',
      preAllocatedVUs: 10,
      maxVUs: 15
    }
  }
};

export default function() {
  let productId = products[Math.floor(Math.random() * 20)].id
  let resConsultaProduto = consultarProdutoPorId(productId);
  check(resConsultaProduto, { "status is 200": (res) => res.status === 200 });
  getProductDuration.add(resConsultaProduto.timings.duration)
  getProductReqs.add(1)
}