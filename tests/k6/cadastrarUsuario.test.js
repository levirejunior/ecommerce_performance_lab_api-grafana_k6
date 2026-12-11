import { sleep, check } from 'k6';
import { criarUsuario } from './helpers/utils.js';
import cadastrarUsuario from './helpers/requests/postRegister.js';

export const options = {
  vus: 10,
  duration: '20s',
  thresholds: {
    http_req_duration: ['p(95)<500'], // 95% das requisições devem responder em menos de 500ms
    http_req_failed: ['rate<0.01'],   // Taxa de erro deve ser menor que 1%
  },
};

export default function() {
  let user = criarUsuario();
  let resCadastro = cadastrarUsuario(user.nome, user.email, user.senha);
  check(resCadastro, { "status is 201": (res) => res.status === 201 });
  sleep(1);
}