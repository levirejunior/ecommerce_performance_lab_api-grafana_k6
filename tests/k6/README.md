## Testes automatizados de cara/perfomance (Grafana K6)

Conceitos aplicados:

• Rampup e Rampdown (stages)
 - Aplicado no arquivo "[listarProdutos.test.js](tests/k6/listarProdutos.test.js)" linhas 5,6,7,8,9

• Think Time (sleep)
 - Aplicado no arquivo "[cadastrarUsuario.test.js](tests/k6/cadastrarUsuario.test.js)" linha 19

• Checks
 - Aplicado no arquivo "[consultarProduto.test.js](tests/k6/consultarProduto.test.js)" linha 29

• Thresholds
 - Aplicado no arquivo "[cadastrarUsuario.test.js](tests/k6/cadastrarUsuario.test.js) linha 8

• Geração dinâmica de dados para cadastros com informações que não podem ser repetidas (exemplo: geração de dados únicos para cadastrar um usuário ou pet)
 - Aplicado no arquivo para criação do usuário randômico no cadastro "[cadastrarUsuario.test.js](tests/k6/cadastrarUsuario.test.js)" linha 15

• Reaproveitamento de dados de outra request (exemplo: utilização de um token de autenticação gerado em outra request)
 - Aplicado no arquivo para realizar o login e consultar os pedidos do usuário "[listarPedidos.test.js](tests/k6/listarPedidos.test.js)" linha 15

• Variáveis de ambiente
 - Aplicado no arquivo de helpers "[env.js](tests/k6/helpers/env.js)"

• Leitura e utilização de massa de dados de teste de arquivo externo através de shared array (Data Driven Test)
 - Aplicado no arquivo de fixtures "[massaDeDados.js](tests/k6/fixtures/massaDeDados.json)"

• Uso da função "setup"
 - Aplicado no arquivo "[listarPedidos.test.js](tests/k6/listarPedidos.test.js)" linha 10

• Criação de métricas customizadas
 - Aplicado no arquivo "[consultarProduto.test.js](tests/k6/consultarProduto.test.js)" linhas 10,11,30,31

• Aplicação de carga com modelo fechado (carga baseada em quantidade de usuários virtuais)
 - Aplicado no arquivo "[listarPedidos.test.js](tests/k6/listarPedidos.test.js)" linha 6

• Aplicação de carga com modelo aberto (carga baseada em um throughput)
 - Aplicado no arquivo "[consultarProduto.test.js](tests/k6/consultarProduto.test.js)" linha 15

• Modularização de testes
 - Aplicado em todos testes consultando e realizado chamadas de funções que constam em outros arquivos do diretório do k6.