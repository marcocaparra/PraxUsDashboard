# PraxUs — Dashboard de gestão e análise de cobranças

O painel da PraxUs AI demonstra como um gestor poderia decidir quais cobranças priorizar, que canal usar e como adaptar a conversa ao perfil do cliente. A equipe desenvolveu o projeto no **Innovation Fest**, organizado pelo **ENIAC Lab** e pela **Sinc Finance**, e conquistou o **2º lugar entre sete equipes**.

[Abrir o dashboard](https://praxus-ai-dashboard.vercel.app/) · [Conhecer a proposta](https://praxusai.vercel.app/) · [Explorar o chatbot](https://praxus-ai-chat.vercel.app/)

**Os dados são simulados.** Os indicadores, scores e recomendações vêm de exemplos definidos no código. O painel funciona no navegador sem consultar uma carteira real, executar um modelo de IA ou enviar cobranças.

## Roteiro de demonstração

1. Em **Visão geral**, alterne entre 30, 90, 180 e 360 dias. Observe como mudam o valor em aberto e a taxa de inadimplência.
2. Abra **Demografia** e **Canais** para explorar a composição da carteira e os canais de contato.
3. Em **Scores**, compare as estimativas de resposta, pagamento e risco. Em **Segmentação**, examine os perfis Confusa, Evasivo e Receosa.
4. Compare as abordagens **Direta**, **Explicativa**, **Negociação** e **Firme** em **Estratégias**. Abra **Próximas ações** para consultar os gatilhos e as ações sugeridas para o período.

A opção **Todo o período** combina os quatro cenários. Na visão geral, a aplicação soma valores e quantidades e calcula médias simples para taxas. Como as janelas podem se sobrepor, o resultado serve para demonstrar a interface e pode contar o mesmo cliente mais de uma vez.

O sino salva a preferência de cada visão no `localStorage` do navegador. A escolha permanece após recarregar a página. Não há serviço de envio de notificações.

## Organização do código

A interface usa React 19, TypeScript, Tailwind CSS 4 e ícones Lucide React. O Vite prepara a versão de produção.

| Arquivo | Responsabilidade |
| --- | --- |
| [dashboardData.ts](src/data/dashboardData.ts) | Define os períodos, os perfis, as séries de indicadores e os planos de ação da demonstração. |
| [App.tsx](src/App.tsx) | Seleciona a visão e o período, combina os dados e controla as preferências locais. |
| [Sidebar.tsx](src/components/Sidebar.tsx) | Organiza o menu lateral e o acesso à [página institucional](https://landingpage-praxusai.vercel.app/). |
| [dashboard-ui.tsx](src/components/dashboard-ui.tsx) | Reúne componentes visuais reutilizados nas telas. |
| [format.ts](src/lib/format.ts) | Formata os valores exibidos no painel. |

## Execução local

Com Git, Node.js e npm instalados, execute os comandos abaixo. A revisão usou Node.js 26.13.0 e as versões do [arquivo de dependências travadas](package-lock.json).

```bash
git clone https://github.com/marcocaparra/PraxUsDashboard.git
cd PraxUsDashboard
npm ci
npm run dev -- --host 127.0.0.1 --strictPort
```

Abra o [painel local](http://127.0.0.1:5173/). Para encerrar o servidor, pressione Ctrl+C.

## Validação

Na raiz do projeto, execute:

```bash
npm run lint
npm run build
npm run preview -- --host 127.0.0.1 --strictPort
```

O build verifica o TypeScript e gera os arquivos estáticos em `dist/`. Abra a [prévia local](http://127.0.0.1:4173/), percorra o roteiro acima e ative o sino na visão geral. Recarregue a página e confira se a inscrição continua marcada.

## Repositórios da PraxUs

- [PraxUsLanding](https://github.com/marcocaparra/PraxUsLanding) apresenta o projeto e dá acesso às demonstrações.
- [PraxUsDashboard](https://github.com/marcocaparra/PraxUsDashboard) reúne as telas de análise para o gestor.
- [PraxUsChatbot](https://github.com/marcocaparra/PraxUsChatbot) demonstra a negociação pela perspectiva do cliente.

As aplicações têm endereços próprios. O painel utiliza os dados locais mesmo quando o chatbot está aberto em outra aba.
