const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));
document.querySelector("#year").textContent = new Date().getFullYear();

// Vervang deze URL zodra je eigen Discord-server klaarstaat.
// Gebruik een permanente uitnodigingslink die je zelf in Discord hebt aangemaakt.
const DISCORD_INVITE_URL = "https://discord.com/";
const discordLink = document.querySelector("#discord-link");
if (discordLink) discordLink.href = DISCORD_INVITE_URL;
