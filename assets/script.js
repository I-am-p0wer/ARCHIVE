const translations = {
  ja: {
    nav_writeups:"Writeups",nav_research:"Research",nav_projects:"Projects",nav_about:"About",
    system:"SYSTEM STATUS: ONLINE",command:"whoami",hero_line1:"BREAK THE",hero_line2:"CODE.",
    hero_sub:"CTFのWriteup、デジタル調査、そして好奇心から生まれた実験の記録。",
    explore:"アーカイブを見る",about_me:"プロフィール",
    writeups_title:"CTF <span>WRITEUPS</span>",writeups_desc:"解法だけでなく、考えた過程も記録する。",
    sample_title:"最初の記事はここから",sample_desc:"このサンプルカードを自分のCTF Writeupに置き換えよう。",
    empty_title:"新しい記録を準備中",empty_desc:"新しい発見をここに追加していく。",
    research_title:"RESEARCH <span>& NOTES</span>",research_desc:"OSINT、Reverse Engineering、Crypto、Forensics。調査で見つけたことや学習メモを蓄積する。",
    projects_title:"PROJECT <span>LOG</span>",projects_desc:"自作CTF問題、ツール、実験の記録。",
    project_placeholder:"制作物をここに掲載します。",project_desc:"問題のアイデア、小さなツール、進行中の実験のための場所。",
    about_title:"ABOUT <span>THE OPERATOR</span>",about_desc:"CTFを通じて、仕組みを理解し、手を動かし、発見を記録する。ここはそのための個人アーカイブ。"
  },
  en: {
    nav_writeups:"Writeups",nav_research:"Research",nav_projects:"Projects",nav_about:"About",
    system:"SYSTEM STATUS: ONLINE",command:"whoami",hero_line1:"BREAK THE",hero_line2:"CODE.",
    hero_sub:"CTF writeups, digital investigations, and experiments driven by curiosity.",
    explore:"EXPLORE ARCHIVE",about_me:"ABOUT ME",
    writeups_title:"CTF <span>WRITEUPS</span>",writeups_desc:"Not just the solution — document the thinking behind it.",
    sample_title:"Your first entry goes here",sample_desc:"Replace this sample card with one of your CTF writeups.",
    empty_title:"More records incoming",empty_desc:"New discoveries will be indexed here.",
    research_title:"RESEARCH <span>& NOTES</span>",research_desc:"A growing collection of OSINT, reverse engineering, cryptography, forensics, and learning notes.",
    projects_title:"PROJECT <span>LOG</span>",projects_desc:"Records of original challenges, tools, and experiments.",
    project_placeholder:"Projects will be listed here.",project_desc:"A home for challenge ideas, small tools, and ongoing experiments.",
    about_title:"ABOUT <span>THE OPERATOR</span>",about_desc:"Learning how things work, experimenting hands-on, and documenting discoveries through CTF. This is a personal archive for that journey."
  }
};
let lang = "ja";
const langButton = document.getElementById("langSwitch");
function setLanguage(next) {
  lang = next;
  document.documentElement.lang = next;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const value = translations[next][el.dataset.i18n];
    if (value !== undefined) el.innerHTML = value;
  });
  langButton.textContent = next === "ja" ? "日本語 / EN" : "EN / 日本語";
}
langButton.addEventListener("click", () => setLanguage(lang === "ja" ? "en" : "ja"));
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".archive-card").forEach(card => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});
setLanguage("ja");
