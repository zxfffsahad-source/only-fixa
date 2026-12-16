import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const $ = (id) => document.getElementById(id);
let currentItems = [];

$("loginBtn").onclick = async () => {
  $("loginMsg").textContent = "";
  try { await signInWithEmailAndPassword(auth, $("email").value.trim(), $("password").value); }
  catch (e) { $("loginMsg").textContent = "Login failed: " + e.message; }
};
$("logoutBtn").onclick = () => signOut(auth);
onAuthStateChanged(auth, async (user) => {
  $("loginBox").classList.toggle("hidden", !!user);
  $("adminBox").classList.toggle("hidden", !user);
  if (user) await loadItems();
});

async function loadItems() {
  try {
    const snap = await getDocs(query(collection(db, "downloads"), orderBy("sortOrder", "asc")));
    currentItems = snap.docs.map(x => ({id:x.id, ...x.data()}));
    $("adminList").innerHTML = "";
    currentItems.forEach(item => {
      const div = document.createElement("div");
      div.className = "admin-item";
      const title = document.createElement("strong");
      title.textContent = item.title || "(untitled)";
      const info = document.createElement("p");
      info.className = "muted";
      info.textContent = (item.active ? "Published" : "Hidden") + " • " + (item.category || "Uncategorised");
      const edit = document.createElement("button");
      edit.textContent = "Edit";
      edit.onclick = () => fillForm(item);
      const del = document.createElement("button");
      del.textContent = "Delete";
      del.className = "secondary";
      del.onclick = async () => {
        if (confirm("Delete this download item?")) {
          await deleteDoc(doc(db, "downloads", item.id));
          await loadItems();
        }
      };
      div.append(title, info, edit, del);
      $("adminList").appendChild(div);
    });
  } catch (e) { $("formMsg").textContent = "Could not load items: " + e.message; }
}
function fillForm(d) {
  $("docId").value = d.id;
  $("title").value = d.title || "";
  $("category").value = d.category || "";
  $("description").value = d.description || "";
  $("url").value = d.url || "";
  $("imageUrl").value = d.imageUrl || "";
  $("sortOrder").value = d.sortOrder ?? 0;
  $("active").checked = !!d.active;
  window.scrollTo({top:0,behavior:"smooth"});
}
$("clearBtn").onclick = () => $("downloadForm").reset();
$("downloadForm").onsubmit = async (event) => {
  event.preventDefault();
  $("formMsg").textContent = "";
  const url = $("url").value.trim();
  if (!url.startsWith("https://")) { $("formMsg").textContent = "Use a trusted HTTPS download URL."; return; }
  const data = {
    title: $("title").value.trim(),
    category: $("category").value.trim(),
    description: $("description").value.trim(),
    url,
    imageUrl: $("imageUrl").value.trim(),
    sortOrder: Number($("sortOrder").value || 0),
    active: $("active").checked,
    updatedAt: serverTimestamp()
  };
  try {
    const id = $("docId").value;
    if (id) await updateDoc(doc(db, "downloads", id), data);
    else await addDoc(collection(db, "downloads"), {...data, createdAt: serverTimestamp()});
    $("formMsg").textContent = "Saved.";
    $("downloadForm").reset();
    $("docId").value = "";
    $("active").checked = true;
    await loadItems();
  } catch (e) { $("formMsg").textContent = "Save failed: " + e.message; }
};
