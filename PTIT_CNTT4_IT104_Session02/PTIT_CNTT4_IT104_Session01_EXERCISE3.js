function typeConsole(type="log", ...args) {
    if (type === "log") {
        console.log(...args);
    } else if (type === "error") {
        console.error(...args);
    } else if (type === "warn") {
        console.warn(...args);
    } else if (type === "info") {
        console.info(...args);
    } else {
        console.log("Unknown type:", type, ...args);
    }

}