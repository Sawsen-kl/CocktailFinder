# 🍸 CocktailFinder

Application front-end simple (HTML/CSS/JS) pour **rechercher, filtrer et découvrir des cocktails** à partir d’un petit jeu de données local.  
Fonctionnalités : **filtre par type**, **recherche en temps réel**, **mode sombre avec persistance**, **“Je suis chanceux”**.

---

## 🎯 Objectifs pédagogiques
- Manipuler le DOM en JavaScript  
- Gérer des **filtres** et une **barre de recherche**  
- Implémenter un **mode sombre** persistant avec `localStorage`  
- Structurer un mini-projet front-end (HTML/CSS/JS + données locales)

---

## 🚀 Démo locale

Ouvre simplement `index.html` dans ton navigateur :

```bash
# Option 1 — double-cliquer sur index.html
# Option 2 — via un petit serveur local (recommandé)
# Python 3 :
python -m http.server 5500

# Puis visite : http://localhost:5500
```

## 🧭 Fonctionnalités

- 🔎 Recherche dynamique par nom ou ingrédient
- 🏷️ Filtres par type : Tous, Fruité, Sans alcool, Fort
- 🎲 Je suis chanceux : affiche un cocktail aléatoire
- 🌙 Mode sombre (toggle) avec persistance via localStorage
- 🖼️ Cartes responsives (Bootstrap) avec image, nom, type, ingrédients

## 🧱 Tech stack

- HTML5, CSS3, JavaScript 
- Bootstrap 5 (CDN)
- Font Awesome (icônes, CDN)

## 📂 Structure du projet
.
├── index.html
├── style.css
├── README.md
└── js/
    ├── data.js
    └── script.js

- index.html : structure de la page, liens Bootstrap/Font Awesome, boutons de filtre, champ de recherche
- style.css : styles additionnels et mode sombre
- js/data.js : source de données locale (tableau cocktails)
- js/script.js : logique d’affichage, filtres, recherche, dark mode, aléatoire
