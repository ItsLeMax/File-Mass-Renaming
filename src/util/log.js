module.exports = {

    /**
     * @description Writes an error message into the console
     * @author ItsLeMax
     * @param { String } message message for the error
     * @since 1.1.2
     */
    error(message) {
        console.log("\x1b[41m" + "[ERROR]" + "\x1b[0m" + " " + message);
    },

    /**
     * @description Writes a warning message into the console
     * @author ItsLeMax
     * @param { String } message message for the warning
     * @since 1.1.2
     */
    warn(message) {
        console.log("\x1b[43m" + "\x1b[30m" + "[WARNING]" + "\x1b[0m" + " " + message);
    },

    /**
     * @description Writes a success message into the console
     * @author ItsLeMax
     * @param { String } message message of success
     * @since 1.1.2
     */
    success(message) {
        console.log("\x1b[42m" + "[SUCCESS]" + "\x1b[0m" + " " + message);
    }

};