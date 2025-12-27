const express = require('express');
const path = require('path');
const fs = require('fs');
const bodyParser = require("body-parser");
const app = express();
const PORT = 2020;
const home = require("./index");
app.use(home);
app.use(express.json());


app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Route pour gérer le login
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  // Lire le fichier JSON
  fs.readFile("user.json", "utf8", (err, data) => {
    if (err) {
      console.error("Erreur lors de la lecture du fichier JSON :", err);
      return res.status(500).send("Erreur interne du serveur");
    }

    // Parse les utilisateurs depuis le fichier JSON
    const users = JSON.parse(data);
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
      fs.readFile('./public/dashhome.html', 'utf-8', (err, data) => {
              if (err){
                  console.log(err)
              }
              else{
                  res.writeHead(200,{"content-type":"text/html"})
                  res.write(data)
                  res.end()
              }
          })
    } else {
      res.send(`<h1>Échec de la connexion</h1><p>Nom d'utilisateur ou mot de passe incorrect.</p><a href="/">Réessayer</a>`);
    }
  });
});





const departementFilePath = path.join(__dirname, 'departement.json');
const employeFilePath = path.join(__dirname, 'employe.json');
const absenceFilePath=path.join(__dirname,'absence.json');
const congeFilePath=path.join(__dirname,'conge.json');
const equipFilePath=path.join(__dirname,'equipement.json');

let absences=JSON.parse(fs.readFileSync(absenceFilePath,'utf-8'));
let conges=JSON.parse(fs.readFileSync(congeFilePath,'utf-8'));
let equipements=JSON.parse(fs.readFileSync(equipFilePath,'utf-8'));
let departements = JSON.parse(fs.readFileSync(departementFilePath, 'utf8'));
let employes = JSON.parse(fs.readFileSync(employeFilePath, 'utf8'));



// Routes API pour les départements


app.get('/departement', (req, res) => {
    res.status(200).json(departements);
});

app.get('/departement/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const departement = departements.find(d => d.id === id);
    if (departement) {
        res.status(200).json(departement);
    } else {
        res.status(404).json({ message: 'Département non trouvé' });
    }
});

app.post('/departement', (req, res) => {
    const newDepartement = req.body;
    if (!newDepartement.id || !newDepartement.nom || !newDepartement.localisation) {
        return res.status(400).json({ message: 'Données invalides' });
    }
    departements.push(newDepartement);
    fs.writeFile(departementFilePath, JSON.stringify(departements, null, 2), (err) => {
        if (err) {
            console.error('Erreur lors de l\'enregistrement:', err);
            return res.status(500).json({ message: 'Erreur lors de l\'enregistrement' });
        }
        res.status(200).json(departements);
    });
});

app.put('/departement/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const departement = departements.find(d => d.id === id);
    if (departement) {
        Object.assign(departement, req.body);
        fs.writeFile(departementFilePath, JSON.stringify(departements, null, 2), (err) => {
            if (err) {
                console.error('Erreur lors de la mise à jour:', err);
                return res.status(500).json({ message: 'Erreur lors de la mise à jour' });
            }
            res.status(200).json(departement);
        });
    } else {
        res.status(404).json({ message: 'Département non trouvé' });
    }
});

app.delete('/departement/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = departements.findIndex(d => d.id === id);
    if (index !== -1) {
        departements.splice(index, 1);
        fs.writeFile(departementFilePath, JSON.stringify(departements, null, 2), (err) => {
            if (err) {
                console.error('Erreur lors de la suppression:', err);
                return res.status(500).json({ message: 'Erreur lors de la suppression' });
            }
            res.status(200).json(departements);
        });
    } else {
        res.status(404).json({ message: 'Département non trouvé' });
    }
});

app.get('/departement/select', (req, res) => {
    const selectOptions = departements.map(d => ({ value: d.id, label: d.nom }));
    res.status(200).json(selectOptions);
});



// Routes API pour les employés
app.get('/employe', (req, res) => {
    res.status(200).json(employes);
});

app.get('/employe/:matricule', (req, res) => {
    const mat = parseInt(req.params.matricule);
    const employe = employes.find(e => e.matricule === mat);
    if (employe) {
        res.status(200).json(employe);
    } else {
        res.status(404).json({ message: 'Employé non trouvé' });
    }
});

