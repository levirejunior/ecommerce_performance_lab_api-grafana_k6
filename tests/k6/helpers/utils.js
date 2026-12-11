import exec from 'k6/execution';
//import http from 'k6/http';
//import faker from 'k6/x/faker';

function criarUsuario (){
    return {
        nome: `usuario_${exec.vu.idInTest}_${exec.vu.iterationInInstance}_${Date.now()}`,
        email: `email_${exec.vu.idInTest}_${exec.vu.iterationInInstance}_${Date.now()}@gmail.com`,
        senha : "123456" 
    };
};
export { criarUsuario };