# Colocar o site dos geladinhos no ar (Google Planilha)

Leva uns 10 minutos. Use a conta Google da sua esposa (ou a sua), pelo computador.

1. Abra https://sheets.new e dê o nome **Geladinhos** para a planilha.
2. No menu, clique em **Extensões > Apps Script**.
3. No arquivo `Código.gs` que já vem aberto, apague tudo e cole o conteúdo de **Code.gs**.
4. Clique no **+** ao lado de "Arquivos" > **Script**, dê o nome `Logica` e cole o conteúdo de **Logica.gs**.
5. Clique no **+** > **HTML**, dê o nome `index` (sem .html) e cole o conteúdo de **index.html**.
6. Salve (ícone de disquete). No topo, escolha a função **configurar** e clique em **Executar**. Isso cria as abas e 8 sabores de exemplo. O Google vai pedir autorização (planilha e Google Drive, que guarda as fotos): escolha a conta, clique em "Avançado" > "Acessar Geladinhos (não seguro)" > "Permitir". É o seu próprio script, por isso o aviso.
7. Clique em **Implantar > Nova implantação** > engrenagem > **App da Web**.
   - Executar como: **Eu**
   - Quem pode acessar: **Qualquer pessoa**
   - Clique em **Implantar** e copie o link que termina em `/exec`.
8. Abra o link no celular, toque em "Vendedora" com a senha **1234** e, na aba **Ajustes**, troque a senha, coloque a chave Pix, o nome e o preço.
9. Na aba **Catálogo**, toque em **Editar** em cada sabor para colocar a foto (pode tirar na hora pelo celular), ajustar nome e preço, ou crie sabores novos. As fotos ficam na pasta "Geladinhos - fotos" do seu Google Drive.
10. Na aba **Clientes**, cadastre o pessoal. Cada um recebe uma senha de 4 números (dá pra ver depois no painel).
11. Gere um QR Code do link (por exemplo no próprio Chrome: menu > Compartilhar > Criar QR code) e cole na geladeira no lugar do QR do Pix.

As anotações aparecem na planilha, nas abas Config, Pessoas e Movimentos. Dá pra conferir por lá, mas edite com cuidado.

Se um dia trocar o código, use **Implantar > Gerenciar implantações > lápis > Nova versão** para o link continuar o mesmo.
