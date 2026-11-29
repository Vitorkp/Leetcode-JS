/**
 * @param {Function} fn
 * @param {number} t
 * @return {Function}
 */
var timeLimit = function(fn, t) {
    return async function(...args) {
        let timerId;

        const timeoutPromise = new Promise((_, reject) => {
            timerId = setTimeout(() => {
                reject("Time Limit Exceeded");
            }, t);
        });

        try {
            return await Promise.race([fn(...args), timeoutPromise]);
        } finally {
            clearTimeout(timerId);
        }
    };
};