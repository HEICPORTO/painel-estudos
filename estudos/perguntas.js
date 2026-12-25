/* Banco de perguntas. Formato: [enunciado, CERTA, errada, errada, errada, errada, explicação]
   A primeira alternativa é sempre a correta; o app embaralha na hora. */
const TEMAS = {
  py1:"Python · Mundo 1", py2:"Python · Mundo 2", py3:"Python · Mundo 3", sql:"SQL e Banco de Dados",
  est:"Estatística e Probabilidade", bi:"Excel, BI e Análise", eng:"Engenharia de Dados",
  ml:"Machine Learning e IA", alg:"Estruturas de Dados e Algoritmos", git:"Git",
  ban:"Conhecimentos Bancários", por:"Português", mat:"Matemática", ent:"Entrevista de emprego"
};

const BANCO = {
py1:[
["Qual é o resultado de print('7' + '3')?","73","10","7+3","Erro de tipo","'73' entre aspas","Com strings, + concatena os textos."],
["Que tipo input() retorna?","str","int","float","bool","Depende do que foi digitado","input() sempre devolve texto; converta com int() ou float()."],
["Quanto vale 17 // 5?","3","3.4","2","4","5","// é a divisão inteira."],
["Quanto vale 17 % 5?","2","3","3.4","0","5","% devolve o resto da divisão."],
["Qual o resultado de 5 + 3 * 2 ** 2?","17","32","64","41","22","Primeiro a potência (4), depois a multiplicação (12), por último a soma."],
["Se frase = 'Curso em Vídeo', o que é frase[0:5]?","Curso","Curs","Curso ","urso","em Ví","O fatiamento vai do índice 0 até o 4; o fim não entra."],
["Para que serve o método strip()?","Remover espaços do início e do fim","Remover todos os espaços","Dividir o texto em uma lista","Juntar uma lista em texto","Deixar tudo em minúsculas","strip() limpa só as bordas."],
["O que 'a b c'.split() devolve?","['a', 'b', 'c']","'abc'","('a', 'b', 'c')","['a b c']","3","split() sem argumento divide nos espaços e devolve lista."],
["Como importar só a função sqrt do módulo math?","from math import sqrt","import sqrt from math","import math.sqrt()","include math.sqrt","using math sqrt","A forma é from módulo import nome."],
["O que print(f'{3.14159:.2f}') mostra?","3.14","3.14159","3.1","3,14","3.15",".2f formata com duas casas decimais."],
["Qual o resultado de len('dados ')?","6","5","7","4","Erro","O espaço também conta como caractere."],
["Em um if com elif e else, quantos blocos são executados?","No máximo um","Todos os verdadeiros","Sempre dois","Nenhum, se houver elif","Todos","Python para no primeiro teste verdadeiro."]
],
py2:[
["Quais valores range(2, 10, 3) gera?","2, 5, 8","2, 5, 8, 11","3, 6, 9","2, 3, 4","2, 4, 6, 8","Começa em 2, soma 3 e para antes de 10."],
["O que o break faz?","Encerra o laço atual","Pula para a próxima repetição","Encerra o programa","Não faz nada","Reinicia o laço","Quem pula para a próxima repetição é o continue."],
["Quando usar while em vez de for?","Quando não se sabe quantas repetições serão","Quando se sabe o número exato","Somente com listas","Somente com números","Nunca, são iguais","while repete enquanto a condição for verdadeira."],
["Quanto vale s após: s = 0; for i in range(1, 5): s += i","10","15","5","4","0","Soma 1 + 2 + 3 + 4."],
["O else de um for é executado quando...","o laço termina sem break","o laço encontra um break","o laço está em erro","sempre antes do laço","nunca","Se houver break, o else é ignorado."],
["Qual expressão testa se n é par?","n % 2 == 0","n / 2 == 0","n // 2 == 0","n % 2 == 1","n ** 2 == 0","Número par tem resto zero na divisão por 2."]
],
py3:[
["Qual estrutura é imutável?","Tupla","Lista","Dicionário","Conjunto (set)","Todas são mutáveis","Tuplas não permitem alterar itens depois de criadas."],
["O que lista.append(x) faz?","Adiciona x ao final","Insere x no início","Remove x","Ordena a lista","Cria uma cópia","Para posição específica existe insert()."],
["Se a = [1, 2]; b = a; b.append(3), quanto vale a?","[1, 2, 3]","[1, 2]","[3]","Erro","[1, 2, 1, 2]","b = a não copia: os dois nomes apontam para a mesma lista. Use a[:] ou a.copy()."],
["Como ler a chave 'nome' sem erro se ela não existir?","d.get('nome')","d['nome']","d.nome","d(nome)","d.find('nome')","get() devolve None (ou um padrão) em vez de KeyError."],
["Para que serve *args em uma função?","Receber vários argumentos posicionais","Multiplicar argumentos","Receber só um dicionário","Tornar a função recursiva","Retornar vários valores","*args chega como uma tupla."],
["O que uma função sem return devolve?","None","0","False","String vazia","Erro","Toda função devolve algo; sem return é None."],
["Qual bloco captura uma divisão por zero?","except ZeroDivisionError:","catch DivisionByZero:","except MathError:","rescue ZeroError:","else ZeroDivisionError:","Python usa try/except."],
["Como percorrer chaves e valores de um dicionário?","for k, v in d.items():","for k, v in d:","for d in k, v:","for k in d.values():","for k, v in d.keys():","items() devolve pares."]
],
sql:[
["Qual cláusula filtra linhas ANTES do agrupamento?","WHERE","HAVING","GROUP BY","ORDER BY","LIMIT","WHERE filtra linhas; HAVING filtra grupos."],
["Qual cláusula filtra resultados de uma agregação, como SUM(valor) > 100?","HAVING","WHERE","ON","DISTINCT","ORDER BY","Funções agregadas não entram no WHERE."],
["O que o LEFT JOIN garante?","Todas as linhas da tabela da esquerda","Só as linhas com correspondência","Todas as linhas da direita","O produto cartesiano","Linhas sem duplicatas","Sem par na direita, as colunas vêm como NULL."],
["Qual a forma correta de buscar valores nulos?","coluna IS NULL","coluna = NULL","coluna == NULL","coluna EQUALS NULL","ISNULL = coluna","Comparação com NULL usando = nunca é verdadeira."],
["Qual a diferença entre COUNT(*) e COUNT(coluna)?","COUNT(coluna) ignora os nulos","COUNT(*) ignora os nulos","Nenhuma","COUNT(coluna) soma os valores","COUNT(*) conta colunas","COUNT(*) conta linhas."],
["O que caracteriza uma chave primária?","Identifica cada linha, única e não nula","Pode se repetir","Sempre é um texto","Aponta para outra tabela","É opcional em toda consulta","Quem aponta para outra tabela é a chave estrangeira."],
["UNION e UNION ALL diferem porque...","UNION remove duplicatas","UNION ALL remove duplicatas","UNION junta colunas","UNION ALL exige chave","Não há diferença","Por não remover duplicatas, UNION ALL costuma ser mais rápido."],
["Qual comando apaga todas as linhas, mas mantém a tabela?","TRUNCATE TABLE","DROP TABLE","ALTER TABLE","REMOVE TABLE","ERASE","DROP apaga a tabela inteira."],
["O que um UPDATE sem WHERE faz?","Atualiza todas as linhas","Não altera nada","Atualiza só a primeira","Sempre gera erro de sintaxe","Cria uma linha nova","Confira o WHERE antes de executar."],
["A 1ª Forma Normal exige...","valores atômicos em cada campo","ausência de chave primária","uma única tabela","dados criptografados","índices em todas as colunas","Nada de listas ou grupos repetidos dentro de uma célula."],
["Para que serve um índice?","Acelerar buscas, com custo na escrita","Garantir backup","Reduzir o espaço em disco","Criptografar dados","Substituir a chave estrangeira","Índices ocupam espaço e precisam ser mantidos a cada gravação."],
["Em ACID, a letra A significa...","Atomicidade","Autenticação","Agregação","Armazenamento","Auditoria","A transação acontece por inteiro ou não acontece."],
["Qual função de janela numera linhas sem repetir posição?","ROW_NUMBER()","RANK()","DENSE_RANK()","COUNT()","NTILE(1)","RANK e DENSE_RANK repetem a posição em empates."],
["Qual banco é orientado a documentos (NoSQL)?","MongoDB","PostgreSQL","MySQL","DB2","Oracle Database","MongoDB armazena documentos semelhantes a JSON."]
],
est:[
["Qual a mediana de 3, 9, 4, 1, 8?","4","5","8","9","3","Ordenando 1, 3, 4, 8, 9, o valor central é 4."],
["Qual medida é mais afetada por um valor extremo?","Média","Mediana","Moda","1º quartil","Intervalo interquartil","A média usa todos os valores na soma."],
["Qual a moda de 2, 3, 3, 5, 7, 7, 7?","7","3","5","4,86","2","É o valor que mais se repete."],
["O desvio padrão é...","a raiz quadrada da variância","o quadrado da variância","a média dos valores","a diferença entre máximo e mínimo","a metade da mediana","Fica na mesma unidade dos dados."],
["Uma correlação de -0,9 indica...","forte relação linear inversa","nenhuma relação","relação causal comprovada","relação fraca e positiva","erro de cálculo","Correlação não prova causa."],
["Chance de sair soma 7 ao lançar dois dados?","1/6","1/12","7/36","1/7","1/9","São 6 combinações em 36."],
["Duas moedas honestas: chance de duas caras?","1/4","1/2","1/3","3/4","1/8","1/2 × 1/2."],
["Um saco tem 3 bolas vermelhas e 2 azuis. Sem reposição, chance de duas vermelhas?","3/10","9/25","3/5","1/5","2/5","3/5 × 2/4 = 3/10."],
["Na distribuição normal, cerca de quanto fica a ±1 desvio padrão da média?","68%","50%","95%","99,7%","34%","Regra 68-95-99,7."],
["O que mostra um boxplot?","Quartis, mediana e possíveis outliers","Somente a média","A evolução no tempo","Proporções de um total","A correlação entre variáveis","É um resumo da distribuição."],
["Um p-valor de 0,02 com nível de significância 0,05 leva a...","rejeitar a hipótese nula","aceitar a hipótese alternativa como certa","não rejeitar a hipótese nula","concluir que há 2% de chance de a nula ser verdadeira","refazer a amostra","p menor que alfa: rejeita H0. O p-valor não é a probabilidade de H0."],
["Amostragem estratificada significa...","sortear dentro de cada subgrupo da população","pegar os primeiros da lista","escolher quem se oferecer","sortear grupos inteiros e usar todos","usar toda a população","Sortear grupos inteiros é amostragem por conglomerados."]
],
bi:[
["Qual função do Excel busca um valor e devolve dado de outra coluna?","PROCX","SOMASE","CONT.SE","CONCAT","ARRED","PROCX (ou PROCV em versões antigas)."],
["Para somar valores que atendem a várias condições:","SOMASES","SOMA","SOMARPRODUTOS apenas","CONT.SES","MÉDIASE","SOMASES aceita vários critérios."],
["O que a referência $A$1 faz ao copiar a fórmula?","Mantém linha e coluna fixas","Fixa só a coluna","Fixa só a linha","Apaga a referência","Converte em valor","O $ trava o que vem depois dele."],
["Para mostrar evolução ao longo do tempo, o melhor gráfico costuma ser:","Linha","Pizza","Dispersão sem datas","Mapa","Medidor","Linhas deixam a tendência visível."],
["Em um modelo estrela, a tabela fato guarda:","medidas e chaves das dimensões","apenas descrições","somente usuários","as fórmulas do relatório","cópias das dimensões","Dimensões descrevem; fatos medem."],
["No Power BI, a linguagem usada em medidas é:","DAX","M apenas","SQL","VBA","R","A linguagem M é usada no Power Query."],
["KPI é:","um indicador ligado a um objetivo","um tipo de gráfico","um banco de dados","uma linguagem","um backup","Key Performance Indicator."],
["Antes de analisar uma base nova, o primeiro passo é:","entender as colunas e checar qualidade","criar o dashboard final","treinar um modelo","apagar linhas com qualquer vazio","escolher as cores","Sem conhecer os dados, a análise engana."]
],
eng:[
["O que significa ETL?","Extrair, transformar e carregar","Exportar, testar e listar","Extrair, treinar e limpar","Enviar, transferir e ler","Editar, tabular e lançar","No ELT a transformação acontece depois da carga, no destino."],
["Data lake se diferencia do data warehouse por...","guardar dados brutos em vários formatos","aceitar só tabelas modeladas","não armazenar arquivos","ser sempre local","não permitir consultas","O warehouse guarda dados tratados e modelados."],
["OLTP é voltado para...","transações do dia a dia","análises históricas pesadas","treinamento de modelos","backup frio","visualização","Análise é papel do OLAP."],
["Um pipeline idempotente...","pode rodar de novo sem duplicar o resultado","roda uma única vez na vida","nunca falha","não usa banco de dados","roda só à noite","Essencial para reprocessar falhas com segurança."],
["Para que serve o Apache Airflow?","Orquestrar e agendar fluxos de tarefas","Armazenar arquivos","Criar gráficos","Substituir o SQL","Versionar código","Os fluxos são descritos como DAGs."],
["Qual formato é colunar e comum em análise?","Parquet","CSV","TXT","XML","DOCX","Formatos colunares leem só as colunas necessárias."],
["Processamento em streaming é indicado quando...","os dados precisam ser tratados conforme chegam","a carga é mensal","não há pressa","os dados são estáticos","só existe planilha","O oposto é o processamento em lote (batch)."],
["Qual característica NÃO faz parte dos Vs clássicos do Big Data?","Verticalização","Volume","Velocidade","Variedade","Veracidade","Os clássicos são volume, velocidade e variedade, depois veracidade e valor."],
["O Apache Spark é usado para...","processamento distribuído de grandes volumes","editar planilhas","hospedar sites","controlar versões","criar senhas","Ele divide o trabalho entre várias máquinas."],
["Particionar uma tabela por data serve para...","ler só os períodos necessários","duplicar os dados","impedir consultas","criptografar","eliminar chaves","Reduz custo e tempo de consulta."]
],
ml:[
["Prever o preço de um imóvel é um problema de:","regressão","classificação","agrupamento","associação","ordenação","A saída é um número contínuo."],
["Agrupar clientes parecidos sem rótulos é:","aprendizado não supervisionado","aprendizado supervisionado","regressão linear","aprendizado por reforço","ETL","K-means é um exemplo."],
["Overfitting é quando o modelo...","decora o treino e erra em dados novos","é simples demais","não treina","usa poucos parâmetros","acerta igualmente em tudo","Compare o desempenho em treino e teste."],
["Para que separar um conjunto de teste?","Avaliar o modelo em dados não vistos","Acelerar o treino","Aumentar a base","Apagar outliers","Rotular dados","Sem isso, a avaliação fica otimista."],
["Em fraude rara, por que a acurácia engana?","Acertar 'não fraude' sempre já dá um valor alto","Ela não pode ser calculada","Só serve para regressão","Sempre fica perto de zero","Ignora o tamanho da base","Olhe precisão e recall."],
["Recall responde:","dos positivos reais, quantos foram encontrados","dos previstos positivos, quantos eram","quantos acertos no total","o erro médio","o tempo de treino","A primeira distratora é a definição de precisão."],
["Em um LLM, 'alucinação' é:","gerar informação plausível porém falsa","ficar sem resposta","travar o servidor","repetir a pergunta","apagar o contexto","Por isso é preciso verificar fatos importantes."],
["Um bom prompt costuma ter:","contexto, objetivo e formato esperado","o mínimo de palavras possível","apenas uma palavra-chave","só letras maiúsculas","nenhum exemplo","Contexto claro melhora a resposta."]
],
alg:[
["Uma pilha segue a regra:","LIFO, último a entrar é o primeiro a sair","FIFO","ordem alfabética","acesso aleatório","prioridade por valor","Como uma pilha de pratos."],
["Uma fila segue a regra:","FIFO, primeiro a entrar é o primeiro a sair","LIFO","menor primeiro","maior primeiro","sorteio","Como fila de banco."],
["A busca binária exige que a lista esteja:","ordenada","sem números","vazia","com tamanho par","em uma tupla","Ela descarta metade a cada passo."],
["Complexidade da busca binária:","O(log n)","O(n)","O(n²)","O(1)","O(n log n)","Divide o problema pela metade."],
["No pior caso, o bubble sort é:","O(n²)","O(n)","O(log n)","O(n log n)","O(1)","Compara pares repetidamente."],
["Busca em tabela hash, no caso médio:","O(1)","O(n²)","O(n)","O(n log n)","O(log n)","É o que torna dicionários rápidos."]
],
git:[
["Qual comando registra as mudanças preparadas?","git commit","git add","git push","git clone","git status","add prepara; commit registra."],
["Qual comando envia os commits para o GitHub?","git push","git commit","git pull","git init","git merge","pull faz o caminho inverso."],
["O que é uma branch?","Uma linha de desenvolvimento separada","Um backup em ZIP","Um repositório apagado","Um arquivo ignorado","Um usuário","Permite trabalhar sem mexer na principal."],
["Para que serve o .gitignore?","Listar o que não deve ser versionado","Apagar o histórico","Proteger a branch","Guardar senhas com segurança","Descrever o projeto","Senhas não devem ir para o repositório."],
["O que git clone faz?","Copia um repositório remoto para o computador","Cria uma branch","Desfaz um commit","Publica um site","Compara arquivos","Traz também o histórico."]
],
ban:[
["Quem define a meta para a taxa Selic no Brasil?","Copom","CVM","Febraban","BNDES","Susep","O Copom é o comitê do Banco Central."],
["Qual é o órgão máximo normativo do Sistema Financeiro Nacional?","Conselho Monetário Nacional","Banco Central","Banco do Brasil","CVM","Receita Federal","O CMN dita as diretrizes; o BC executa e fiscaliza."],
["Quem regula o mercado de valores mobiliários?","CVM","Susep","Previc","Copom","Caixa","Comissão de Valores Mobiliários."],
["O índice oficial de inflação usado na meta é o:","IPCA","IGP-M","CDI","TR","INCC","IPCA é calculado pelo IBGE."],
["O PIX é operado e regulado por:","Banco Central","Febraban","CVM","cada banco isoladamente","Ministério da Fazenda","O BC criou e opera o arranjo."],
["Elevar a Selic tende a:","encarecer o crédito e conter a inflação","baratear o crédito","aumentar o consumo","não afetar juros","elevar a inflação de imediato","É o principal instrumento de política monetária."],
["Spread bancário é:","a diferença entre juros cobrados e juros pagos na captação","o imposto sobre depósitos","a taxa do PIX","o lucro líquido","o capital social","Cobre custos, risco, impostos e margem."],
["O FGC protege:","certos depósitos e aplicações, até um limite","ações na bolsa","qualquer investimento sem limite","imóveis","criptoativos","Ações e fundos não têm essa garantia."]
],
por:[
["Assinale a frase correta:","Houve muitos problemas.","Houveram muitos problemas.","Haviam muitas vagas.","Fazem dois anos.","Existe muitas dúvidas.","Haver no sentido de existir e fazer indicando tempo são impessoais."],
["Assinale o uso correto da crase:","Vou à agência.","Vou à pé.","Começou à chover.","Refiro-me à ele.","Entreguei à um cliente.","Há crase antes de palavra feminina que pede artigo."],
["'Embora estivesse cansado, estudou.' A oração inicial indica:","concessão","causa","condição","consequência","finalidade","Embora é conjunção concessiva."],
["Qual está correta?","Entre mim e você não há segredos.","Entre eu e você não há segredos.","Para mim estudar é preciso ter foco, eu.","Trouxe o livro para mim ler.","Deixe isso para eu.","Depois de preposição usa-se mim; antes de verbo no infinitivo, como sujeito, usa-se eu."],
["Plural correto:","cidadãos","cidadões","cidadães","cidadãoes","cidadans","Cidadão faz cidadãos."],
["Concordância correta:","Seguem anexas as planilhas.","Segue anexo as planilhas.","Seguem em anexas as planilhas.","Segue anexas as planilhas.","Seguem anexo as planilhas.","Anexo concorda com o substantivo."]
],
mat:[
["Um valor de R$ 200 com aumento de 15% passa a:","R$ 230","R$ 215","R$ 225","R$ 250","R$ 170","200 × 1,15."],
["Dois aumentos sucessivos de 10% equivalem a:","21%","20%","22%","10%","11%","1,1 × 1,1 = 1,21."],
["R$ 1.000 a juros simples de 2% ao mês por 6 meses rendem:","R$ 120","R$ 126","R$ 12","R$ 1.120","R$ 100","1000 × 0,02 × 6."],
["R$ 1.000 a juros compostos de 10% ao mês por 2 meses viram:","R$ 1.210","R$ 1.200","R$ 1.100","R$ 1.220","R$ 1.020","1000 × 1,1²."],
["Se 4 técnicos fazem um serviço em 6 horas, 8 técnicos no mesmo ritmo fazem em:","3 h","12 h","4 h","2 h","6 h","Grandezas inversamente proporcionais."],
["Se 2x + 6 = 20, x vale:","7","13","10","8","6","2x = 14."]
],
ent:[
["Um gestor pede 'um relatório de vendas'. O que você faz primeiro?","Pergunto qual decisão ele quer tomar com o relatório","Monto todos os gráficos possíveis","Exporto a base inteira","Espero ele detalhar sozinho","Copio um relatório antigo","Entender o objetivo evita retrabalho."],
["Seu dashboard mostra um número diferente do financeiro. Atitude:","Investigar definição, filtros e fonte antes de concluir","Ajustar o número à mão","Afirmar que o financeiro errou","Esconder o indicador","Fazer a média dos dois","Divergência quase sempre vem de regra ou fonte diferente."],
["Há 20% de valores vazios numa coluna importante. Você:","entende a causa antes de decidir como tratar","apaga as linhas","preenche com zero","ignora a coluna sempre","inventa valores","O motivo do vazio define o tratamento."],
["'Fale sobre um projeto seu.' A melhor estrutura é:","situação, tarefa, ação e resultado","só listar tecnologias","contar a vida toda","dizer que não lembra","falar apenas da equipe","É o método STAR."],
["Para explicar um resultado a quem não é técnico:","começar pela conclusão e o que fazer com ela","mostrar o código","usar o máximo de jargão","começar pela fórmula","enviar a base bruta","Clareza vale mais que complexidade."],
["Uma consulta ficou lenta. O primeiro passo é:","olhar o plano de execução e os filtros","comprar um servidor","apagar dados","reescrever tudo em outra linguagem","reiniciar o computador","O plano mostra onde está o custo."],
["Você não sabe responder a uma pergunta técnica. O melhor é:","dizer que não sabe e explicar como descobriria","inventar com confiança","ficar em silêncio","mudar de assunto","criticar a pergunta","Honestidade e método contam muito."]
]
};

/* Composição dos simulados: tema -> quantidade */
const SIMULADOS = {
  concurso:{ nome:"Concurso (tecnologia bancária)", detalhe:"Estilo Cesgranrio, 5 alternativas", minutos:70,
    mix:{por:4,mat:3,ban:4,est:5,sql:6,py2:1,py3:2,eng:3,ml:3,alg:2} },
  vaga:{ nome:"Vaga de Analista de Dados Júnior", detalhe:"Técnica + situações de entrevista", minutos:40,
    mix:{sql:6,py1:1,py2:1,py3:2,bi:4,est:3,eng:2,git:1,ent:5} }
};
