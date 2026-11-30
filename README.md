# netprep // cisco — Cours, Simulateur CLI Multi-Équipements & Quizz (CCNP / CCNA)

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live%20Demo-00bceb?style=for-the-badge&logo=github)](https://akune122.github.io/cisco-exam-prep/)
[![Cisco CCNP & CCNA](https://img.shields.io/badge/Cisco-CCNP%20ENCOR%20v9%20%7C%20CCNA%20v7-10b981?style=for-the-badge&logo=cisco)](https://github.com/Akune122/cisco-exam-prep)
[![Zero Dependencies](https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20JS%20%7C%20JSON-334155?style=for-the-badge)](https://github.com/Akune122/cisco-exam-prep)

Plateforme web interactive pour réviser et pratiquer les certifications **Cisco (CCNP ENCOR v9 350-401 & CCNA v7 200-301)**.  
Structurée autour de **3 espaces complémentaires** : **Notions & Aide-Mémoire Commandes IOS**, **Simulateur CLI Multi-Équipements (style Packet Tracer)** et **Quizz / Examens Blancs**.

🔗 **Accéder au site en ligne (GitHub Pages) :** **[https://akune122.github.io/cisco-exam-prep/](https://akune122.github.io/cisco-exam-prep/)**

---

## 🧭 Les 3 Espaces de la Plateforme

### 1. `01 // Notions, Fiches de Cours & Aide-Mémoire Commandes IOS`
- **Aide-Mémoire Commandes Cisco IOS interactif** classé par modules (**CCNA 1**, **CCNA 2**, **CCNA 3**, **CCNP Tunnels GRE & IPsec**, **CCNP ENCOR**) avec recherche instantanée, copie en 1 clic et lien direct vers le TP correspondant.
- **Fiches de cours synthétiques & Glossaire** : définitions expliquées avec des mots simples, points essentiels liés aux questions d'examen et tableaux comparatifs.
- **Schémas d'architecture interactifs** :
  - Négociation **EtherChannel (LACP / PAgP)** & Redondance **FHRP (HSRP / VRRP / GLBP)**
  - Filtrage **LSA 1–7 OSPF** (Stub, Totally Stubby, NSSA) & Algorithme **BGP Best Path (WLLA OMNI)**
  - Chaîne de défense Layer 2 (**DHCP Snooping → DAI → IPSG**) & Flux **IEEE 802.1X / AAA (TACACS+ vs RADIUS)**
  - Inspecteur d'en-têtes **IPv4 / GRE / IPsec / GRE over IPsec** & Échelle **Syslog (0 à 7)**
  - Pile **YANG (NETCONF SSH 830 vs RESTCONF HTTPS 443 vs gNMI)** & Traducteur **JSON / YAML / XML**
  - Fabric **Cisco SD-Access (LISP + VXLAN + TrustSec SGT)** & Architecture **Cisco Catalyst SD-WAN (vBond / vManage / vSmart / WAN Edge)**
  - Modèle **OSI (7 couches & PDU)** + Calculateur visuel de **Sous-Réseaux IPv4 (`/24` à `/30`)**

---

### 2. `02 // Simulateur CLI Multi-Équipements (Style Packet Tracer)`
Un moteur Cisco IOS / IOS-XE embarqué dans le navigateur avec **topologie visuelle multi-équipements** (diodes d'état des liens en temps réel, console indépendante par équipement, autocomplétion `Tab`, abréviations IOS et validation automatique des tâches) :

| TP | Niveau | Topologie | Thèmes & Commandes Pratiquées |
| :--- | :--- | :---: | :--- |
| **TP 01** | CCNA 1 & CCNP | `R1` ↔ `SW1` | Identité, `no ip domain-lookup`, `enable secret`, **AAA Local** (`aaa new-model`, `SSH-LOGIN`), **SSH RSA 2048**, Console & SVI |
| **TP 02** | CCNA 2 | `SW1` ↔ `R1` | Création **VLANs**, `interface range`, **Trunk 802.1Q** (Native 99), **Router-on-a-Stick** (`encapsulation dot1Q 10`) & **Serveur DHCPv4** |
| **TP 03** | CCNA 2 & CCNP | `SW1` ↔ `SW2` | **Rapid-PVST+** (Root Primary, PortFast, BPDU Guard), **Port-Security** (Sticky, Restrict), **DHCP Snooping & DAI**, **LACP** & **HSRP v2** |
| **TP 04** | CCNA 3 | `R1` ↔ `R2` | **OSPFv2** (Router-ID, Passive-Interface, Default-Info, Coût & Timers), **ACL Étendue Nommée** (`FILTRE_WAN`) & **NAT / PAT Overload** |
| **TP 05** | CCNP ENCOR | `RA` ↔ `RB` | **Tunnel GRE Point-à-Point** (`interface tunnel 0`, `tunnel source/destination`, `tunnel mode gre ip`) & Routage statique inter-sites |
| **TP 06** | CCNP ENCOR | `R1` ↔ `R3` | **VPN IPsec Site-à-Site** : ACL 110 trafic intéressant, **IKE Phase 1** (`crypto isakmp policy 10`, AES-256, Group 5, Pre-Share) & **Phase 2** (`transform-set`, `crypto map`) |
| **TP 07** | CCNP ENCOR | `R1` ↔ `R2` | **VRF-Lite** (`ip vrf CLIENT_A`, `rd`, `ip vrf forwarding`), **EIGRP 100**, **eBGP** (AS 65001 ↔ 65002), **NTP**, **Syslog** & **SNMPv3 (`authPriv`)** |

---

### 3. `03 // Quizz par Séries de 10 & Mode Examen Final`
Navigation séparée par parcours (**CCNP ENCOR v9** et **CCNA 1 v7.0**), mélange aléatoire des questions et des options, support des QCM à choix multiples, questions d'association (*Matching*), extraits CLI et schémas avec zoom :

| Parcours | Examen / Checkpoint | Questions | Découpage | Fiche de Cours |
| :--- | :--- | :---: | :---: | :---: |
| **CCNP ENCOR v9** | **Course Final Exam — CCNP ENCOR (v9)** | `63` | 7 Quizz (10 par 10) + Mode Examen (60 Q) | ✅ Incluse |
| **CCNP ENCOR v9** | **Checkpoint : Network Switching (Modules 1 – 7)** | `58` | 6 Quizz (10 par 10) + Mode Examen (58 Q) | ✅ Incluse |
| **CCNP ENCOR v9** | **Checkpoint : Network Routing (Modules 8 – 13)** | `45` | 5 Quizz (10 par 10) + Mode Examen (45 Q) | ✅ Incluse |
| **CCNP ENCOR v9** | **Checkpoint : Network Security (Modules 14 – 16)** | `28` | 3 Quizz (10 par 10) + Mode Examen (28 Q) | ✅ Incluse |
| **CCNP ENCOR v9** | **Checkpoint : Virtualization & Network Services (Modules 17 – 20)** | `30` | 3 Quizz (10 par 10) + Mode Examen (30 Q) | ✅ Incluse |
| **CCNP ENCOR v9** | **Checkpoint : Programmability (Modules 21 – 22)** | `17` | 2 Quizz (10 par 10) + Mode Examen (17 Q) | ✅ Incluse |
| **CCNP ENCOR v9** | **Checkpoint : Software-Defined Networking (Modules 23 – 26)** | `33` | 4 Quizz (10 par 10) + Mode Examen (33 Q) | ✅ Incluse |
| **CCNA 1 v7.0** | **Course Final Exam — CCNA 1 v7.0 (ITN)** | `156` | 16 Quizz (10 par 10) + Mode Examen (60 Q) | ✅ Incluse |

---

## 📁 Architecture du projet

```text
cisco-exam-prep/
├── index.html                           # Point d'entrée de l'application (SPA)
├── css/
│   └── styles.css                       # Direction artistique sobre & technique (Dark / Light)
├── js/
│   ├── ios-simulator.js                 # Moteur CLI Cisco IOS multi-équipements, 7 TP & Aide-mémoire commandes
│   └── app.js                           # Navigation, fiches de notions, schémas interactifs & moteur de Quizz
├── data/
│   ├── catalog.json                     # Catalogue des parcours et des examens
│   ├── study-guides.js                  # Fiches de cours, définitions simples & données des schémas interactifs
│   ├── exams/                           # Banques de questions JSON (CCNP ENCOR v9 & CCNA 1 v7.0)
│   └── fallback-bundle.js               # Bundle auto-généré pour utilisation locale hors-serveur (file://)
├── assets/
│   └── images/                          # Topologies et illustrations locales des questions
├── scripts/
│   └── import-itexam.mjs                # Script Node.js d'extraction et de mise à jour du bundle
└── .github/
    └── workflows/
        └── pages.yml                    # Déploiement automatique vers GitHub Pages
```

---

## 🚀 Utilisation en local

Aucune dépendance `npm` ni serveur n'est requis :

1. Clonez le dépôt :
   ```bash
   git clone https://github.com/Akune122/cisco-exam-prep.git
   cd cisco-exam-prep
   ```
2. Ouvrez directement `index.html` dans votre navigateur, ou lancez un serveur statique local :
   ```bash
   npx serve .
   ```
