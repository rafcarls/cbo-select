/**
 * Classe para geração de elementos select e datalist com lista de ocupações.
 */
class CBOSelect {
    /**
     * Construtor da classe.
     *
     * @property {string} dataUrl - URL do arquivo JSON contendo as ocupações.
     * @property {Array} cboOccupationsList - Lista de ocupações carregadas.
     * @property {string} cboOccupationsStorageKey - Chave de armazenamento para sessionStorage.
     * @property {boolean} unloaded - Indica se os dados ainda não foram carregados.
     */
    constructor() {
        this.dataUrl;
        this.cboOccupationsList = [];
        this.cboOccupationsStorageKey = "cboOccupations";
        this.unloaded = this.cboOccupationsList.length === 0;
    }

    /**
     * Métodos para manipulação de elementos select.
     *
     * @returns {Object} Métodos para criar e carregar elementos select.
     */
    select() {
        return {
            /**
             * Cria um elemento select dentro de um container especificado.
             *
             * @param {Object} config - Configuração para o elemento select.
             * @param {string} config.dataUrl - URL do arquivo JSON contendo as ocupações.
             * @param {string} config.containerSeletor - Seletor do container onde o select será inserido.
             * @param {string} config.selectClassName - Classe CSS para o select.
             * @param {string} config.selectId - ID para o select.
             * @param {Array} [config.defaultOption] - Opção padrão para o select.
             */
            create: async (config) => {
                const { dataUrl, containerSeletor, selectClassName, selectId, defaultOption } = config;

                if (!this.dataUrl && dataUrl) this.dataUrl = dataUrl;
                if (this.unloaded) await this.#fetchData();

                const container = document.querySelector(containerSeletor);

                if (!container) throw new Error(`Seletor "${containerSeletor}" não encontrado.`);

                const select = document.createElement("select");

                if (selectClassName) select.className = selectClassName;
                if (selectId) select.id = selectId;

                const fragment = this.#createOptions({
                    defaultOption: defaultOption,
                    isDatalist: false,
                });

                select.appendChild(fragment);
                container.appendChild(select);
            },

