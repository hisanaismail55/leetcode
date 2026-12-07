/**
 * @param {string[][]} items
 * @param {string} ruleKey
 * @param {string} ruleValue
 * @return {number}
 */
var countMatches = function(items, ruleKey, ruleValue) {
     let count = 0;

    for (let i = 0; i < items.length; i++) {
        if (items[i][
            ruleKey === "type" ? 0 :
            ruleKey === "color" ? 1 : 2
        ] === ruleValue) {
            count++;
        }
    }

    return count;
};