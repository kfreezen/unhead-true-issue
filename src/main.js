import "./assets/main.css";

import { createHead } from "@unhead/vue/client";
import { createApp } from "vue";
import App from "./App.vue";

const head = createHead();
const app = createApp(App);

app.use(head);
app.mount("#app");