app.post('/employe', (req, res) => {
    const newEmploye = req.body;

    // Validation des données de l'employé
    if (!newEmploye.matricule || !newEmploye.nom || !newEmploye.prenom || !newEmploye.departementId) {
        return res.status(400).json({ message: 'Données invalides. Assurez-vous d\'inclure matricule, nom, prénom, et departementId.' });
    }

    // Vérification de l'existence du département
    const departementExists = departements.some(d => d.id === newEmploye.departementId);
    if (!departementExists) {
        return res.status(400).json({ message: 'Le département spécifié n\'existe pas.' });
    }

    // Ajout de l'employé
    employes.push(newEmploye);
    fs.writeFile(employeFilePath, JSON.stringify(employes, null, 2), (err) => {
        if (err) {
            console.error('Erreur lors de l\'enregistrement:', err);
            return res.status(500).json({ message: 'Erreur lors de l\'enregistrement' });
        }
        res.status(200).json(employes);
    });
});

app.put('/employe/:matricule', (req, res) => {
    const mat = parseInt(req.params.matricule);
    const employe = employes.find(e => e.matricule === mat);
    if (employe) {
        Object.assign(employe, req.body);
        fs.writeFile(employeFilePath, JSON.stringify(employes, null, 2), (err) => {
            if (err) {
                console.error('Erreur lors de la mise à jour:', err);
                return res.status(500).json({ message: 'Erreur lors de la mise à jour' });
            }
            res.status(200).json(employe);
        });
    } else {
        res.status(404).json({ message: 'Employé non trouvé' });
    }
});

app.delete('/employe/:matricule', (req, res) => {
    const mat = parseInt(req.params.matricule);
    const index = employes.findIndex(e => e.matricule === mat);
    if (index !== -1) {
        employes.splice(index, 1);
        fs.writeFile(employeFilePath, JSON.stringify(employes, null, 2), (err) => {
            if (err) {
                console.error('Erreur lors de la suppression:', err);
                return res.status(500).json({ message: 'Erreur lors de la suppression' });
            }
            res.status(200).json(employes);
        });
    } else {
        res.status(404).json({ message: 'Employé non trouvé' });
    }
});

//Gestion absence

// Route pour récupérer toutes les absences
app.get('/absence', (req, res) => {
    res.status(200).json(absences);
});

// Route pour récupérer une absence spécifique
app.get('/absence/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const absence = absences.find(a => a.id === id);
    if (absence) {
        res.status(200).json(absence);
    } else {
        res.status(404).json({ message: 'Absence non trouvée' });
    }
});

// Route pour ajouter une nouvelle absence
app.post('/absence', (req, res) => {
    const { id, employeId, date, nombreH } = req.body;

    if (!id || !employeId || !date || !nombreH) {
        return res.status(400).json({ message: 'Données invalides. Tous les champs sont requis.' });
    }

    // Ajouter l'absence à la liste ou base de données
    const newAbsence = { id, employeId, date, nombreH };
    absences.push(newAbsence);
    fs.writeFile(absenceFilePath, JSON.stringify(absences, null, 2), (err) => {
        if (err) {
            console.error('Erreur lors de l\'enregistrement:', err);
            return res.status(500).json({ message: 'Erreur lors de l\'enregistrement' });
        }
        res.status(201).json(newAbsence);
    });
});

// Route pour mettre à jour une absence
app.put('/absence/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const absence = absences.find(a => a.id === id);
    if (absence) {
        Object.assign(absence, req.body);
        fs.writeFile(absenceFilePath, JSON.stringify(absences, null, 2), (err) => {
            if (err) {
                console.error('Erreur lors de la mise à jour:', err);
                return res.status(500).json({ message: 'Erreur lors de la mise à jour' });
            }
            res.status(200).json(absence);
        });
    } else {
        res.status(404).json({ message: 'Absence non trouvée' });
    }
});

// Route pour supprimer une absence
app.delete('/absence/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = absences.findIndex(a => a.id === id);
    if (index !== -1) {
        absences.splice(index, 1);
        fs.writeFile(absenceFilePath, JSON.stringify(absences, null, 2), (err) => {
            if (err) {
                console.error('Erreur lors de la suppression:', err);
                return res.status(500).json({ message: 'Erreur lors de la suppression' });
            }
            res.status(200).json(absences);
        });
    } else {
        res.status(404).json({ message: 'Absence non trouvée' });
    }
});



//gestion conge
app.get('/conge', (req, res) => {
    res.status(200).json(conges);
});

