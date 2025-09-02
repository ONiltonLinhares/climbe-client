### Bem-vindo(a) ao **climbe-cli**

Este projeto foi meticulosamente desenvolvido com o framework **Vue 3** e o empacotador **Vite**, proporcionando um ambiente de desenvolvimento ágil e otimizado. Ele foi projetado para garantir o máximo de eficiência, desde o desenvolvimento local até a compilação final para produção.

-----

### **Configuração do Ambiente de Desenvolvimento**

Para garantir uma experiência de desenvolvimento fluida e sem interrupções, recomendamos a configuração do seu ambiente da seguinte forma:

  * **Editor de Código:** Utilize o **VSCode**, um dos editores mais populares da comunidade.
  * **Extensão Essencial:** Instale a extensão **Volar**, que oferece suporte completo para arquivos `.vue` e aprimora a inteligência de código (IntelliSense).
  * **Atenção:** Se você já tinha a extensão Vetur instalada, certifique-se de **desabilitá-la** para evitar conflitos com a Volar, que é a ferramenta recomendada para o Vue 3.

-----

### **Instalação e Execução do Projeto**

Para colocar o projeto em funcionamento, siga estes passos simples. Eles garantem que todas as dependências necessárias estejam instaladas e prontas para uso.

  * **Instalação das Dependências:** Execute o comando a seguir no terminal para baixar todos os pacotes e bibliotecas necessárias para o projeto.

    ```sh
    npm install
    ```

  * **Modo de Desenvolvimento (Hot-Reload):** Este comando é ideal para a fase de criação. Ele compila o projeto e ativa o servidor de desenvolvimento, que recarrega automaticamente o aplicativo no navegador a cada alteração no código.

    ```sh
    npm run dev
    ```

  * **Modo de Produção (Minificação):** Quando o projeto estiver pronto para ser publicado, use este comando. Ele otimiza e minifica o código, preparando-o para o melhor desempenho e carregamento mais rápido em ambiente de produção.

    ```sh
    npm run build
    ```

-----

### **Garantindo a Qualidade e Consistência do Código**

A qualidade e a padronização do código são fundamentais para a manutenção e a colaboração. Utilize as seguintes ferramentas para manter o projeto organizado:

  * **Análise de Código (Linting):** O **ESLint** é configurado para analisar o código em busca de erros, problemas de estilo e padrões inconsistentes. Para executar a análise, utilize o comando:

    ```sh
    npm run lint
    ```

  * **Formatação Automática:** O **Prettier** é responsável por formatar seu código automaticamente, garantindo que ele siga um estilo consistente em todo o projeto, independentemente de quem o esteja editando.

    ```sh
    npm run format
    ```
