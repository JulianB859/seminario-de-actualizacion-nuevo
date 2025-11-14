import "./components/WCLoginForm.js";
import "./components/WCToDoList.js";

export let token = localStorage.getItem("token") || null;

export function setToken(nuevoToken) {
  token = nuevoToken;
  if (nuevoToken) {
    localStorage.setItem("token", nuevoToken);
  } else {
    localStorage.removeItem("token");
  }
}