// Route pour récupérer un congé spécifique
app.get('/conge/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const conge = conges.find(c => c.id === id);
    if (conge) {
        res.status(200).json(conge);
    } else {
        res.status(404).json({ message: 'Congé non trouvé' });
    }
});

// Route pour ajouter un nouveau congé
app.post('/conge', (req, res) => {
    const { id,employeId, dateDebut, dateFin, periode } = req.body;

    if (!id||!employeId || !dateDebut || !dateFin || !periode) {
        return res.status(400).json({ message: 'Données invalides. Tous les champs sont requis.' });
    }

    // Ajouter le congé à la liste ou base de données
    const newConge = { id,employeId, dateDebut, dateFin, periode };
    conges.push(newConge);
    fs.writeFile(congeFilePath, JSON.stringify(conges, null, 2), (err) => {
        if (err) {
            console.error('Erreur lors de l\'enregistrement:', err);
            return res.status(500).json({ message: 'Erreur lors de l\'enregistrement' });
        }
        res.status(201).json(newConge);
    });
});

// Route pour mettre à jour un congé
app.put('/conge/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const conge = conges.find(c => c.id === id);
    if (conge) {
        Object.assign(conge, req.body);
        fs.writeFile(congeFilePath, JSON.stringify(conges, null, 2), (err) => {
            if (err) {
                console.error('Erreur lors de la mise à jour:', err);
                return res.status(500).json({ message: 'Erreur lors de la mise à jour' });
            }
            res.status(200).json(conge);
        });
    } else {
        res.status(404).json({ message: 'Congé non trouvé' });
    }
});

// Route pour supprimer un congé
app.delete('/conge/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = conges.findIndex(c => c.id === id);
    if (index !== -1) {
        conges.splice(index, 1);
        fs.writeFile(congeFilePath, JSON.stringify(conges, null, 2), (err) => {
            if (err) {
                console.error('Erreur lors de la suppression:', err);
                return res.status(500).json({ message: 'Erreur lors de la suppression' });
            }
            res.status(200).json(conges);
        });
    } else {
        res.status(404).json({ message: 'Congé non trouvé' });
    }
});

//gestion des equipements
app.get('/equipement', (req, res) => {
    res.status(200).json(equipements);
});

// Route pour récupérer un équipement spécifique
app.get('/equipement/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const equipement = equipements.find(e => e.id === id);
    if (equipement) {
        res.status(200).json(equipement);
    } else {
        res.status(404).json({ message: 'Équipement non trouvé' });
    }
});
app.post('/equipement', (req, res) => {
    const { id, code, nombre, departementId } = req.body;

    if (!id || !code || !nombre || !departementId) {
        return res.status(400).json({ message: 'Données invalides. Tous les champs sont requis.' });
    }

    // Ajouter le nouvel équipement à la liste
    const newEquipement = { id, code, nombre, departementId };
    equipements.push(newEquipement);
    fs.writeFile(equipFilePath, JSON.stringify(equipements, null, 2), (err) => {
        if (err) {
            console.error('Erreur lors de l\'enregistrement:', err);
            return res.status(500).json({ message: 'Erreur lors de l\'enregistrement' });
        }
        res.status(201).json(newEquipement);
    });
});
app.put('/equipement/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const equipement = equipements.find(e => e.id === id);
    if (equipement) {
        Object.assign(equipement, req.body);
        fs.writeFile(equipFilePath, JSON.stringify(equipements, null, 2), (err) => {
            if (err) {
                console.error('Erreur lors de la mise à jour:', err);
                return res.status(500).json({ message: 'Erreur lors de la mise à jour' });
            }
            res.status(200).json(equipement);
        });
    } else {
        res.status(404).json({ message: 'Équipement non trouvé' });
    }
});
app.delete('/equipement/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = equipements.findIndex(e => e.id === id);
    if (index !== -1) {
        equipements.splice(index, 1);
        fs.writeFile(equipFilePath, JSON.stringify(equipements, null, 2), (err) => {
            if (err) {
                console.error('Erreur lors de la suppression:', err);
                return res.status(500).json({ message: 'Erreur lors de la suppression' });
            }
            res.status(200).json(equipements);
        });
    } else {
        res.status(404).json({ message: 'Équipement non trouvé' });
    }
});

// Gestion des erreurs 404
app.use((req, res) => {
    res.status(404).json({ message: 'Route non trouvée' });
});



// Démarrage du serveur

app.listen(PORT, () => {
    console.log(`Serveur en cours d'exécution sur http://localhost:${PORT}`);
});