/**
 * Converte uma string CSV em uma string JSON.
 *
 * @param {string} csvString - A string CSV a ser convertida.
 * @returns {string} - A string JSON resultante.
 *
 * @example
 * const csvString = `
 *     codigo;nome
 *     001;Maçã
 *     002;Banana
 *     003;Laranja
 * `;
 * console.log(csvToJson(csvString));
 * // Saída:
 * // [
 * //   { "codigo": "001", "nome": "Maçã" },
 * //   { "codigo": "002", "nome": "Banana" },
 * //   { "codigo": "003", "nome": "Laranja" },
 * // ]
 */
function csvToJson(csvString) {
    const lines = csvString.trim().split(/\r?\n/);
    const columnNames = lines[0].split(";").map((header) => header.trim());

    return JSON.stringify(
        lines.slice(1).reduce((jsonArray, line) => {
            const values = line.split(";").map((value) => value.trim());

            if (values.length === columnNames.length)
                jsonArray.push(Object.fromEntries(columnNames.map((key, index) => [key, values[index]])));

            return jsonArray;
        }, []),
        null,
        2
    );
}
