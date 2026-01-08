# 🧪 GUIDE DE TEST - SYSTÈME CRUD

## 🔐 Connexion

### Identifiants :
- **Email** : `ziadmoussi@hotmail.fr`
- **Mot de passe** : `zianocci209`

---

## ✅ TEST 1 : Ajouter une Formation

1. Connectez-vous au Dashboard
2. Cliquez sur "Formations" dans le menu latéral
3. Cliquez sur le bouton "+ Ajouter une Formation"
4. Remplissez le formulaire :
   - **Nom** : Formation Vue.js Avancé
   - **Catégorie** : Développement Frontend
   - **Ville** : Lyon
   - **Durée** : 28 heures
   - **Coût** : 1200 €
   - **Objectifs** : Maîtriser Vue.js 3 et sa composition API
   - **Programme** : 
     ```
     Jour 1: Introduction à Vue 3
     Jour 2: Composition API
     Jour 3: Vuex et Pinia
     Jour 4: Projet pratique
     ```
5. Cliquez sur "Enregistrer la formation"
6. **Vérification** : Vous devriez être redirigé vers la liste et voir votre nouvelle formation

---

## ✅ TEST 2 : Modifier une Formation

1. Dans la liste des formations, cliquez sur l'icône "Éditer" (crayon) d'une formation
2. Modifiez un ou plusieurs champs (ex: changez la ville ou le coût)
3. Cliquez sur "Mettre à jour"
4. **Vérification** : Les modifications doivent apparaître dans la liste

---

## ✅ TEST 3 : Supprimer une Formation

1. Dans la liste des formations, cliquez sur l'icône "Supprimer" (poubelle)
2. Confirmez la suppression
3. **Vérification** : La formation doit disparaître de la liste

---

## ✅ TEST 4 : Ajouter un Formateur

1. Cliquez sur "Formateurs" dans le menu latéral
2. Cliquez sur "+ Ajouter un Formateur"
3. Remplissez le formulaire :
   - **Email** : jean.dupont@example.com
   - **Mot de passe** : password123
   - **Prénom** : Jean
   - **Nom** : Dupont
   - **Compétences** : React, Node.js, TypeScript
   - **Remarques** : Expert en développement fullstack
4. Cliquez sur "Enregistrer"
5. **Vérification** : Le formateur doit apparaître dans la liste

---

## ✅ TEST 5 : Ajouter une Entreprise

1. Cliquez sur "Entreprises" dans le menu latéral
2. Cliquez sur "+ Ajouter une Entreprise"
3. Remplissez le formulaire :
   - **Nom** : TechCorp Solutions
   - **Adresse** : 123 Avenue des Champs, 75008 Paris
   - **Téléphone** : 01 23 45 67 89
   - **Email** : contact@techcorp.fr
   - **Site Web** : https://www.techcorp.fr
4. Cliquez sur "Enregistrer"
5. **Vérification** : L'entreprise doit apparaître dans la liste

---

## 🔍 VÉRIFICATION DANS LA BASE DE DONNÉES

Pour vérifier que les données sont bien enregistrées, ouvrez un terminal et exécutez :

```bash
mysql -u root -e "USE gestionformation; SELECT * FROM formation;"
mysql -u root -e "USE gestionformation; SELECT * FROM formateur f JOIN users u ON f.id = u.id;"
mysql -u root -e "USE gestionformation; SELECT * FROM entreprise;"
```

---

## 🐛 DÉBOGAGE

### Si une formation ne s'enregistre pas :
1. Ouvrez la console du navigateur (F12)
2. Regardez l'onglet "Network" pour voir la requête API
3. Vérifiez la console du serveur backend pour les erreurs

### Si les données ne s'affichent pas :
1. Actualisez la page (F5)
2. Vérifiez que le serveur backend est bien en cours d'exécution
3. Vérifiez que l'URL de l'API est correcte (`http://127.0.0.1:5001/api`)

---

## 📊 RÉSULTATS ATTENDUS

Après tous les tests, vous devriez avoir :
- ✅ Au moins 1 formation créée et visible
- ✅ Au moins 1 formateur créé et visible
- ✅ Au moins 1 entreprise créée et visible
- ✅ Toutes les données persistantes (restent après rechargement)
- ✅ Possibilité de modifier et supprimer chaque élément

---

**Bon test ! 🚀**
