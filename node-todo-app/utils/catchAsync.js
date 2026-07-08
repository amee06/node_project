module.exports = (fn) => {
    return (req, res, next) => {
        fn(req, res, next).catch(next);
    };
};

//what is dose
// If your async function fails,
// 👉 error automatically goes to Express error handler
// 👉 app does NOT crash
// 👉 no try-catch needed everywhere