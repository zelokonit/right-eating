window.Data = {
    getDictionary: async function (dicName) {
        try {
            let data = await fetch('../../dictionaries/' + dicName);
            window[dicName] = await data.json();
            window[dicName] = window[dicName][dicName];
        } catch (error) {
            console.log(dicName + ' error:', error);
        }
    }
}