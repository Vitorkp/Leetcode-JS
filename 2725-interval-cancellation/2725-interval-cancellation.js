/**
 * @param {Function} fn
 * @param {Array} args
 * @param {number} t
 * @return {Function}
 */
var cancellable = function(fn, args, t) {
    // Executa fn imediatamente na chamada inicial (0ms)
    fn(...args);

    // Repete a execução de fn a cada 't' milissegundos
    const intervalId = setInterval(() => {
        fn(...args);
    }, t);

    // Retorna a função que interrompe o intervalo quando chamada
    return function cancelFn() {
        clearInterval(intervalId);
    };
};