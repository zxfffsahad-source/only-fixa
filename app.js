import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, getDocs, query, where, orderBy } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const statusEl = document.querySelector("#status");
const listEl = document.querySelector("#downloads");
document.querySelector("#year").textContent = new Date().getFullYear();

try {
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);
  const q = query(collection(db, "downloads"), where("active", "==", true), orderBy("sortOrder", "asc"));
  const snap = await getDocs(q);
  statusEl.textContent = "";
  if (snap.empty) {
    listEl.innerHTML = '<div class="empty">No downloads have been published yet.</div>';
  } else {
    snap.forEach((item) => {
      const d = item.data();
      // Display only normal HTTPS links. Avoid executable or unknown file links.
      if (typeof d.url !== "string" || !d.url.startsWith("https://")) return;
      const a = document.createElement("a");
      a.className = "download";
      a.href = d.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = "⬇  DOWNLOAD " + (d.title || "FILE").toUpperCase();
      if (d.description) {
        const small = document.createElement("small");
        small.textContent = d.description;
        a.appendChild(small);
      }
      listEl.appendChild(a);
    });
    if (!listEl.children.length) listEl.innerHTML = '<div class="empty">No valid download links are available.</div>';
  }
} catch (e) {
  console.error(e);
  statusEl.textContent = "Firebase setup is not complete yet. Check firebase-config.js and Firestore rules.";
}
