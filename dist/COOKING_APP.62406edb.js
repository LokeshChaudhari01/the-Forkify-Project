const recipeContainer = document.querySelector(".recipe");
const timeout = function(s) {
    return new Promise(function(_, reject) {
        setTimeout(function() {
            reject(new Error(`Request took too long! Timeout after ${s} second`));
        }, s * 1000);
    });
};
// NEW API URL (instead of the one shown in the video)
// https://forkify-api.jonas.io
///////////////////////////////////////
const loadRecipe = async function() {
    try {
        let res = await fetch(`https://forkify-api.jonas.io/api/v2/recipes/5ed6604591c37cdc054bc886?key=<insert your key>`);
        if (!res.ok) throw new Error(`DATA NOT FOUND `);
        let data = await res.json();
        console.log(res, data);
    } catch (err) {
        console.log(err);
    }
};
loadRecipe();

//# sourceMappingURL=COOKING_APP.62406edb.js.map
