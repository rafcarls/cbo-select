const DATA_URL = "../src/data/occupation.json";
const cbo = new CBOSelect();

(async () => {
    // 1. Criação dinâmica de um select dentro do container especificado
    await cbo.select().create({
        dataUrl: DATA_URL,
        containerSeletor: ".select-container",
        selectClassName: "my-select",
        selectId: "", // Se vazio, o ID será gerado automaticamente
        defaultOption: ["0", "Selecione uma ocupação"],
    });

    // 2. Carregamento de opções em um select existente
    await cbo.select().load({
        dataUrl: DATA_URL,
        selectSeletor: "#occupation-select",
        defaultOption: ["0", "Selecione uma ocupação"],
    });

    // 3. Criação dinâmica de um datalist e um input dentro do container especificado
    await cbo.datalist().create({
        dataUrl: DATA_URL,
        containerSeletor: "#datalist-container",
        inputClassName: "my-input",
        inputId: "occupation-input",
        datalistId: "occupation-datalist",
    });

    // 4. Carregamento de opções em um datalist existente
    await cbo.datalist().load({
        dataUrl: DATA_URL,
        datalistSeletor: "#occupation-datalist",
        inputSeletor: "#occupation-input",
    });
})().then(() => {
    console.log("Todos os seletores CBO carregados com sucesso!");
});
