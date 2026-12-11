import { check } from 'k6';
import realizarLogin from './helpers/requests/postLogin.js'
import { listarPedidos } from './helpers/requests/getPedidos.js';

export const options = {
    vus: 10,           // Número fixo de usuários virtuais simultâneos
    duration: '15s',   // Duração total do teste
};

export function setup() {
  let resLogin = realizarLogin("admin@ecommerce.local","123456");
  return resLogin.json('token');
}
export default function(data) {
  let resListarPedidos = listarPedidos(data);
  //console.log(`Status code : ${resListarPedidos.status} Body: ${resListarPedidos.body}`)
  check(resListarPedidos, { "status is 200": (res) => res.status === 200 });
}
