ONLY FIXA — শুরু করার নির্দেশনা

এই ZIP-এ আছে:
- Public download website
- Email/password admin login
- Firestore-এ download button যোগ/এডিট/ডিলিট
- Basic SEO files
- Firestore security rules

গুরুত্বপূর্ণ:
Firebase-এ আপনার প্রজেক্ট তৈরি না করলে সাইট এখনই live হবে না। firebase-config.js-এ নিজের Firebase Web App config বসাতে হবে। YOUR_ADMIN_UID-এর জায়গায় Firebase Authentication-এর Admin user UID বসাতে হবে।

সেটআপ:
1) https://console.firebase.google.com/ এ গিয়ে Create project করুন।
2) Project settings > Your apps > Web app তৈরি করে Firebase config কপি করুন।
3) firebase-config.js-এ placeholder-গুলো বদলান।
4) Firebase Authentication > Sign-in method থেকে Email/Password চালু করুন।
5) Authentication > Users থেকে নিজের Admin user তৈরি করুন। UID কপি করুন।
6) firestore.rules-এ YOUR_ADMIN_UID বদলে সেই UID বসান।
7) Firestore Database তৈরি করে firestore.rules-এর নিয়ম Publish করুন।
8) Firebase CLI দিয়ে Hosting deploy করতে হবে; মোবাইলে চাইলে GitHub + Firebase Hosting workflow ব্যবহার করতে পারেন।
9) index.html, admin.html-এ YOUR-DOMAIN.example বদলে আপনার আসল ডোমেইন দিন।
10) Google Search Console-এ domain যোগ করে sitemap.xml submit করুন।

নিরাপত্তা:
- Firebase Admin SDK private key কখনো frontend-এ দেবেন না।
- শুধু নিজের বা ব্যবহারের অনুমতি আছে এমন ফাইল প্রকাশ করুন।
- APK/EXE বা অন্য ফাইল আপলোডের আগে নিরাপত্তা যাচাই করুন।
- গেমের cheat, macro, modified client, anti-cheat bypass বা অননুমোদিত root/exploit ফাইল প্রকাশ করবেন না।
- বিজ্ঞাপন নেটওয়ার্কের নিয়ম অনুযায়ী বিজ্ঞাপন বসান। একাধিক বিজ্ঞাপন দেখাতে বাধ্য করা বা ad click করাতে বলা যাবে না।
- এই starter-এ ad provider-এর script নেই; provider account অনুমোদন ও নিয়ম দেখে আলাদাভাবে যুক্ত করতে হবে।

নোট:
Firebase-এর নতুন SDK/API বা Hosting setup পরিবর্তিত হতে পারে; deploy করার আগে Firebase-এর বর্তমান নির্দেশনা মিলিয়ে নিন।
