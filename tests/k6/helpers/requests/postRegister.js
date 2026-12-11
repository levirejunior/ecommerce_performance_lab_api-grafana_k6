import http from 'k6/http';
import { baseUrl } from '../env.js';

function cadastrarUsuario (name, email, senha){
    return http.post(
        `${baseUrl}/auth/register`,
            JSON.stringify({
                name: name,
                email: email,
                password: senha
            }),
        {
            headers: {
                'Content-Type': 'application/json'
            }
        }
      );
}

export default cadastrarUsuario;