# 🚀 Guide de Déploiement - Portfolio FlashIA

Ce guide vous explique comment héberger votre portfolio artistique sur différentes plateformes.

## 📋 Options d'Hébergement

### 1. 🟢 **Vercel (Recommandé - Gratuit)**
- ✅ Parfait pour React
- ✅ Déploiement automatique depuis GitHub
- ✅ SSL inclus
- ✅ CDN global

**Installation:**
```bash
npm i -g vercel
vercel --cwd frontend
```

**Fichier:** `vercel.json` ✅

---

### 2. 🔵 **Netlify (Gratuit)**
- ✅ Simple à utiliser
- ✅ Déploiement par glisser-déposer
- ✅ Formulaires intégrés

**Installation:**
1. Connectez votre repo GitHub à Netlify
2. Build command: `yarn build`
3. Publish directory: `frontend/build`

**Fichier:** `netlify.toml` ✅

---

### 3. 🐳 **Docker (Auto-hébergement)**
- ✅ Contrôle total
- ✅ Base de données incluse
- ✅ Production-ready

**Commandes:**
```bash
chmod +x deploy.sh
./deploy.sh production
```

**Fichiers:** `Dockerfile`, `docker-compose.yml`, `nginx.conf` ✅

---

### 4. 🚂 **Railway (Payant)**
- ✅ Déploiement simple
- ✅ Base de données intégrée

**Fichier:** `railway.json` ✅

---

### 5. 🟣 **Heroku (Payant)**
- ✅ Plateforme établie
- ✅ Add-ons disponibles

**Fichier:** `heroku.yml` ✅

---

## 🎯 **Recommandation pour FlashIA**

### Pour commencer (Gratuit):
**Netlify** ou **Vercel** - Parfait pour un portfolio statique

### Pour évoluer (Avec backend):
**Docker + VPS** ou **Railway** - Pour les fonctionnalités avancées

---

## 📁 Structure des Fichiers

```
/app/
├── 📄 vercel.json          # Configuration Vercel
├── 📄 netlify.toml         # Configuration Netlify  
├── 🐳 Dockerfile           # Image Docker principale
├── 🐳 docker-compose.yml   # Orchestration complète
├── 📄 nginx.conf           # Configuration Nginx
├── 📄 init-mongo.js        # Initialisation MongoDB
├── 🚀 deploy.sh            # Script de déploiement
├── 📄 railway.json         # Configuration Railway
└── 📄 heroku.yml           # Configuration Heroku
```

---

## 🔧 Configuration Requise

### Variables d'environnement:
```env
MONGO_URL=mongodb://localhost:27017/flashia_portfolio
DB_NAME=flashia_portfolio
REACT_APP_BACKEND_URL=https://your-domain.com
```

### Domaine suggéré:
- `flashia-portfolio.com`
- `flashia-art.fr`
- `dessins-flashia.com`

---

## 🛡️ Sécurité Production

- ✅ SSL/HTTPS configuré
- ✅ Rate limiting API
- ✅ Headers de sécurité
- ✅ Backup automatique MongoDB

---

## 📞 Support

Pour toute question technique, consultez:
- Documentation Vercel: https://vercel.com/docs
- Documentation Netlify: https://docs.netlify.com
- Documentation Docker: https://docs.docker.com

---

## 🎨 Prêt pour le lancement !

Votre portfolio FlashIA est maintenant prêt à être déployé sur la plateforme de votre choix. 

**Suggestion:** Commencez avec Netlify pour tester, puis migrez vers Docker pour la production finale.