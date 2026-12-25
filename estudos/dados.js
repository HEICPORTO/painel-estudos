/* Trilhas de estudo e catálogo de cursos.
   Aula: [id, título, detalhe]. Para incluir um curso novo, copie um bloco. */
const CEV = "https://www.cursoemvideo.com/curso/";
const CA = "https://academy.claude.com/courses/";

const TRILHAS = [
  { id:"py1", fase:1, agora:true, nome:"1. Python 3 · Mundo 1", url:CEV+"python-3-mundo-1/", aulas:[
    ["a01","Aula 01 · Seja um programador"],["a02","Aula 02 · Para que serve o Python?"],
    ["a03","Aula 03 · Instalando o Python"],["a04","Aula 04 · Primeiros comandos","Exercícios 001–002"],
    ["a05","Aula 05 · Instalando o PyCharm"],["a06","Aula 06 · Tipos primitivos","Exercícios 003–004"],
    ["a07","Aula 07 · Operadores aritméticos","Exercícios 005–015"],["a08","Aula 08 · Utilizando módulos","Exercícios 016–021"],
    ["a09","Aula 09 · Manipulando texto","Exercícios 022–027"],["a10","Aula 10 · Condições (parte 1)","Exercícios 028–035"],
    ["a11","Aula 11 · Cores no terminal"] ]},
  { id:"sql", fase:1, nome:"2. Banco de Dados · MySQL", url:CEV+"mysql/", aulas:[
    ["b1","Fundamentos: o que é um banco de dados"],["b2","Instalação e criação do primeiro banco"],
    ["b3","Estrutura: tipos, chaves e ALTER TABLE"],["b4","INSERT, UPDATE, DELETE e backup"],
    ["b5","SELECT: filtros e ordenação"],["b6","Agregações e GROUP BY"],
    ["b7","Modelagem relacional e chaves estrangeiras"],["b8","JOIN entre tabelas"],
    ["b9","Prática: exercícios no SQLBolt","https://sqlbolt.com"] ]},
  { id:"py2", fase:1, nome:"3. Python 3 · Mundo 2", url:CEV+"python-3-mundo-2/", aulas:[
    ["a12","Aula 12 · Condições aninhadas","Exercícios 036–045"],["a13","Aula 13 · Repetição com for","Exercícios 046–056"],
    ["a14","Aula 14 · Repetição com while","Exercícios 057–065"],["a15","Aula 15 · Interrompendo repetições","Exercícios 066–071"] ]},
  { id:"git", fase:1, nome:"4. Git e GitHub", url:CEV+"curso-de-git-e-github/", aulas:[
    ["g1","Curso completo (20h)"],["g2","Subir os exercícios de Python para um repositório"] ]},
  { id:"py3", fase:1, nome:"5. Python 3 · Mundo 3", url:CEV+"python-3-mundo-3/", aulas:[
    ["a16","Aula 16 · Tuplas","Exercícios 072–077"],["a17","Aula 17 · Listas (parte 1)","Exercícios 078–083"],
    ["a18","Aula 18 · Listas (parte 2)","Exercícios 084–089"],["a19","Aula 19 · Dicionários","Exercícios 090–095"],
    ["a20","Aula 20 · Funções (parte 1)","Exercícios 096–100"],["a21","Aula 21 · Funções (parte 2)","Exercícios 101–106"],
    ["a22","Aula 22 · Módulos e pacotes","Exercícios 107–112"],["a23","Aula 23 · Tratamento de erros","Exercícios 113–115"] ]},
  { id:"est", fase:2, nome:"6. Estatística para análise", url:"https://pt.khanacademy.org/math/statistics-probability", aulas:[
    ["e1","Média, mediana, moda e dispersão"],["e2","Gráficos e distribuições"],["e3","Probabilidade"],
    ["e4","Correlação e regressão"],["e5","Amostragem e testes de hipótese"] ]},
  { id:"pd", fase:2, nome:"7. Python para dados e BI", url:"https://www.kaggle.com/learn", aulas:[
    ["k1","Kaggle Learn: Pandas"],["k2","Kaggle Learn: Data Cleaning"],["k3","Kaggle Learn: Data Visualization"],
    ["k4","Power BI (trilha PL-300 no Microsoft Learn)","Estudo grátis; o exame é pago","https://learn.microsoft.com/pt-br/credentials/certifications/data-analyst-associate/"],
    ["k5","Projeto de portfólio com dados públicos"] ]},
  { id:"eng", fase:3, nome:"8. Engenharia de Dados", url:"https://www.datascienceacademy.com.br/course/fundamentos-de-engenharia-de-dados", aulas:[
    ["d1","DSA · Fundamentos de Engenharia de Dados (24h)","Grátis, com certificado"],
    ["d2","Modelagem dimensional (fato e dimensão)"],["d3","Projeto: pipeline ETL em Python + SQL"],
    ["d4","Fundamentos de nuvem (AWS, Azure ou GCP)"],["d5","Orquestração (Airflow) e dbt"] ]},
  { id:"ia", fase:3, nome:"9. IA complementar", aulas:[
    ["i1","Microsoft · Generative AI for Beginners","","https://github.com/microsoft/generative-ai-for-beginners"],
    ["i2","Hugging Face Learn","","https://huggingface.co/learn"],
    ["i3","Azure AI Fundamentals (exame AI-901)","O AI-900 foi aposentado; o exame é pago","https://learn.microsoft.com/en-us/credentials/certifications/exams/AI-901"] ]},
  { id:"claude", fase:4, nome:"Claude Academy", url:"https://academy.claude.com/courses", aulas:[
    ["c101","Claude 101","",CA+"claude-101"],
    ["flu","AI Fluency: Framework and foundations","",CA+"ai-fluency-framework-foundations"],
    ["cap","AI capabilities and limitations","",CA+"ai-capabilities-and-limitations"],
    ["stu","AI Fluency for students","",CA+"ai-fluency-for-students"],
    ["ctx","Give Claude the right context","",CA+"give-claude-the-right-context"],
    ["cc","Claude Code 101","",CA+"claude-code-101"],
    ["mcp","Introduction to Model Context Protocol","",CA+"introduction-to-model-context-protocol"],
    ["api","Building with the Claude API","Avançado, para a fase 3",CA+"building-with-the-claude-api"] ]},
  { id:"web", fase:4, nome:"HTML5 e CSS3 (em paralelo)", url:CEV+"html5-css3-modulo1/", aulas:[
    ["m1","Módulo 1"],["m2","Módulo 2"],["m3","Módulo 3"],["m4","Módulo 4"],["m5","Módulo 5"] ]},
  { id:"base", fase:4, nome:"Base já concluída", aulas:[ ["xl","Excel (Curso em Vídeo)"],["log","Lógica de Programação e Algoritmos"] ]}
];

