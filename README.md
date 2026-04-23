# Página Pessoal Acadêmica

Projeto desenvolvido para a disciplina de Programação Web com o tema **Página Pessoal**, utilizando HTML, CSS e JavaScript puro. O trabalho contém duas versões distintas com o mesmo conteúdo: uma em **Bootstrap 5** e outra em **Tailwind CSS via CDN**.

## Objetivo

Construir uma página pessoal responsiva, organizada e visualmente caprichada para apresentar informações acadêmicas, habilidades, projetos, interesses e formas de contato do estudante.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript puro
- Bootstrap 5 via CDN
- Bootstrap Icons via CDN
- Tailwind CSS via CDN
- Google Fonts

## Estrutura de pastas

```text
/
├── index.html
├── style.css
├── README.md
├── assets/
│   ├── img/
│   │   └── profile-placeholder.svg
│   └── icons/
└── bootstrap/
    ├── index.html
    ├── style.css
    └── script.js
└── tailwind/
    ├── index.html
    ├── style.css
    └── script.js
```

## Explicação das versões

### Página inicial

O arquivo `index.html` da raiz funciona como entrada do projeto e apresenta:

- título do trabalho
- nome do aluno
- descrição resumida da atividade
- acesso direto para a versão Bootstrap
- acesso direto para a versão Tailwind

### Versão Bootstrap

A versão em `bootstrap/index.html` segue a proposta da aula da UFLA, contendo:

- hero com nome, curso, resumo e imagem de perfil
- seção sobre mim
- seção formação
- seção habilidades
- seção projetos
- seção interesses
- seção contato
- rodapé
- navegação por âncoras
- tema claro e escuro com `localStorage`

### Versão Tailwind

A versão em `tailwind/index.html` mantém o mesmo conteúdo, mas com identidade visual mais moderna e refinada, contendo:

- hero com maior destaque visual
- cards com aparência premium
- classes utilitárias combinadas com `tailwind/style.css`
- navegação por âncoras
- menu mobile
- tema claro e escuro com `localStorage`
- funcionamento direto no navegador, sem etapa de build

## Como executar localmente

1. Abra a pasta do projeto.
2. Abra o arquivo `index.html` em um navegador.
3. Clique no card da versão desejada.

O projeto funciona diretamente no navegador e não exige instalação de dependências.

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie todos os arquivos para o repositório.
3. Abra `Settings`.
4. Entre na seção `Pages`.
5. Em `Source`, selecione a branch principal.
6. Escolha a pasta raiz (`/root`).
7. Salve.

Depois disso, o GitHub Pages vai gerar o link público do site.

## Links relativos

- Página inicial: `./index.html`
- Versão Bootstrap: `./bootstrap/index.html`
- Versão Tailwind: `./tailwind/index.html`

## Observações finais

- O projeto foi pensado para fins acadêmicos, com código fácil de explicar.
- A aparência foi refinada para transmitir mais profissionalismo sem perder simplicidade.
- As duas versões funcionam abrindo diretamente no navegador.
