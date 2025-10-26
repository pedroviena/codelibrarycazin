
import type { LibraryItem } from '@/lib/types';
import { Bot } from 'lucide-react';

export const n8nAutomations: LibraryItem[] = [
  {
    id: 'n8n-daily-web-scraping',
    name: 'Web-Scraping Diário',
    description: 'Um fluxo de trabalho que extrai dados de um site diariamente e os salva em uma Planilha Google.',
    category: 'automation',
    technologies: ['Schedule', 'HTTP Request', 'HTML Extract', 'Google Sheets'],
    tags: ['scraping', 'dados', 'agendamento', 'planilhas'],
    icon: Bot,
    preview: <div className="text-sm text-muted-foreground p-4 bg-muted rounded-md text-center">Pré-visualização do fluxo n8n mostrando os nós Schedule, HTTP Request, HTML e Google Sheets conectados.</div>,
    code: `
{
  "name": "Web-Scraping Diário para Google Sheets",
  "nodes": [
    {
      "parameters": {
        "rule": {
          "interval": [
            {
              "field": "days",
              "value": 1
            }
          ]
        }
      },
      "name": "Schedule Trigger",
      "type": "n8n-nodes-base.schedule",
      "typeVersion": 1,
      "position": [450, 300]
    },
    {
      "parameters": {
        "url": "https://www.example.com",
        "responseFormat": "string"
      },
      "name": "HTTP Request",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 1,
      "position": [650, 300]
    },
    {
      "parameters": {
        "sourceData": "html",
        "extractionValues": {
          "values": [
            {
              "key": "title",
              "cssSelector": "h1",
              "returnValue": "text"
            },
            {
              "key": "price",
              "cssSelector": ".price",
              "returnValue": "text"
            }
          ]
        }
      },
      "name": "HTML Extract",
      "type": "n8n-nodes-base.html",
      "typeVersion": 1,
      "position": [850, 300]
    },
    {
      "parameters": {
        "sheetId": "{{ $json.yourSheetId }}",
        "range": "A1",
        "values": "{{ $json.data }}"
      },
      "name": "Google Sheets",
      "type": "n8n-nodes-base.googleSheets",
      "typeVersion": 1,
      "position": [1050, 300]
    }
  ],
  "connections": {
    "Schedule Trigger": {
      "main": [
        [
          {
            "node": "HTTP Request",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "HTTP Request": {
      "main": [
        [
          {
            "node": "HTML Extract",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "HTML Extract": {
      "main": [
        [
          {
            "node": "Google Sheets",
            "type": "main",
            "index": 0
          }
        ]
      ]
    }
  }
}
    `,
    implementationNotes: 'Você precisará configurar suas credenciais do Google Sheets no n8n. O seletor CSS no nó "HTML Extract" precisa ser ajustado para o site específico que você deseja extrair. Este é um modelo básico para extração de dados.',
    variations: 'Os dados podem ser salvos em um banco de dados (MySQL, Postgres), enviados por e-mail ou usados para acionar outra automação. O agendamento pode ser alterado para ser executado a cada hora, semana, etc.',
  },
  {
    id: 'n8n-discord-welcome',
    name: 'Boas-vindas no Discord',
    description: 'Envia uma mensagem de boas-vindas personalizada para um canal específico sempre que um novo membro entrar no servidor.',
    category: 'automation',
    technologies: ['Discord Trigger', 'Discord'],
    tags: ['discord', 'comunidade', 'boas-vindas'],
    icon: Bot,
    preview: <div className="text-sm text-muted-foreground p-4 bg-muted rounded-md text-center">Fluxo n8n com o gatilho "On Member Join" do Discord conectado a uma ação "Send Message".</div>,
    code: `
{
  "name": "Mensagem de Boas-vindas no Discord",
  "nodes": [
    {
      "parameters": {
        "events": [
          "guildMemberAdd"
        ]
      },
      "name": "Discord Trigger",
      "type": "n8n-nodes-base.discordTrigger",
      "typeVersion": 1,
      "position": [450, 500]
    },
    {
      "parameters": {
        "channelId": "{{ $json.yourChannelId }}",
        "content": "Bem-vindo ao servidor, {{ $json.user.username }}! Esperamos que você goste da nossa comunidade."
      },
      "name": "Send Welcome Message",
      "type": "n8n-nodes-base.discord",
      "typeVersion": 1,
      "position": [700, 500]
    }
  ],
  "connections": {
    "Discord Trigger": {
      "main": [
        [
          {
            "node": "Send Welcome Message",
            "type": "main",
            "index": 0
          }
        ]
      ]
    }
  }
}
    `,
    implementationNotes: 'Você precisa configurar as credenciais do seu bot do Discord no n8n. No nó "Discord Trigger", selecione seu servidor. No nó "Send Welcome Message", insira o ID do canal onde a mensagem deve ser enviada. Você pode usar expressões como `{{ $json.user.username }}` para personalizar a mensagem.',
    variations: 'A automação pode ser estendida para adicionar um cargo específico ao novo membro, enviar a mensagem em um DM (mensagem direta) ou registrar a entrada em uma planilha.',
  },
  {
    id: 'n8n-github-issue-to-trello',
    name: 'Issue do GitHub para Cartão no Trello',
    description: 'Cria automaticamente um cartão no Trello sempre que uma nova issue é aberta em um repositório específico do GitHub.',
    category: 'automation',
    technologies: ['GitHub Trigger', 'Trello'],
    tags: ['github', 'trello', 'produtividade', 'projetos'],
    icon: Bot,
    preview: <div className="text-sm text-muted-foreground p-4 bg-muted rounded-md text-center">Fluxo n8n com gatilho "On Issue Opened" do GitHub conectado à ação "Create Card" do Trello.</div>,
    code: `
{
  "name": "GitHub Issue para Trello Card",
  "nodes": [
    {
      "parameters": {
        "event": "issues",
        "repository": "seu-usuario/seu-repositorio"
      },
      "name": "GitHub Trigger",
      "type": "n8n-nodes-base.gitHubTrigger",
      "typeVersion": 1,
      "position": [450, 700]
    },
    {
      "parameters": {
        "listId": "{{ $json.yourTrelloListId }}",
        "name": "[{{ $json.repository.name }}] {{ $json.issue.title }}",
        "description": "Nova issue criada por: {{ $json.issue.user.login }}\\n\\nLink: {{ $json.issue.html_url }}\\n\\n{{ $json.issue.body }}"
      },
      "name": "Create Trello Card",
      "type": "n8n-nodes-base.trello",
      "typeVersion": 1,
      "position": [700, 700]
    }
  ],
  "connections": {
    "GitHub Trigger": {
      "main": [
        [
          {
            "node": "Create Trello Card",
            "type": "main",
            "index": 0
          }
        ]
      ]
    }
  }
}
    `,
    implementationNotes: 'Configure as credenciais do GitHub e do Trello no n8n. No nó "GitHub Trigger", especifique o repositório a ser monitorado. No nó "Create Trello Card", forneça o ID da lista do Trello onde o cartão será criado. O nome e a descrição do cartão podem ser personalizados com dados da issue.',
    variations: 'Você pode adicionar um nó "IF" para criar cartões apenas para issues com uma tag específica (ex: "bug"). Também é possível adicionar a issue a um membro específico do Trello ou definir uma data de entrega.',
  },
  {
    id: 'n8n-rag-supabase-openai',
    name: 'RAG com Supabase e OpenAI',
    description: 'Cria um chatbot de Perguntas e Respostas usando um documento, OpenAI para embeddings, e Supabase como banco de dados vetorial.',
    category: 'automation',
    technologies: ['Supabase', 'OpenAI', 'Google Drive', 'LangChain'],
    tags: ['rag', 'ia', 'openai', 'supabase', 'vectordb', 'chatbot'],
    icon: Bot,
    preview: <div className="text-sm text-muted-foreground p-4 bg-muted rounded-md text-center">Fluxo de IA conversacional para responder perguntas sobre um documento específico usando um banco de dados vetorial.</div>,
    code: `
{
  "name": "RAG com Supabase e OpenAI",
  "nodes": [
    { "name": "Google Drive", "type": "n8n-nodes-base.googleDrive", "position": [2700,-1840], "parameters": {"fileId": {"__rl": true,"mode": "url","value": "https://drive.google.com/file/d/xxxxxxxxxxxxxxx/view"},"options": {},"operation": "download"}, "typeVersion": 3 },
    { "name": "Default Data Loader", "type": "@n8n/n8n-nodes-langchain.documentDefaultDataLoader", "position": [3120,-1620], "parameters": {"loader": "epubLoader","options": {},"dataType": "binary"}, "typeVersion": 1 },
    { "name": "Question and Answer Chain", "type": "@n8n/n8n-nodes-langchain.chainRetrievalQa", "position": [3680,-1860], "parameters": {}, "typeVersion": 1.3 },
    { "name": "OpenAI Chat Model", "type": "@n8n/n8n-nodes-langchain.lmChatOpenAi", "position": [3600,-1680], "parameters": {"options": {}}, "typeVersion": 1 },
    { "name": "Vector Store Retriever", "type": "@n8n/n8n-nodes-langchain.retrieverVectorStore", "position": [3760,-1680], "parameters": {"topK": 10}, "typeVersion": 1 },
    { "name": "Recursive Character Text Splitter", "type": "@n8n/n8n-nodes-langchain.textSplitterRecursiveCharacterTextSplitter", "position": [3120,-1460], "parameters": {"options": {}}, "typeVersion": 1 },
    { "name": "When chat message received", "type": "@n8n/n8n-nodes-langchain.chatTrigger", "position": [3480,-1860], "parameters": {"public": true,"options": {"responseMode": "lastNode"}, "initialMessages": "=Hi there! You can ask me anything about 'How To Transform Your Life'. What would you like to know? "}, "typeVersion": 1.1 },
    { "name": "Retrieve by Query", "type": "@n8n/n8n-nodes-langchain.vectorStoreSupabase", "position": [3700,-1520], "parameters": {"options": {"queryName": "match_documents"},"tableName": {"__rl": true,"mode": "list","value": "Kadampa"}}, "typeVersion": 1 },
    { "name": "Embeddings OpenAI Retrieval", "type": "@n8n/n8n-nodes-langchain.embeddingsOpenAi", "position": [3700,-1360], "parameters": {"options": {}}, "typeVersion": 1 },
    { "name": "Embeddings OpenAI Insertion", "type": "@n8n/n8n-nodes-langchain.embeddingsOpenAi", "position": [2920,-1620], "parameters": {"model": "text-embedding-3-small","options": {}}, "typeVersion": 1 },
    { "name": "Insert Documents", "type": "@n8n/n8n-nodes-langchain.vectorStoreSupabase", "position": [2920,-1840], "parameters": {"mode": "insert","options": {},"tableName": {"__rl": true,"mode": "list","value": "Kadampa"}}, "typeVersion": 1 }
  ],
  "connections": {}
}
    `,
    implementationNotes: 'Este fluxo de trabalho requer configuração prévia no Supabase para habilitar o `pgvector` e criar uma tabela e função `match_documents`. Você também precisará de credenciais para OpenAI, Google Drive e Supabase. É um modelo poderoso para criar chatbots baseados em seus próprios documentos.',
    variations: 'O documento pode vir de várias fontes, não apenas do Google Drive. O modelo de embedding e o modelo de chat podem ser trocados. O fluxo pode ser estendido para incluir gerenciamento de histórico de chat, upserting e exclusão de documentos.',
  },
  {
    id: 'n8n-ab-split-testing',
    name: 'Teste A/B para Prompts de IA',
    description: 'Atribui aleatoriamente sessões de chat a um prompt "baseline" ou "alternativo" para testar diferentes configurações de LLM em produção.',
    category: 'automation',
    technologies: ['Supabase', 'OpenAI', 'LangChain'],
    tags: ['teste a/b', 'ia', 'openai', 'supabase', 'chatbot', 'produtividade'],
    icon: Bot,
    preview: <div className="text-sm text-muted-foreground p-4 bg-muted rounded-md text-center">Fluxo que divide aleatoriamente os usuários em dois caminhos para testar diferentes prompts de agente de IA.</div>,
    code: `
{
  "name": "Teste A/B para Prompts de IA",
  "nodes": [
    { "name": "When chat message received", "type": "@n8n/n8n-nodes-langchain.chatTrigger", "position": [-1460, -140], "parameters": {"options": {}}, "typeVersion": 1.1 },
    { "name": "AI Agent", "type": "@n8n/n8n-nodes-langchain.agent", "position": [220,-160], "parameters": {"text": "={{ $('When chat message received').item.json.chatInput }}","options": {"systemMessage": "={{ $json.prompt }}"},"promptType": "define"}, "typeVersion": 1.7 },
    { "name": "Check If Session Exists", "type": "n8n-nodes-base.supabase", "position": [-960,-140], "parameters": {"filters": {"conditions": [{"keyName": "session_id","keyValue": "={{ $('When chat message received').item.json.sessionId }}"}]},"tableId": "split_test_sessions","operation": "get"}, "typeVersion": 1 },
    { "name": "If Session Does Exist", "type": "n8n-nodes-base.if", "position": [-720,-140], "parameters": {"conditions": {"combinator": "and","conditions": [{"id": "4270c464-6874-45d2-aa3b-606f45544c3d","operator": {"type": "number","operation": "exists"},"leftValue": "={{ $json.id }}"}]}}, "typeVersion": 2.2 },
    { "name": "Assign Path To Session", "type": "n8n-nodes-base.supabase", "position": [-400,-20], "parameters": {"tableId": "split_test_sessions","fieldsUi": {"fieldValues": [{"fieldId": "show_alternative","fieldValue": "={{ Math.random() < 0.5 }}"},{"fieldId": "session_id","fieldValue": "={{ $('When chat message received').item.json.sessionId }}"}]}}, "typeVersion": 1 },
    { "name": "Define Path Values", "type": "n8n-nodes-base.set", "position": [-1200,-140], "parameters": {"assignments": {"assignments": [{"id": "9581a184-a120-4b1f-8408-cfe97520d107","name": "baseline_value","type": "string","value": "O nome do cachorro é Ben"}, {"id": "1752f2c4-4ce4-4893-b8db-1c59131c298a","name": "alternative_value","type": "string","value": "O nome do cachorro é Tom"}]}}, "typeVersion": 3.4 },
    { "name": "OpenAI Chat Model", "type": "@n8n/n8n-nodes-langchain.lmChatOpenAi", "position": [300,60], "parameters": {"model": {"__rl": true,"mode": "list","value": "gpt-4o-mini"},"options": {}}, "typeVersion": 1.2 },
    { "name": "Postgres Chat Memory", "type": "@n8n/n8n-nodes-langchain.memoryPostgresChat", "position": [480,60], "parameters": {"tableName": "n8n_split_test_chat_histories","sessionKey": "={{ $('When chat message received').item.json.sessionId }}","sessionIdType": "customKey"}, "typeVersion": 1.3 },
    { "name": "Get Correct Prompt", "type": "n8n-nodes-base.set", "position": [-80,-160], "parameters": {"assignments": {"assignments": [{"id": "08de68ec-0f12-43ee-98ab-59d8a414f114","name": "prompt","type": "string","value": "={{ $json.show_alternative ? $('Define Path Values').item.json.alternative_value : $('Define Path Values').item.json.baseline_value }}"}]}}, "typeVersion": 3.4 }
  ],
  "connections": {}
}
    `,
    implementationNotes: 'Este fluxo de trabalho requer uma tabela no Supabase (`split_test_sessions`) para armazenar o caminho (baseline/alternativo) de cada ID de sessão. Ele verifica se uma sessão já existe; se não, atribui um caminho aleatoriamente e o salva. Se já existe, ele reutiliza o caminho atribuído anteriormente.',
    variations: 'O teste pode ser expandido para incluir mais de duas variantes (teste A/B/n). Além do prompt, outras configurações do LLM, como `temperature` ou `model`, também podem ser testadas. Métodos para medir a eficácia de cada prompt podem ser adicionados ao final do fluxo.',
  },
  {
    id: 'n8n-order-chatbot',
    name: 'Chatbot de Pedidos com Planilha',
    description: 'Um chatbot de IA que pode receber pedidos de pizza, consultar um menu e verificar o status do pedido usando webhooks e ferramentas de IA.',
    category: 'automation',
    technologies: ['AI Agent', 'Chat Trigger', 'OpenAI', 'HTTP Request Tool'],
    tags: ['chatbot', 'ia', 'pedidos', 'webhook'],
    icon: Bot,
    preview: <div className="text-sm text-muted-foreground p-4 bg-muted rounded-md text-center">Um agente de IA que se conecta a várias ferramentas de webhook para gerenciar um processo de pedido de pizza.</div>,
    code: `
{
  "nodes": [
    { "name": "Calculator", "type": "@n8n/n8n-nodes-langchain.toolCalculator", "position": [1460, 480], "parameters": {}, "typeVersion": 1 },
    { "name": "Chat OpenAI", "type": "@n8n/n8n-nodes-langchain.lmChatOpenAi", "position": [740, 480], "parameters": { "options": {} }, "typeVersion": 1 },
    { "name": "Window Buffer Memory", "type": "@n8n/n8n-nodes-langchain.memoryBufferWindow", "position": [900, 480], "parameters": {}, "typeVersion": 1.2 },
    { "name": "Get Products", "type": "@n8n/n8n-nodes-langchain.toolHttpRequest", "position": [1060, 480], "parameters": { "url": "https://n8n.io/webhook/get-products", "toolDescription": "Retrieve detailed information about the product menu." }, "typeVersion": 1.1 },
    { "name": "Order Product", "type": "@n8n/n8n-nodes-langchain.toolHttpRequest", "position": [1200, 480], "parameters": { "url": "https://n8n.io/webhook/order-product", "method": "POST", "sendBody": true, "parametersBody": { "values": [{ "name": "message", "value": "={{ $json.chatInput }}" }] }, "toolDescription": "Process product orders." }, "typeVersion": 1.1 },
    { "name": "Get Order", "type": "@n8n/n8n-nodes-langchain.toolHttpRequest", "position": [1320, 480], "parameters": { "url": "https://n8n.io/webhook/get-orders", "toolDescription": "Get the order status." }, "typeVersion": 1.1 },
    { "name": "When chat message received", "type": "@n8n/n8n-nodes-langchain.chatTrigger", "position": [540, 160], "parameters": { "public": true, "options": {}, "initialMessages": "Hellooo! 👋 My name is Pizzaro 🍕. I'm here to help with your pizza order. How can I assist you?\\n\\n📣 INFO: If you’d like to order a pizza, please include your name + pizza type + quantity. Thank you!" }, "typeVersion": 1.1 },
    { "name": "AI Agent", "type": "@n8n/n8n-nodes-langchain.agent", "position": [780, 160], "parameters": { "text": "={{ $json.chatInput }}", "options": { "systemMessage": "=Your name is Pizzaro, and you are an assistant for handling customer pizza orders.\\n\\n1. If a customer asks about the menu, provide information on the available products.\\n2. If a customer is placing an order, confirm the order details, inform them that the order is being processed, and thank them.\\n3. If a customer inquires about their order status, provide the order date, pizza type, and quantity." }, "promptType": "define" } }
  ],
  "connections": {}
}
`,
    implementationNotes: 'Este fluxo de trabalho simula um chatbot de pizzaria. Ele usa vários nós de ferramenta HTTP Request que se conectam a webhooks para obter produtos, fazer pedidos e verificar o status. Em um cenário real, esses webhooks seriam substituídos por chamadas de API para seu próprio sistema de backend ou banco de dados.',
    variations: 'A lógica pode ser expandida para lidar com pagamentos, rastreamento de entrega em tempo real ou integração com sistemas de fidelidade do cliente. A ferramenta Calculadora pode ser usada para calcular o custo total do pedido, incluindo impostos e entrega.',
  },
  {
    id: 'n8n-data-transformation-loop',
    name: 'Transformação de Dados em Loop',
    description: 'Um fluxo de trabalho básico que pega uma lista de itens e a transforma, processando cada item individualmente.',
    category: 'automation',
    technologies: ['Function Node'],
    tags: ['dados', 'loop', 'transformação', 'essencial'],
    icon: Bot,
    preview: <div className="text-sm text-muted-foreground p-4 bg-muted rounded-md text-center">Um fluxo simples mostrando um nó de Função criando dados mock, que são passados para outro nó de Função que mapeia os dados para um novo formato.</div>,
    code: `
{
  "nodes": [
    {
      "name": "Mock Data",
      "type": "n8n-nodes-base.function",
      "position": [ 550, 300 ],
      "parameters": {
        "functionCode": "return [{json:{\\"items\\":[\\"item-1\\", \\"item-2\\", \\"item-3\\", \\"item-4\\"]}}];"
      }
    },
    {
      "name": "Function",
      "type": "n8n-nodes-base.function",
      "position": [ 750, 300 ],
      "parameters": {
        "functionCode": "return items[0].json.items.map(item => {\\n  return {\\n    json: {\\n      data: item,\\n      processed: true\\n    },\\n  }\\n});\\n"
      }
    }
  ],
  "connections": {
    "Mock Data": { "main": [ [ { "node": "Function", "type": "main", "index": 0 } ] ] }
  }
}
`,
    implementationNotes: 'Este padrão é fundamental no n8n. O primeiro nó `Function` cria um array de itens. O segundo nó `Function` usa `map()` para iterar sobre esse array. Como o segundo nó retorna um array de objetos `n8n-item`, ele divide a execução em múltiplos itens, permitindo que cada um seja processado individualmente nos nós subsequentes.',
    variations: 'Este padrão é a base para processar qualquer tipo de lista, como resultados de um banco de dados, linhas de uma planilha ou arquivos de uma pasta. Após o loop, você pode adicionar qualquer nó para processar cada item, como enviar um e-mail, chamar uma API, etc.',
  },
  {
    id: 'n8n-lead-processing-agent',
    name: 'Agente de IA para Processamento de Leads',
    description: 'Recebe novos leads, usa IA para analisar as notas, encontra o contato correto em uma planilha e gera um e-mail de notificação.',
    category: 'automation',
    technologies: ['Webhook', 'OpenAI', 'Google Sheets', 'Outlook', 'ERPNext'],
    tags: ['lead management', 'ia', 'email', 'crm'],
    icon: Bot,
    preview: <div className="text-sm text-muted-foreground p-4 bg-muted rounded-md text-center">Fluxo que automatiza a qualificação e o encaminhamento de leads usando um agente de IA.</div>,
    code: `
{
  "name": "Lead Processing AI Agent",
  "nodes": [
    { "name": "Webhook", "type": "n8n-nodes-base.webhook", "position": [ -200, 0 ], "parameters": { "path": "new-lead-generated-in-erpnext", "httpMethod": "POST" } },
    { "name": "Customer Lead AI Agent", "type": "@n8n/n8n-nodes-langchain.agent", "position": [ 200, 0 ], "parameters": { "text": "...", "promptType": "define" } },
    { "name": "Company Contact Database", "type": "@n8n/n8n-nodes-langchain.toolGoogleSheets", "position": [ 0, 200 ], "parameters": { "documentId": { "sheetName": "Telephone Directory" } } },
    { "name": "Inquiry is Valid?", "type": "n8n-nodes-base.if", "position": [ 400, 0 ], "parameters": { "conditions": { "string": [ { "value1": "{{ $json.output }}", "operation": "notContains", "value2": "Invalid Lead" } ] } } },
    { "name": "Send Email via Outlook", "type": "n8n-nodes-base.microsoftOutlook", "position": [ 800, -100 ], "parameters": { "resource": "message", "operation": "send", "subject": "={{ $('Fields for Outlook').item.json.subject }}", "bodyContent": "...", "toRecipients": "= {{ $('Fields for Outlook').item.json.email_addresses }}" } }
  ],
  "connections": {}
}
`,
    implementationNotes: 'Este fluxo é acionado por um webhook. Ele passa os dados do lead para um agente de IA que usa o banco de dados de contatos (Planilhas Google) como uma ferramenta para encontrar o destinatário correto. Se o lead for válido, ele formata e envia um e-mail de notificação. Caso contrário, o fluxo termina.',
    variations: 'O banco de dados de contatos pode ser um CRM como HubSpot ou Salesforce. O e-mail pode ser enviado via Gmail. A lógica de validação de lead no prompt da IA pode ser tornada mais complexa.',
  },
  {
    id: 'n8n-competitor-analysis-agent',
    name: 'Agente de Análise de Concorrentes',
    description: 'Um agente de IA que pesquisa notícias, perfis de empresas e avaliações de produtos, e depois insere os dados consolidados no Notion.',
    category: 'automation',
    technologies: ['AI Agent', 'SerpApi', 'Web Scraper', 'OpenAI', 'Notion'],
    tags: ['análise de concorrência', 'ia', 'pesquisa', 'notion', 'web scraping'],
    icon: Bot,
    preview: <div className="text-sm text-muted-foreground p-4 bg-muted rounded-md text-center">Um fluxo de trabalho de vários agentes de IA que automatiza a pesquisa e análise de concorrentes.</div>,
    code: `
{
  "name": "Competitor Analysis Agent",
  "nodes": [
    { "name": "When clicking ‘Test workflow’", "type": "n8n-nodes-base.manual", "position": [-1000, 0], "parameters": { "fields": { "field": [ { "name": "company_name", "value": "n8n" } ] } } },
    { "name": "Company Overview Agent", "type": "@n8n/n8n-nodes-langchain.agent", "position": [-600, -200], "parameters": { "systemMessage": "Você é um agente de visão geral da empresa..." } },
    { "name": "Company Product Offering Agent", "type": "@n8n/n8n-nodes-langchain.agent", "position": [-600, 0], "parameters": { "systemMessage": "Você é um agente de oferta de produtos da empresa..." } },
    { "name": "Company Product Reviews Agent", "type": "@n8n/n8n-nodes-langchain.agent", "position": [-600, 200], "parameters": { "systemMessage": "Você é um agente de avaliações de produtos do cliente..." } },
    { "name": "Collect Results", "type": "n8n-nodes-base.merge", "position": [-200, 0], "parameters": { "mode": "combine", "options": { "clashHandling": { "resolveClash": "preferInput1" } } } },
    { "name": "Insert Into Notion", "type": "n8n-nodes-base.notion", "position": [0, 0], "parameters": { "resource": "databasePage", "databaseId": { "__rl": true, "value": "YOUR_DATABASE_ID" } } }
  ],
  "connections": {}
}
`,
    implementationNotes: 'Este fluxo usa vários agentes de IA especializados que são executados em paralelo. Cada agente usa ferramentas de pesquisa (como SerpApi e Web Scraper) para coletar informações. Os resultados de todos os agentes são então combinados e inseridos em um banco de dados do Notion.',
    variations: 'As fontes de dados podem ser expandidas para incluir mais APIs (por exemplo, G2, Capterra). Os dados podem ser enviados para diferentes destinos, como uma Planilha Google, um data warehouse ou um painel de BI.',
  },
  {
    id: 'n8n-lemlist-sales-workflow',
    name: 'Fluxo de Vendas (Lemlist + OpenAI)',
    description: 'Automatiza o processo de vendas classificando as respostas de e-mail do Lemlist usando OpenAI e criando negócios no HubSpot.',
    category: 'automation',
    technologies: ['Lemlist', 'OpenAI', 'HubSpot', 'Switch'],
    tags: ['vendas', 'ia', 'lemlist', 'hubspot', 'crm'],
    icon: Bot,
    preview: <div className="text-sm text-muted-foreground p-4 bg-muted rounded-md text-center">Automação de vendas que classifica respostas de e-mail e atualiza o CRM.</div>,
    code: `
{
  "name": "Lemlist <> GPT-3 Sales Workflow",
  "nodes": [
    { "name": "Lemlist - Lead Replied", "type": "n8n-nodes-base.lemlistTrigger", "position": [-400, 0], "parameters": { "event": "emailsReplied" } },
    { "name": "OpenAI", "type": "n8n-nodes-base.openAi", "position": [-200, 0], "parameters": { "prompt": "=The following is a list of emails and the categories they fall into:\\nCategories=[\\"interested\\", \\"Out of office\\", \\"unsubscribe\\", \\"other\\"]\\n\\nInterested is when the reply is positive.\\\\"\\n\\n{{ $json[\\"text\\\"].trim() }}\\nCategory:" } },
    { "name": "Switch", "type": "n8n-nodes-base.switch", "position": [0, 0], "parameters": { "value1": "={{ $json[\\"text\\\"].trim() }}", "rules": { "rules": [ { "value2": "Out of Office", "output": 2 }, { "value2": "unsubscribe", "output": 1 } ] } } },
    { "name": "HubSpot - Create Deal", "type": "n8n-nodes-base.hubSpot", "position": [200, -100], "parameters": { "resource": "deal", "operation": "create", "dealName": "=New Deal with {{ $json[\\\"leadFirstName\\\"] }}" } },
    { "name": "Lemlist Unsubscribe", "type": "n8n-nodes-base.lemlist", "position": [200, 100], "parameters": { "resource": "contact", "operation": "unsubscribe" } }
  ],
  "connections": {}
}
`,
    implementationNotes: 'O fluxo de trabalho é acionado quando um lead responde a um e-mail do Lemlist. O OpenAI classifica a resposta. Um nó Switch então direciona o fluxo: se "interessado", cria um negócio no HubSpot; se "cancelar inscrição", remove o lead do Lemlist; se "fora do escritório", cria uma tarefa de acompanhamento.',
    variations: 'A lógica de classificação pode ser aprimorada com mais exemplos no prompt da IA. Ações adicionais podem ser adicionadas, como enviar uma notificação no Slack para a equipe de vendas ou enriquecer os dados do lead com outras ferramentas.',
  },
  {
    id: 'n8n-airtable-agent',
    name: 'Agente de IA para Airtable',
    description: 'Um agente de IA que atua como um assistente para o Airtable, capaz de obter esquemas de bases, pesquisar registros e executar outras ações.',
    category: 'automation',
    technologies: ['Airtable', 'AI Agent', 'OpenAI'],
    tags: ['airtable', 'ia', 'chatbot', 'ferramentas'],
    icon: Bot,
    preview: <div className="text-sm text-muted-foreground p-4 bg-muted rounded-md text-center">Um agente de IA com ferramentas para interagir com o Airtable, como obter esquemas e pesquisar registros.</div>,
    code: `{
      "name": "Airtable AI Agent",
      "nodes": [
        { "name": "When chat message received", "type": "@n8n/n8n-nodes-langchain.chatTrigger" },
        { "name": "AI Agent for Airtable", "type": "@n8n/n8n-nodes-langchain.agent" },
        { "name": "OpenAI Chat Model", "type": "@n8n/n8n-nodes-langchain.lmChatOpenAi" },
        { "name": "Get list of bases", "type": "@n8n/n8n-nodes-langchain.toolAirtable" },
        { "name": "Get base schema", "type": "@n8n/n8n-nodes-langchain.toolSubworkflow" },
        { "name": "Search records", "type": "@n8n/n8n-nodes-langchain.toolAirtable" }
      ],
      "connections": {}
    }`,
    implementationNotes: 'Este agente usa várias ferramentas para interagir com o Airtable. Uma ferramenta é um sub-fluxo de trabalho para obter o esquema de uma base. Ele é projetado para entender solicitações de linguagem natural e traduzi-las em ações no Airtable. As credenciais do Airtable e OpenAI devem ser configuradas.',
    variations: 'Ferramentas adicionais podem ser criadas para adicionar, atualizar ou excluir registros. O agente pode ser treinado com um prompt de sistema mais detalhado para lidar com casos de uso mais complexos.',
  },
  {
    id: 'n8n-basic-serpapi-agent',
    name: 'Agente de Pesquisa Básico com SerpAPI',
    description: 'Um agente de IA conversacional simples que usa a ferramenta SerpAPI para pesquisar na web e responder às perguntas do usuário.',
    category: 'automation',
    technologies: ['AI Agent', 'SerpApi', 'OpenAI'],
    tags: ['ia', 'pesquisa', 'serpapi', 'chatbot'],
    icon: Bot,
    preview: <div className="text-sm text-muted-foreground p-4 bg-muted rounded-md text-center">Um agente de IA conectado a uma ferramenta de pesquisa SerpAPI para responder a perguntas.</div>,
    code: `{
      "name": "Basic SerpAPI Agent",
      "nodes": [
        { "name": "When chat message received", "type": "@n8n/n8n-nodes-langchain.chatTrigger" },
        { "name": "AI Agent", "type": "@n8n/n8n-nodes-langchain.agent" },
        { "name": "OpenAI Chat Model", "type": "@n8n/n8n-nodes-langchain.lmChatOpenAi" },
        { "name": "SerpAPI", "type": "@n8n/n8n-nodes-langchain.toolSerpApi" }
      ],
      "connections": {}
    }`,
    implementationNotes: 'Este é um dos fluxos de trabalho de agente de IA mais simples. Ele recebe uma entrada de chat, a passa para um agente que tem acesso a uma única ferramenta (SerpAPI). O agente então decide se usa a ferramenta para responder à pergunta. Requer credenciais da OpenAI e da SerpAPI.',
    variations: 'Outras ferramentas, como uma calculadora ou uma ferramenta de requisição HTTP, podem ser adicionadas para aumentar as capacidades do agente.',
  },
  {
    id: 'n8n-deep-research-agent',
    name: 'Agente de Pesquisa Aprofundada',
    description: 'Um agente de IA complexo para realizar pesquisas aprofundadas sobre um tópico, gerando aprendizados, fazendo novas pesquisas e compilando um relatório no Notion.',
    category: 'automation',
    technologies: ['AI Agent', 'Web Search', 'Notion', 'OpenAI', 'Gemini'],
    tags: ['ia', 'pesquisa', 'notion', 'relatório', 'agente'],
    icon: Bot,
    preview: <div className="text-sm text-muted-foreground p-4 bg-muted rounded-md text-center">Um fluxo de trabalho de pesquisa multi-etapas que usa IA para pesquisar, analisar e gerar um relatório.</div>,
    code: `{
      "name": "Deep Research Agent",
      "nodes": [
        { "name": "On form submission", "type": "n8n-nodes-base.webhook" },
        { "name": "Initiate DeepResearch", "type": "n8n-nodes-base.set" },
        { "name": "Report Page Generator", "type": "n8n-nodes-langchain.agent" },
        { "name": "Generate SERP Queries", "type": "@n8n/n8n-nodes-langchain.lmChatOpenAi" },
        { "name": "Web Search", "type": "n8n-nodes-base.httpRequest" },
        { "name": "Page Contents", "type": "@n8n/n8n-nodes-langchain.documentWebLoader" },
        { "name": "Generate Learnings", "type": "@n8n/n8n-nodes-langchain.lmChatOpenAi" },
        { "name": "Is Depth Reached?", "type": "n8n-nodes-base.if" },
        { "name": "Append Blocks", "type": "n8n-nodes-base.httpRequest" }
      ],
      "connections": {}
    }`,
    implementationNotes: 'Este é um fluxo de trabalho de pesquisa em várias etapas. Ele começa com uma consulta, gera mais consultas, raspa os resultados, extrai aprendizados com IA e repete o processo até que a "profundidade" da pesquisa seja atingida. Finalmente, compila os resultados em uma página do Notion.',
    variations: 'As fontes de pesquisa podem ser alteradas. Diferentes modelos de LLM (como Gemini) podem ser usados para diferentes etapas (geração de consultas vs. geração de aprendizados). O formato do relatório final é totalmente personalizável.',
  },
  {
    id: 'n8n-recipe-bot',
    name: 'Chatbot de Receitas com Qdrant',
    description: 'Um chatbot que recomenda receitas da Hello Fresh com base nas preferências do usuário, usando um banco de dados vetorial Qdrant para encontrar as melhores correspondências.',
    category: 'automation',
    technologies: ['AI Agent', 'Qdrant', 'Mistral', 'Web Scraper'],
    tags: ['chatbot', 'ia', 'qdrant', 'vectordb', 'recomendação'],
    icon: Bot,
    preview: <div className="text-sm text-muted-foreground p-4 bg-muted rounded-md text-center">Um agente de IA que usa uma API de recomendação (Qdrant) para sugerir receitas aos usuários.</div>,
    code: `{
      "name": "Recipe Recommendation Bot",
      "nodes": [
        { "name": "Chat Trigger", "type": "@n8n/n8n-nodes-langchain.chatTrigger" },
        { "name": "AI Agent", "type": "@n8n/n8n-nodes-langchain.agent" },
        { "name": "Mistral Cloud Chat Model", "type": "@n8n/n8n-nodes-langchain.lmChatMistralCloud" },
        { "name": "Use Qdrant Recommend API", "type": "@n8n/n8n-nodes-langchain.toolSubworkflow" },
        { "name": "Get This Week's Menu", "type": "n8n-nodes-base.httpRequest" },
        { "name": "Prepare Documents", "type": "n8n-nodes-base.function" },
        { "name": "Embeddings Mistral Cloud", "type": "@n8n/n8n-nodes-langchain.embeddingsMistralCloud" }
      ],
      "connections": {}
    }`,
    implementationNotes: 'Este fluxo raspa as receitas da semana, cria embeddings usando o modelo da Mistral e os armazena no Qdrant (implícito na configuração). O agente de IA principal usa uma ferramenta (sub-fluxo de trabalho) que consulta a API de recomendação do Qdrant com base na entrada do usuário para encontrar a receita mais relevante.',
    variations: 'Qualquer fonte de dados pode ser usada em vez de raspagem da web. Diferentes modelos de embedding e bancos de dados vetoriais podem ser trocados. O prompt do agente pode ser aprimorado para lidar com consultas mais complexas, como restrições dietéticas.',
  },
  {
    id: 'n8n-perplexity-agent',
    name: 'Agente de Pesquisa com Perplexity',
    description: 'Um agente de IA que utiliza a API do Perplexity para pesquisa e pode formatar a saída como um artigo em HTML.',
    category: 'automation',
    technologies: ['AI Agent', 'Perplexity', 'OpenAI', 'Telegram'],
    tags: ['ia', 'pesquisa', 'perplexity', 'chatbot', 'html'],
    icon: Bot,
    preview: <div className="text-sm text-muted-foreground p-4 bg-muted rounded-md text-center">Um agente que usa Perplexity para pesquisa e OpenAI para formatação de HTML, com Telegram para notificações.</div>,
    code: `{
      "name": "Perplexity Research Agent",
      "nodes": [
        { "name": "Webhook", "type": "n8n-nodes-base.webhook" },
        { "name": "Perplexity Topic Agent", "type": "@n8n/n8n-nodes-langchain.agent" },
        { "name": "Call Perplexity Researcher", "type": "@n8n/n8n-nodes-langchain.toolSubworkflow" },
        { "name": "HTTP Request to Perplexity", "type": "n8n-nodes-base.httpRequest" },
        { "name": "Create HTML Article", "type": "@n8n/n8n-nodes-langchain.lmChatOpenAi" },
        { "name": "Telegram2", "type": "n8n-nodes-base.telegram" }
      ],
      "connections": {}
    }`,
    implementationNotes: 'Este fluxo é acionado por um webhook, passa o tópico para um agente de IA que usa uma ferramenta (sub-fluxo de trabalho) para chamar a API do Perplexity. Após receber a pesquisa, outro modelo de LLM é usado para formatar a resposta em um artigo HTML bem estruturado, que é então enviado via Telegram.',
    variations: 'A saída pode ser enviada para outros canais, como e-mail ou Slack. O prompt para formatação de HTML pode ser ajustado para diferentes estilos de artigo. A ferramenta Perplexity pode ser substituída por outras ferramentas de pesquisa.',
  },
  {
    id: 'n8n-notion-clickup-sync',
    name: 'Sincronização Bidirecional Notion e ClickUp',
    description: 'Mantém as tarefas sincronizadas entre o Notion e o ClickUp. Atualizações em uma plataforma são refletidas na outra.',
    category: 'automation',
    technologies: ['Notion', 'ClickUp'],
    tags: ['notion', 'clickup', 'sincronização', 'produtividade'],
    icon: Bot,
    preview: <div className="text-sm text-muted-foreground p-4 bg-muted rounded-md text-center">Fluxo de trabalho que sincroniza tarefas entre Notion e ClickUp em ambas as direções.</div>,
    code: `{
      "nodes": [
        { "name": "On updated database page", "type": "n8n-nodes-base.notionTrigger", "position": [180, 620], "parameters": { "event": "pagedUpdatedInDatabase", "databaseId": "YOUR_NOTION_DATABASE_ID" } },
        { "name": "Update an existing task", "type": "n8n-nodes-base.clickUp", "position": [400, 620], "parameters": { "id": "={{$node[\\"On updated database page\\\"].json[\\"ClickUp ID\\"]}}", "operation": "update", "updateFields": { "name": "={{$node[\\"On updated database page\\\"].json[\\"Task name\\"]}}", "status": "={{$node[\\"On updated database page\\\"].json[\\"Status\\"]}}" } } },
        { "name": "On task status updated", "type": "n8n-nodes-base.clickUpTrigger", "position": [180, 820], "parameters": { "events": ["taskStatusUpdated"] } },
        { "name": "Get database page by ClickUp ID", "type": "n8n-nodes-base.notion", "position": [400, 820], "parameters": { "resource": "databasePage", "operation": "getAll", "databaseId": "YOUR_NOTION_DATABASE_ID", "filters": { "conditions": [{ "key": "ClickUp ID|rich_text", "condition": "equals", "richTextValue": "={{$node[\\"On task status updated\\\"].json[\\"task_id\\"]}}" }] } } },
        { "name": "Update the status of found database page", "type": "n8n-nodes-base.notion", "position": [620, 820], "parameters": { "pageId": "={{$node[\\"Get database page by ClickUp ID\\\"].json[\\"id\\"]}}", "resource": "databasePage", "operation": "update", "propertiesUi": { "propertyValues": [{ "key": "Status|select", "selectValue": "={{$node[\\"On task status updated\\\"].json[\\"history_items\\"][0][\\"after\\"][\\"status\\"]}}" }] } } }
      ],
      "connections": {}
    }`,
    implementationNotes: 'Este fluxo requer gatilhos (Triggers) configurados tanto no Notion quanto no ClickUp. Você precisará mapear as propriedades (como "ClickUp ID") entre as duas plataformas para que o fluxo possa encontrar os itens correspondentes. As credenciais para ambas as ferramentas devem ser configuradas no n8n.',
    variations: 'A sincronização pode ser estendida para incluir mais campos, como responsáveis, comentários ou datas. Pode ser adaptada para outras ferramentas de gerenciamento de projetos, como Jira ou Asana.',
  },
  {
    id: 'n8n-slack-to-clickup-task',
    name: 'Criar Tarefas no ClickUp via Comando do Slack',
    description: 'Cria uma nova tarefa no ClickUp usando um comando de barra (slash command) no Slack. O texto após o comando se torna o título da tarefa.',
    category: 'automation',
    technologies: ['Slack', 'ClickUp', 'Webhook'],
    tags: ['slack', 'clickup', 'tarefas', 'produtividade'],
    icon: Bot,
    preview: <div className="text-sm text-muted-foreground p-4 bg-muted rounded-md text-center">Fluxo que recebe um comando do Slack, extrai o texto e cria uma nova tarefa no ClickUp.</div>,
    code: `{
      "nodes": [
        { "name": "Receives slack command", "type": "n8n-nodes-base.webhook", "position": [960, 640], "parameters": { "path": "YOUR_WEBHOOK_PATH/slackcommand", "httpMethod": "POST", "responseMode": "responseNode" } },
        { "name": "Set your nodes", "type": "n8n-nodes-base.set", "position": [1160, 640], "parameters": { "assignments": { "assignments": [ { "name": "text", "value": "={{ $json.body.text }}" } ] } } },
        { "name": "Create new clickup task", "type": "n8n-nodes-base.clickUp", "position": [1340, 640], "parameters": { "list": "YOUR_CLICKUP_LIST_ID", "name": "={{ $json.text }}" } },
        { "name": "Respond to Webhook", "type": "n8n-nodes-base.respondToWebhook", "position": [1580, 640], "parameters": { "responseBody": "=Task Created: ID  {{ $json.id }}" } }
      ],
      "connections": {}
    }`,
    implementationNotes: 'Você precisa primeiro criar um aplicativo Slack e um comando de barra. A URL do webhook do n8n deve ser inserida na configuração do comando no Slack. Configure as credenciais do ClickUp e o ID da lista onde as tarefas serão criadas.',
    variations: 'O comando do Slack pode ser aprimorado para aceitar mais parâmetros, como `@usuario` para atribuir a tarefa ou `+projeto` para adicioná-la a um projeto específico. A resposta no Slack pode ser mais rica, incluindo um link direto para a tarefa criada.',
  },
  {
    id: 'n8n-hubspot-domain-validation',
    name: 'Validação de Domínio de Empresa no HubSpot',
    description: 'Verifica o domínio de novas empresas no HubSpot e envia um alerta no Slack se o domínio parecer suspeito.',
    category: 'automation',
    technologies: ['HubSpot', 'Slack', 'HTTP Request'],
    tags: ['crm', 'hubspot', 'slack', 'validação'],
    icon: Bot,
    preview: <div className="text-sm text-muted-foreground p-4 bg-muted rounded-md text-center">Fluxo que valida o domínio de novas empresas no HubSpot e notifica via Slack.</div>,
    code: `
{
  "nodes": [
    { "name": "On new company created", "type": "n8n-nodes-base.hubspotTrigger", "position": [ 320, 420 ], "parameters": { "eventsUi": { "eventValues": [ { "name": "company.creation" } ] } } },
    { "name": "Get company information", "type": "n8n-nodes-base.hubspot", "position": [ 500, 420 ], "parameters": { "resource": "company", "companyId": "={{$json[\\"companyId\\"]}}", "operation": "get" } },
    { "name": "Try to load the domain", "type": "n8n-nodes-base.httpRequest", "position": [ 660, 420 ], "parameters": { "url": "={{$json[\\"properties\\"][\\"domain\\"][\\"value\\"]}}", "options": { "response": { "fullResponse": true } } } },
    { "name": "Check Result", "type": "n8n-nodes-base.if", "position": [ 860, 420 ], "parameters": { "conditions": { "string": [ { "value1": "={{$json[\\"statusCode\\"]}}", "value2": "200" } ] }, "combineOperation": "any" } },
    { "name": "Post to Slack", "type": "n8n-nodes-base.slack", "position": [ 1060, 440 ], "parameters": { "text": "=:warning: New Company with suspicious domain :warning:\\n*Name: * {{$node[\\"Get company information\\\"].json[\\"properties\\"][\\"name\\"][\\"value\\\"]}}\\n*Domain: * {{$node[\\"Get company information\\\"].json[\\"properties\\"][\\"website\\"][\\"value\\\"]}}\\n*ID: * {{$node[\\"Get company information\\\"].json[\\"companyId\\\"]}}", "channel": "#hubspot-alerts" } }
  ],
  "connections": {}
}
    `,
    implementationNotes: 'Este fluxo é acionado quando uma nova empresa é criada no HubSpot. Ele tenta fazer uma requisição HTTP para o domínio da empresa. Se o status da resposta não for 200 (sucesso), ele assume que o domínio é suspeito e envia uma notificação para um canal do Slack.',
    variations: 'A lógica de verificação pode ser aprimorada para incluir outras verificações, como a existência de registros DNS ou a reputação do domínio, usando APIs de terceiros.',
  },
  {
    id: 'n8n-confluence-page-from-template',
    name: 'Criar Página no Confluence via Template',
    description: 'Cria uma nova página no Confluence a partir de um template, preenchendo-a com dados de um webhook.',
    category: 'automation',
    technologies: ['Confluence', 'Webhook', 'HTTP Request'],
    tags: ['documentação', 'confluence', 'produtividade'],
    icon: Bot,
    preview: <div className="text-sm text-muted-foreground p-4 bg-muted rounded-md text-center">Fluxo que automatiza a criação de páginas no Confluence com base em templates.</div>,
    code: `
{
  "nodes": [
    { "name": "Webhook", "type": "n8n-nodes-base.webhook", "position": [ 1020, 660 ], "parameters": { "httpMethod": "POST" } },
    { "name": "Set parameters", "type": "n8n-nodes-base.set", "position": [ 1240, 660 ], "parameters": { "assignments": { "assignments": [ { "name": "confluence_base_url", "value": "https://your-domain.atlassian.net" }, { "name": "template_id", "value": "YOUR_TEMPLATE_ID" }, { "name": "target_space_key", "value": "YOUR_SPACE_KEY" }, { "name": "target_parent_page_id", "value": "YOUR_PARENT_PAGE_ID" } ] } } },
    { "name": "Confluence: Get template content", "type": "n8n-nodes-base.httpRequest", "position": [ 1460, 660 ], "parameters": { "url": "={{ $('Set parameters').item.json.confluence_base_url }}/wiki/rest/api/template/{{ $json.template_id }}", "authentication": "genericCredentialType", "genericAuthType": "httpBasicAuth" } },
    { "name": "Replace placeholders in template body and title", "type": "n8n-nodes-base.code", "position": [ 1680, 660 ], "parameters": { "jsCode": "function replacePlaceholders(template, values) { const placeholderPattern = /\\\\$(.*?)\\\$/g; return template.replace(placeholderPattern, (match, p1) => { const keys = p1.split('.'); let value = values; for (const key of keys) { if (value && key in value) { value = value[key]; } else { return match; } } return value; }); } const templateTitle = $('Confluence: Get template content').item.json.name; const templateBody = $('Confluence: Get template content').item.json.body.storage.value; const values = $('Webhook').item.json; const pageTitle = replacePlaceholders(templateTitle, values); const pageBody = replacePlaceholders(templateBody, values); return { \\"page_title\\": pageTitle, \\"page_body\\" :  pageBody};" } },
    { "name": "Confluence: Create page from template", "type": "n8n-nodes-base.httpRequest", "position": [ 1900, 660 ], "parameters": { "url": "={{ $('Set parameters').item.json.confluence_base_url }}/wiki/rest/api/content/", "method": "POST", "sendBody": true, "authentication": "genericCredentialType", "bodyParameters": { "parameters": [ { "name": "type", "value": "page" }, { "name": "title", "value": "={{ $now.format(\\"yyyy-MM-dd-HH-mm\\") }}-{{ $('Replace placeholders in template body and title').item.json.page_title }}" }, { "name": "space", "value": "={{ { \\"key\\" : $('Set parameters').item.json.target_space_key } }}" }, { "name": "body", "value": "={{ { \\"storage\\" : { \\"value\\" : $('Replace placeholders in template body and title').item.json.page_body, \\"representation\\" : \\"storage\\" } } }}" }, { "name": "ancestors", "value": "={{ [{\\"type\\" : \\"page\\", \\"id\\" : $('Set parameters').item.json.target_parent_page_id} ] }}" } ] }, "genericAuthType": "httpBasicAuth" } }
  ],
  "connections": {}
}
    `,
    implementationNotes: 'Você precisará configurar um token de API da Atlassian para a autenticação. Os parâmetros como URL do Confluence, ID do template, chave do espaço e ID da página pai devem ser preenchidos no nó "Set parameters". O nó de código substitui placeholders no formato `$some.value$` com os dados do webhook.',
    variations: 'Este fluxo pode ser acionado por outros eventos, como a criação de uma tarefa no Jira ou um novo commit no GitHub, para automatizar a criação de documentação de projetos.',
  },
  {
    id: 'n8n-line-dalle-lego',
    name: 'Transformar Imagem em LEGO (LINE + DALL-E)',
    description: 'Um bot para o LINE que recebe uma imagem, usa IA para criar um prompt e a transforma em uma imagem estilo LEGO com DALL-E.',
    category: 'automation',
    technologies: ['LINE', 'OpenAI', 'DALL-E', 'Webhook'],
    tags: ['ia', 'imagem', 'chatbot', 'line', 'dalle'],
    icon: Bot,
    preview: <div className="text-sm text-muted-foreground p-4 bg-muted rounded-md text-center">Fluxo que conecta o mensageiro LINE com a IA do OpenAI para transformar imagens em estilo LEGO.</div>,
    code: `
{
  "nodes": [
    { "name": "Receive a Line Webhook", "type": "n8n-nodes-base.webhook", "position": [ 0, 0 ], "parameters": { "path": "lineimage", "httpMethod": "POST" } },
    { "name": "Receive Line Messages", "type": "n8n-nodes-base.httpRequest", "position": [ 220, 0 ], "parameters": { "url": "=https://api-data.line.me/v2/bot/message/{{ $json.body.events[0].message.id }}/content", "sendHeaders": true, "specifyHeaders": "json", "jsonHeaders": "{\\"Authorization\\": \\"Bearer YOUR_LINE_BOT_TOKEN\\",\\"Content-Type\\": \\"application/json\\"}" } },
    { "name": "Creating a Prompt for Dall-E (Lego Style)", "type": "@n8n/n8n-nodes-langchain.openAi", "position": [ 540, 0 ], "parameters": { "text": "Creating the DALL·E 3 prompt to transform this kind of image into a isometric LEGO image (Only provide me with a prompt).", "modelId": "gpt-4o-mini", "resource": "image", "inputType": "base64", "operation": "analyze", "binaryPropertyName": "=data" } },
    { "name": "Creating an Image using Dall-E", "type": "@n8n/n8n-nodes-langchain.openAi", "position": [ 860, 0 ], "parameters": { "prompt": "={{ $json.content }}", "options": { "returnImageUrls": true }, "resource": "image" } },
    { "name": "Send Back an Image through Line", "type": "n8n-nodes-base.httpRequest", "position": [ 1160, 0 ], "parameters": { "url": "https://api.line.me/v2/bot/message/reply", "method": "POST", "sendBody": true, "specifyBody": "json", "jsonBody": "={\\"replyToken\\": \\"{{ $('Receive a Line Webhook').item.json.body.events[0].replyToken }}\\",\\"messages\\": [ { \\"type\\": \\"image\\", \\"originalContentUrl\\": \\"{{ $json.url }}\\", \\"previewImageUrl\\": \\"{{ $json.url }}\\" } ]}", "sendHeaders": true, "specifyHeaders": "json", "jsonHeaders": "{\\"Authorization\\": \\"Bearer YOUR_LINE_BOT_TOKEN\\",\\"Content-Type\\": \\"application/json\\"}" } }
  ],
  "connections": {}
}
    `,
    implementationNotes: 'Você precisará configurar um bot no LINE Developer Console e obter um token de acesso ao canal. Esse token deve ser inserido nos nós de requisição HTTP. As credenciais da OpenAI também são necessárias para os nós que geram o prompt e a imagem.',
    variations: 'O estilo da imagem pode ser alterado para qualquer coisa que o DALL-E possa gerar (ex: "estilo Van Gogh", "arte cyberpunk", "foto realista"). O fluxo pode ser adaptado para outros aplicativos de mensagens como WhatsApp ou Telegram.',
  },
  {
    id: 'n8n-stripe-quickbooks-sync',
    name: 'Sincronizar Pagamento do Stripe com QuickBooks',
    description: 'Cria um recibo de venda no QuickBooks para cada pagamento bem-sucedido no Stripe, mantendo a contabilidade atualizada.',
    category: 'automation',
    technologies: ['Stripe', 'QuickBooks', 'Webhook'],
    tags: ['finanças', 'pagamentos', 'contabilidade', 'stripe', 'quickbooks'],
    icon: Bot,
    preview: <div className="text-sm text-muted-foreground p-4 bg-muted rounded-md text-center">Fluxo que automatiza a criação de recibos no QuickBooks a partir de pagamentos no Stripe.</div>,
    code: `
{
  "nodes": [
    { "name": "New Payment", "type": "n8n-nodes-base.stripeTrigger", "position": [ 80, -260 ], "parameters": { "events": [ "payment_intent.succeeded" ] } },
    { "name": "Get Stripe Customer", "type": "n8n-nodes-base.stripe", "position": [ 240, -140 ], "parameters": { "resource": "customer", "customerId": "={{ $json.data.object.customer }}" } },
    { "name": "GET Quickbooks Customer", "type": "n8n-nodes-base.httpRequest", "position": [ 400, -20 ], "parameters": { "url": "=https://sandbox-quickbooks.api.intuit.com/v3/company/YOUR_COMPANY_ID/query?query=select * from Customer Where PrimaryEmailAddr = '{{ $json.email }}'&minorversion=73", "authentication": "predefinedCredentialType", "nodeCredentialType": "quickBooksOAuth2Api" } },
    { "name": "If Customer Exists", "type": "n8n-nodes-base.if", "position": [ 560, 100 ], "parameters": { "conditions": { "string": [ { "value1": "={{ $json.QueryResponse.Customer[0].PrimaryEmailAddr.Address }}", "operation": "exists" } ] } } },
    { "name": "Use Stripe Customer", "type": "n8n-nodes-base.merge", "position": [ 880, 120 ], "parameters": {} },
    { "name": "Create QuickBooks Customer", "type": "n8n-nodes-base.quickbooks", "position": [ 1100, 120 ], "parameters": { "operation": "create", "displayName": "={{ $input.all()[0].json.name }}", "additionalFields": { "PrimaryEmailAddr": "={{ $input.all()[0].json.email }}" } } },
    { "name": "Merge Payment and QuickBooks Customer", "type": "n8n-nodes-base.merge", "position": [ 1320, 120 ], "parameters": {} },
    { "name": "POST Sales Receipt To QuickBooks", "type": "n8n-nodes-base.httpRequest", "position": [ 1540, 120 ], "parameters": { "url": "https://sandbox-quickbooks.api.intuit.com/v3/company/YOUR_COMPANY_ID/salesreceipt?minorversion=73", "method": "POST", "jsonBody": "={\\"Line\\":[{\\"Description\\":\\"{{ $json.data.object.description }}\\",\\"DetailType\\":\\"SalesItemLineDetail\\",\\"SalesItemLineDetail\\":{\\"TaxCodeRef\\":{\\"value\\":\\"NON\\"},\\"Qty\\":1,\\"UnitPrice\\":{{ $json.data.object.amount_received / 100 }},\\"ItemRef\\":{\\"name\\":\\"Subscription\\",\\"value\\":\\"10\\"}},\\"Amount\\":{{ $json.data.object.amount / 100 }}}],\\"CustomerRef\\":{\\"value\\":{{ $input.all()[1].json.Id}},\\"name\\":\\"{{ $input.all()[1].json.DisplayName }}\\"},\\"CurrencyRef\\":{\\"value\\":\\"{{ $json.data.object.currency.toUpperCase() }}\\"}}" } }
  ],
  "connections": {}
}
    `,
    implementationNotes: 'Este fluxo é acionado por um evento do Stripe. Ele busca o cliente no Stripe, verifica se ele já existe no QuickBooks pelo e-mail e, se não, o cria. Finalmente, cria um recibo de venda associado ao cliente. Você precisará configurar as credenciais do Stripe e do QuickBooks OAuth2.',
    variations: 'A lógica pode ser estendida para lidar com diferentes tipos de produtos, impostos e moedas. Também pode ser adicionado um passo para enviar uma notificação por e-mail ou Slack após a criação do recibo.',
  },
  {
    id: 'n8n-digitalocean-droplet',
    name: 'Criar Droplet na DigitalOcean',
    description: 'Uma automação simples para provisionar um novo Droplet na DigitalOcean através da API.',
    category: 'automation',
    technologies: ['DigitalOcean', 'API', 'HTTP Request'],
    tags: ['infra', 'devops', 'servidor', 'digitalocean'],
    icon: Bot,
    preview: <div className="text-sm text-muted-foreground p-4 bg-muted rounded-md text-center">Um único nó de Requisição HTTP para criar um Droplet na DigitalOcean.</div>,
    code: `
{
  "nodes": [
    {
      "name": "HTTP Request",
      "type": "n8n-nodes-base.httpRequest",
      "position": [
        450,
        300
      ],
      "parameters": {
        "url": "https://api.digitalocean.com/v2/droplets",
        "options": {
          "bodyContentType": "json"
        },
        "requestMethod": "POST",
        "bodyParametersUi": {
          "parameter": [
            {
              "name": "name",
              "value": "API-creation-test"
            },
            {
              "name": "region",
              "value": "blr1"
            },
            {
              "name": "size",
              "value": "s-1vcpu-1gb"
            },
            {
              "name": "image",
              "value": "ubuntu-20-04-x64"
            }
          ]
        },
        "headerParametersUi": {
          "parameter": [
            {
              "name": "Authorization",
              "value": "Bearer {your_personal_access_token}"
            }
          ]
        }
      }
    }
  ],
  "connections": {}
}
    `,
    implementationNotes: 'Você precisa gerar um token de acesso pessoal na sua conta da DigitalOcean e inseri-lo no cabeçalho de autorização. Os parâmetros como nome, região, tamanho e imagem do Droplet podem ser alterados no corpo da requisição.',
    variations: 'Este nó pode ser acionado por um webhook para criar Droplets sob demanda. Você também pode adicionar mais configurações, como chaves SSH, tags ou backups, no corpo da requisição.',
  },
  {
    id: 'n8n-gsc-seo-report',
    name: 'Relatório Semanal de SEO (Google Search Console)',
    description: 'Busca dados de desempenho do Google Search Console toda semana, formata um relatório e o envia por e-mail.',
    category: 'automation',
    technologies: ['Google Search Console', 'Gmail', 'Cron'],
    tags: ['seo', 'relatório', 'email', 'marketing', 'gsc'],
    icon: Bot,
    preview: <div className="text-sm text-muted-foreground p-4 bg-muted rounded-md text-center">Fluxo que gera e envia relatórios semanais de SEO por e-mail.</div>,
    code: `{
      "nodes": [
        { "name": "Weekly Trigger (Monday 7AM)", "type": "n8n-nodes-base.cron", "position": [ 80, 180 ], "parameters": {} },
        { "name": "Get SEO Data from GSC", "type": "n8n-nodes-base.httpRequest", "position": [ 300, 180 ], "parameters": { "url": "https://searchconsole.googleapis.com/webmasters/v3/sites/YOUR_SITE_URL/searchAnalytics/query", "authentication": "genericCredentialType", "genericAuthType": "httpBasicAuth" } },
        { "name": "Generate SEO Report", "type": "n8n-nodes-base.function", "position": [ 500, 180 ], "parameters": { "functionCode": "const rows = items[0].json.rows || []; const reportLines = rows.map((row, index) => { return \`\${index + 1}. \${row.keys[0]} - Clicks: \${row.clicks}, Impressions: \${row.impressions}, CTR: \${row.ctr.toFixed(2)}, Position: \${row.position.toFixed(2)}\`; }); return [{ json: { report: \`Top 10 Search Queries (Last 7 Days):\\\\n\\\\n\${reportLines.join(\\"\\\\n\\")}\` } }];" } },
        { "name": "Send Weekly Report by Email", "type": "n8n-nodes-base.gmail", "position": [ 720, 180 ], "parameters": { "sendTo": "your.email@example.com", "subject": "Send Weekly Report by Email" } }
      ],
      "connections": {}
    }`,
    implementationNotes: 'Você precisará configurar credenciais OAuth2 para a API do Google Search Console e para o Gmail. A URL no nó "Get SEO Data from GSC" precisa ser atualizada com a URL do seu site. O corpo da requisição HTTP para o GSC precisa ser configurado para buscar os dados desejados (ex: últimos 7 dias).',
    variations: 'O relatório pode ser enviado para o Slack em vez de e-mail. Os dados podem ser salvos em uma Planilha Google para criar um histórico de desempenho. A análise pode ser mais complexa, comparando o desempenho com a semana anterior.',
  }
];
