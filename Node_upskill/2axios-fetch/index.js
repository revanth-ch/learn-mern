const axios = require('axios');

//fetch way of http call 
async function main(){
    const response = await fetch ("https://www.postb.in/1784039906472-4116259948350", {
        method: "POST",
        headers: {
            "auth": "rev 123"
        }
    }, 
);
const texualdata = await(response.text());
console.log(texualdata);
}



//axios way of http call
main();

async function main (){
    const texualdata = await axios.post("https://www.postb.in/1784039906472-4116259948350", {
        headers: {
            "auth": "rev 123"
        }
    });
    console.log(texualdata.data);
}

main();


