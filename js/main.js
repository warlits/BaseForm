import { Hero } from "./hero.js";
import { Services } from "./services.js";

const hero = document.querySelector("#hero");
const services = document.querySelector("#services");

hero.innerHTML = Hero();
services.innerHTML = Services();