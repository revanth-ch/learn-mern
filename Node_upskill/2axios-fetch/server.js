const axios = require("axios");


async function data(){
    const filedata = await axios.post("https://httpdump.app/dumps/f5744c36-4345-4b30-9002-2d4b2121733b", 
        {
            username: "revanth",
            password: "aforapple",
        },
        {
            headers: {
                auth: "hlohlo"
            }
        },
    );
    console.log(filedata.data);
}

data();