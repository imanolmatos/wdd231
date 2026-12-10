 import {navigation} from "./navigation.mjs";

navigation();

// Subscribe
const timestamp = document.getElementById("timestamp");
const lastOpen = new Date();
timestamp.value = lastOpen.toLocaleString("en-US", { timeZoneName: "short" });