            /**
             * Carrega opções em um elemento select existente.
             *
             * @param {Object} config - Configuração para o carregamento do select.
             * @param {string} config.dataUrl - URL do arquivo JSON contendo as ocupações.
             * @param {string} config.selectSeletor - Seletor do select a ser carregado.
             * @param {Array} [config.defaultOption] - Opção padrão para o select.
             */
            load: async (config) => {
                const { dataUrl, selectSeletor, defaultOption } = config;

                if (!this.dataUrl && dataUrl) this.dataUrl = dataUrl;
                if (this.unloaded) await this.#fetchData();

                const select = document.querySelector(selectSeletor);

                if (!select) throw new Error(`Seletor "${selectSeletor}" não encontrado.`);

                const fragment = this.#createOptions({
                    defaultOption: defaultOption,
                    isDatalist: false,
                });

                select.innerHTML = "";
                select.appendChild(fragment);
            },
        };
    }

    /**
     * Métodos para manipulação de elementos datalist.
     *
     * @returns {Object} Métodos para criar e carregar elementos datalist.
     */
    datalist() {
        return {
            /**
             * Cria um elemento datalist e um input associado dentro de um container especificado.
             *
             * @param {Object} config - Configuração para o elemento datalist e input.
             * @param {string} config.dataUrl - URL do arquivo JSON contendo as ocupações.
             * @param {string} config.containerSeletor - Seletor do container onde o datalist será inserido.
             * @param {string} [config.inputClassName] - Classe CSS para o input.
             * @param {string} [config.inputId] - ID para o input.
             * @param {string} [config.datalistId] - ID para o datalist.
             */
            create: async (config) => {
                let { dataUrl, containerSeletor, inputClassName, inputId, datalistId } = config;
                datalistId = datalistId === "" ? this.#generateId(20) : datalistId;

                if (!this.dataUrl && dataUrl) this.dataUrl = dataUrl;
                if (this.unloaded) await this.#fetchData();

                const container = document.querySelector(containerSeletor);

                if (!container) throw new Error(`Seletor "${containerSeletor}" não encontrado.`);

                const datalist = document.createElement("datalist");
                datalist.id = datalistId;

                const fragment = this.#createOptions({
                    defaultOption: null,
                    isDatalist: true,
                });

                datalist.appendChild(fragment);

                const input = document.createElement("input");
                input.type = "text";
                input.className = inputClassName;
                input.id = inputId;
                input.setAttribute("list", datalistId);

                container.appendChild(input);
                container.appendChild(datalist);
            },

            /**
             * Carrega opções em um elemento datalist existente.
             *
             * @param {Object} config - Configuração para o carregamento do datalist.
             * @param {string} config.dataUrl - URL do arquivo JSON contendo as ocupações.
             * @param {string} config.datalistSeletor - Seletor do datalist a ser carregado.
             * @param {string} config.inputSeletor - Seletor do input associado ao datalist.
             */
            load: async (config) => {
                const { dataUrl, datalistSeletor, inputSeletor } = config;

                if (!this.dataUrl && dataUrl) this.dataUrl = dataUrl;
                if (this.unloaded) await this.#fetchData();

                const datalist = document.querySelector(datalistSeletor);
                const input = document.querySelector(inputSeletor);

                if (!datalist) throw new Error(`Seletor "${datalistSeletor}" não encontrado.`);
                if (!input) throw new Error(`Seletor "${inputSeletor}" não encontrado.`);

                const fragment = this.#createOptions({
                    defaultOption: null,
                    isDatalist: true,
                });

                datalist.innerHTML = "";
                datalist.appendChild(fragment);

                input.setAttribute("list", datalist.id);
            },
        };
    }

    /**
     * Busca dados de ocupações de uma URL ou do sessionStorage.
     *
     * @private
     * @remarks Utiliza o sessionStorage para armazenar dados localmente, evitando requisições desnecessárias e melhorando a performance.
     */
    async #fetchData() {
        try {
            const cboOccupationsSessionData = sessionStorage.getItem(this.cboOccupationsStorageKey);

            if (cboOccupationsSessionData) {
                try {
                    this.cboOccupationsList = JSON.parse(cboOccupationsSessionData);
                } catch (error) {
                    console.error("Falha ao fazer parse do sessionStorage:", error);

                    sessionStorage.removeItem(this.cboOccupationsStorageKey);
                    this.cboOccupationsList = [];
                }
            } else {
                if (!this.dataUrl) throw new Error("URL da fonte de dados inválida.");

                const response = await fetch(this.dataUrl);

                if (!response.ok)
                    throw new Error(`Erro ao carregar dados da URL "${this.dataUrl}": ${response.status} ${response.statusText}`);

                this.cboOccupationsList = await response.json();
                this.#toUpper();
                this.#sortData();

                sessionStorage.setItem(this.cboOccupationsStorageKey, JSON.stringify(this.cboOccupationsList));
            }

            this.unloaded = false;
        } catch (error) {
            console.error(error);
        }
    }

    /**
     * Ordena a lista de ocupações por título.
     *
     * @private
     */
    #sortData() {
        const collator = new Intl.Collator("pt-BR", { sensitivity: "base" });
        this.cboOccupationsList.sort((a, b) => collator.compare(a.TITULO, b.TITULO));
    }

    /**
     * Converte a propriedade "TITULO" para maiúsculas em cada item da lista.
     *
     * @private
     */
    #toUpper() {
        this.cboOccupationsList = this.cboOccupationsList.map((item) => ({
            ...item,
            TITULO: item.TITULO.toUpperCase(),
        }));
    }

    /**
     * Cria opções para elementos select ou datalist.
     *
     * @private
     * @param {Object} config - Configuração para criação de opções.
     * @param {Array} [config.defaultOption] - Opção padrão para o select.
     * @param {boolean} config.isDatalist - Indica se as opções são para um datalist.
     * @returns {DocumentFragment} Fragmento de documento contendo as opções.
     */
    #createOptions(config) {
        const { defaultOption, isDatalist } = config;
        const fragment = document.createDocumentFragment();

        if (!isDatalist) {
            const optionDefault = document.createElement("option");
            optionDefault.value = defaultOption && defaultOption.length > 0 ? defaultOption[0] : "";
            optionDefault.textContent = defaultOption && defaultOption.length > 0 ? defaultOption[1] : "Selecione";

            fragment.appendChild(optionDefault);
        }

        this.cboOccupationsList.forEach((item) => {
            const option = document.createElement("option");
            option.value = !isDatalist ? item.CODIGO : item.TITULO;

            if (!isDatalist) option.textContent = item.TITULO;

            fragment.appendChild(option);
        });

        return fragment;
    }

    /**
     * Gera um ID aleatório de um comprimento especificado.
     *
     * @private
     * @param {number} length - Comprimento do ID a ser gerado.
     * @returns {string} ID gerado aleatoriamente.
     */
    #generateId(length) {
        const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        return Array.from({ length }, () => characters.charAt((Math.random() * characters.length) | 0)).join("");
    }
}
