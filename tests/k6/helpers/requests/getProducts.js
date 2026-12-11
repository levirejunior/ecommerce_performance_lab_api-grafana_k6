import http from 'k6/http';
import { baseUrl } from '../env.js';

function listarProdutosSemFiltros (){
    return http.get(`${baseUrl}/products`);
};

function listarProdutosComFiltros (category,minPrice,maxPrice,search,page,limit){
    return http.get(
        `${baseUrl}/products`,
        JSON.stringify({
            category: category,
            minPrice: minPrice,
            maxPrice: maxPrice,
            search: search,
            page: page,
            limit: limit,
        })
      );
};

function consultarProdutoPorId (id){
    return http.get(`${baseUrl}/products/${id}`);
};

export { listarProdutosSemFiltros, listarProdutosComFiltros, consultarProdutoPorId };
