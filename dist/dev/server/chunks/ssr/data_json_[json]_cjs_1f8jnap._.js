module.exports = [
"[project]/data.json.[json].cjs [app-rsc] (ecmascript, async loader)", ((__turbopack_context__) => {

__turbopack_context__.v((parentImport) => {
    return Promise.all([
  "server/chunks/ssr/data_json_[json]_cjs_1q5ib56._.js"
].map((chunk) => __turbopack_context__.l(chunk))).then(() => {
        return parentImport("[project]/data.json.[json].cjs [app-rsc] (ecmascript)");
    });
});
}),
];