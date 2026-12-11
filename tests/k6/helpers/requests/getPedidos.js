import http from 'k6/http';
import { baseUrl } from '../env.js';

function listarPedidos (uSerToken){
    return http.get(`${baseUrl}/orders`,
        {
            headers: {
                Authorization: `Bearer ${uSerToken}`
            }
        }
    );
};

export { listarPedidos };
