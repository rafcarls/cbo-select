# CBO Select

A biblioteca `CBO` é projetada para manipular dados de ocupações, permitindo a criação e gerenciamento de elementos HTML `<select>` e `<datalist>`.

## O que é a CBO?

A Classificação Brasileira de Ocupações (CBO) é um sistema que identifica as ocupações no mercado de trabalho brasileiro para fins classificatórios junto aos registros administrativos e domiciliares. Instituída por portaria ministerial nº. 397, de 9 de outubro de 2002, a CBO é uma ferramenta importante para a uniformização administrativa das ocupações. Mais informações podem ser encontradas no site oficial da CBO: [Classificação Brasileira de Ocupações](http://www.mtecbo.gov.br/cbosite/pages/home.jsf).

## Funcionalidades

- **Carregamento de Dados**: Inicialmente busca dados de ocupações de um arquivo JSON. Após a primeira obtenção, os dados são armazenados no `sessionStorage` para evitar requisições desnecessárias e melhorar a performance, especialmente considerando que a lista contém 2717 ocorrências.
- **Criação de Elementos HTML**: Permite a criação de elementos `<select>` e `<datalist>` com opções baseadas nos dados de ocupações.
- **Atualização Dinâmica**: Oferece métodos para carregar e atualizar opções em elementos existentes.

## Métodos Principais

### `select()`

- **create(config)**: Cria um novo elemento `<select>` dentro de um container especificado.
- **load(config)**: Carrega opções em um elemento `<select>` existente.

### `datalist()`

- **create(config)**: Cria um novo elemento `<datalist>` e um `<input>` associado dentro de um container especificado.
- **load(config)**: Carrega opções em um elemento `<datalist>` existente.

## Uso

Para utilizar a classe `CBOSelect`, siga os passos abaixo:

### Instanciar a classe:

```javascript
const cbo = new CBOSelect();
```

### Criar um elemento `<select>`:

##### HTML

```html
<div id="select-container"></div>
```

##### JS

```javascript
cbo.select().create({
    dataUrl: "./dist/data/occupation.json",
    containerSeletor: "#select-container",
    selectClassName: "my-select",
    selectId: "occupation-select",
    defaultOption: ["0", "Selecione uma ocupação"],
});
```

### Carregar dados em um elemento `<select>` existente:

##### HTML

```html
<select id="occupation-select"></select>
```

##### JS

```javascript
cbo.select().load({
    dataUrl: "./dist/data/occupation.json",
    selectSeletor: "#occupation-select",
    defaultOption: ["0", "Selecione uma ocupação"],
});
```

### Criar um elemento `<datalist>`:

##### HTML

```html
<div id="datalist-container"></div>
```

##### JS

```javascript
cbo.datalist().create({
    dataUrl: "./dist/data/occupation.json",
    containerSeletor: "#datalist-container",
    inputClassName: "my-input",
    inputId: "occupation-input",
    datalistId: "occupation-datalist",
});
```

### Carregar dados em um elemento `<datalist>` existente:

##### HTML

```html
<input type="text" id="occupation-input" list="occupation-datalist" />
<datalist id="occupation-datalist"></datalist>
```

##### JS

```javascript
cbo.datalist().load({
    dataUrl: "./dist/data/occupation.json",
    datalistSeletor: "#occupation-datalist",
    inputSeletor: "#occupation-input",
});
```

## Observações

1. Consulte o diretório `/demo` para um exemplo completo de uso da biblioteca.

2. Certifique-se de que o caminho da fonte de dados especificado na propriedade `dataUrl` esteja referenciado corretamente.

3. O diretório `/tools` contém um script para conversão de formato CSV para JSON.

## Licença

Este projeto está licenciado sob a [Licença MIT](https://opensource.org/licenses/MIT).

## Autor

Rafael Carls