const FASES = {1:"Fase 1 · Base (agora)", 2:"Fase 2 · Analista de Dados", 3:"Fase 3 · Engenharia de Dados", 4:"Em paralelo, quando sobrar tempo"};
const JA_FEITOS = ["claude:c101","base:xl","base:log"];

const CATALOGO = [
  ["Curso em Vídeo","Python, MySQL, Git, HTML e CSS em português.","https://www.cursoemvideo.com/cursos/"],
  ["SQLBolt","SQL interativo direto no navegador.","https://sqlbolt.com"],
  ["Khan Academy","Estatística e matemática em português.","https://pt.khanacademy.org/math/statistics-probability"],
  ["Kaggle Learn","Aulas curtas e práticas de Pandas, SQL e visualização.","https://www.kaggle.com/learn"],
  ["Microsoft Learn","Trilhas de Power BI, SQL, Azure e IA.","https://learn.microsoft.com/pt-br/training/"],
  ["Data Science Academy","Fundamentos de Engenharia de Dados, grátis e com certificado.","https://www.datascienceacademy.com.br/course/fundamentos-de-engenharia-de-dados"],
  ["Hugging Face Learn","Cursos de NLP, agentes e machine learning.","https://huggingface.co/learn"],
  ["Claude Academy","Cursos da Anthropic sobre Claude e fluência em IA.","https://academy.claude.com/courses"],
  ["Escola Virtual de Governo","Cursos gratuitos com certificado, inclusive de dados.","https://www.escolavirtual.gov.br/"]
];
