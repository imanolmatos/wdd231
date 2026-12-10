 import {navigation} from "../scripts/navigation.mjs";

navigation();

//Thanks
const getString = window.location.search;
console.log(getString);

const myInfo = new URLSearchParams(getString);

document.querySelector("#results").innerHTML = `

<h2>Thanks for subscribing to Azua's Vinyl</h2>
<p> Name: ${myInfo.get("first")} ${myInfo.get("last")}</p>
<p> Email: ${myInfo.get("email")} </p>
<p>Mobile Number: ${myInfo.get("phone")}</p>
<p>Your collector profille : ${myInfo.get("profile")} </p>
<p>You shared with us: ${myInfo.get("description")} </p>
<p>Timestamp: ${myInfo.get("timestamp")} </p>
`
