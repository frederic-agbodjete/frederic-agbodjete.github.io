// Contenu du portfolio. Le plus simple pour le modifier : ouvrir admin.html,
// remplir les formulaires, puis remplacer ce fichier par celui exporté.
window.PROFIL = {
  "identite": {
    "nom": "Frédéric Agbodjete",
    "titre": "Data Analyst · Consultant Data",
    "accroche": "Data Analyst certifié Power BI, 4 ans d'expérience : de l'extraction des données jusqu'aux tableaux de bord qui aident les équipes métiers à décider.",
    "apropos": "Je maîtrise l'ensemble du cycle de vie de la donnée : extraction et transformation (SQL, Python, Dataiku, Power Query, Azure Data Factory), modélisation, visualisation avec Power BI et automatisation (Power Automate, Microsoft Fabric, Databricks).\n\nJ'accompagne les équipes métiers dans l'identification de leurs besoins (AMO) et la mise en place de solutions décisionnelles adaptées, de la définition des KPI à la recette fonctionnelle et à la formation des utilisateurs.\n\nJ'ai travaillé dans l'industrie agroalimentaire (Roquette Frères), la logistique (GEODIS) et la banque (Coris Bank International).",
    "localisation": "Île-de-France (Yvelines)",
    "mobilite": "Disponible partout en France",
    "permis": "Permis B",
    "disponibilite": "Ouvert à un CDI ou à un CDD aboutissant à un CDI",
    "photo": "img/photo.webp",
    "cv": ""
  },
  "liens": {
    "linkedin": "https://www.linkedin.com/in/fr%C3%A9deric-agbodjete",
    "github": "https://github.com/frederic-agbodjete",
    "email": "netogbe2@gmail.com",
    "telephone": "06 95 26 12 25"
  },
  "competences": [
    { "groupe": "Business Intelligence", "items": ["Power BI (Power Query, DAX, Service)", "Modélisation de données", "Excel avancé (VBA, TCD, Power Query)", "Data storytelling"] },
    { "groupe": "Données et cloud", "items": ["SQL", "Python (pandas, automatisation)", "Azure (SQL DB, Data Factory)", "Microsoft Fabric", "Databricks", "Dataiku"] },
    { "groupe": "Automatisation", "items": ["Power Automate", "Logic Apps", "n8n"] },
    { "groupe": "Gestion de projet", "items": ["AMO et recueil des besoins", "Définition de KPI", "Recette fonctionnelle", "Data management", "Formation des utilisateurs"] }
  ],
  "projets": [
    {
      "id": "novarh",
      "titre": "NovaRH — People Analytics",
      "resume": "Outil d'aide à la décision RH construit de A à Z : données simulées en Python, modèle en étoile, une soixantaine de mesures DAX et un rapport Power BI de 7 pages.",
      "categorie": "Power BI",
      "tags": ["Power BI", "DAX", "Power Query", "Python", "PBIP"],
      "date": "2026",
      "image": "projets/novarh/img/1_synthese.webp",
      "page": "projets/novarh/",
      "code": "https://github.com/frederic-agbodjete/novarh-people-analytics",
      "demo": "",
      "vedette": true,
      "chiffres": [
        { "v": "~60 000", "l": "lignes générées" },
        { "v": "~60", "l": "mesures DAX" },
        { "v": "139", "l": "visuels" }
      ],
      "description": "Une entreprise fictive de 1 690 salariés perd 218 personnes par an. Le rapport répond à trois questions : combien coûtent ces départs, qui risque de partir et pourquoi.",
      "points": [
        "Turnover passé de 22 % à 13,2 % depuis 2018",
        "Un salaire sous le marché multiplie par 1,8 la probabilité de départ",
        "Réduire le turnover de 20 % économiserait environ 952 K€ par an"
      ],
      "galerie": [
        "projets/novarh/img/2_attrition.webp",
        "projets/novarh/img/3_prediction.webp",
        "projets/novarh/img/4_talents.webp"
      ]
    },
    {
      "id": "energie-fabric",
      "titre": "Pilotage électrique régional — Microsoft Fabric",
      "resume": "Pipeline Fabric de bout en bout sur les données réelles RTE éCO2mix : Lakehouse médaillon en PySpark, contrôles qualité, modèle Direct Lake et rapport Power BI, rafraîchis chaque jour.",
      "categorie": "Cloud & ETL",
      "tags": ["Microsoft Fabric", "PySpark", "Delta Lake", "Direct Lake", "DAX", "Power BI", "API REST"],
      "date": "2026",
      "image": "projets/energie-fabric/img/1_synthese.webp", "page": "", "code": "https://github.com/frederic-agbodjete/energie-fabric", "demo": "", "vedette": false,
      "chiffres": [
        { "v": "2,9 M", "l": "lignes ingérées" },
        { "v": "12", "l": "régions depuis 2013" },
        { "v": "1×/jour", "l": "pipeline planifié" }
      ],
      "description": "Qui produit l'électricité qu'il consomme ? À partir de l'API publique de RTE, le pipeline ingère, nettoie et modélise 14 ans de données au pas de 30 minutes, puis les expose dans un rapport Power BI en Direct Lake.",
      "points": [
        "Architecture médaillon : bronze brut, silver avec MERGE Delta, gold en schéma en étoile",
        "Le Centre-Val de Loire produit 4 fois sa consommation, l'Île-de-France 5 % seulement",
        "Une page Qualité signale un trou de 2 mois dans les données publiées, au lieu de le masquer"
      ],
      "galerie": [
        "projets/energie-fabric/img/2_regions.webp",
        "projets/energie-fabric/img/3_mix.webp",
        "projets/energie-fabric/img/4_qualite.webp",
        "projets/energie-fabric/img/5_lakehouse.webp"
      ]
    },
    {
      "id": "supply-chain-geodis",
      "titre": "Dashboards Supply Chain Power BI",
      "resume": "Trois tableaux de bord en temps réel pour suivre les ventes, le transport et les KPI logistiques.",
      "categorie": "Power BI",
      "tags": ["Power BI", "Power Query", "DAX", "Power Automate", "SQL"],
      "date": "2025",
      "image": "", "page": "", "code": "", "demo": "", "vedette": false,
      "chiffres": [{ "v": "3", "l": "tableaux de bord temps réel" }],
      "description": "Réalisé chez GEODIS (Upply) : conception et industrialisation de tableaux de bord de suivi de la performance logistique.",
      "points": [], "galerie": []
    },
    {
      "id": "fabric-adf",
      "titre": "Exploration Microsoft Fabric & Azure Data Factory",
      "resume": "Ingestion, transformation et restitution de données avec Microsoft Fabric et Azure Data Factory.",
      "categorie": "Cloud & ETL",
      "tags": ["Microsoft Fabric", "Azure Data Factory", "Azure SQL DB"],
      "date": "",
      "image": "", "page": "", "code": "", "demo": "", "vedette": false,
      "chiffres": [], "description": "", "points": [], "galerie": []
    },
    {
      "id": "databricks-automatisation",
      "titre": "Databricks et automatisation",
      "resume": "Pratique de Databricks (notebooks, SQL warehouse) et automatisation avec Power Automate et Logic Apps.",
      "categorie": "Cloud & ETL",
      "tags": ["Databricks", "SQL", "Power Automate", "Logic Apps"],
      "date": "",
      "image": "", "page": "", "code": "", "demo": "", "vedette": false,
      "chiffres": [], "description": "", "points": [], "galerie": []
    },
    {
      "id": "etl-n8n-supabase",
      "titre": "Pipeline ETL n8n + Supabase",
      "resume": "Automatisation des flux financiers et du reporting multi-sources.",
      "categorie": "Automatisation",
      "tags": ["n8n", "Supabase", "ETL"],
      "date": "",
      "image": "", "page": "", "code": "", "demo": "", "vedette": false,
      "chiffres": [], "description": "", "points": [], "galerie": []
    },
    {
      "id": "analyse-fiscale",
      "titre": "Analyse fiscale BigQuery / Dataiku",
      "resume": "Fiabilisation de 5 000 flux fiscaux avec un taux de conformité de 99 %.",
      "categorie": "Analyse de données",
      "tags": ["BigQuery", "Dataiku", "SQL"],
      "date": "2023",
      "image": "", "page": "", "code": "", "demo": "", "vedette": false,
      "chiffres": [{ "v": "5 000", "l": "flux fiabilisés" }, { "v": "99 %", "l": "conformité" }],
      "description": "Projet réalisé pour le Trésor Public en 2023.",
      "points": [], "galerie": []
    }
  ],
  "experiences": [
    {
      "poste": "Data Analyst (CDD) – BI & Reporting",
      "structure": "Roquette Frères",
      "lieu": "France",
      "debut": "nov. 2025",
      "fin": "oct. 2026",
      "description": "Leader mondial des ingrédients d'origine végétale (agroalimentaire, nutrition et santé).",
      "points": [
        "Recueil des besoins des équipes production, supply chain et qualité (AMO) et définition de plus de 20 KPI alignés sur les objectifs industriels",
        "Extraction et préparation des données de production et de supply chain avec SQL, Dataiku et Power Query : -35 % de temps de préparation",
        "Modélisation et DAX sous Power BI : plus de 8 rapports déployés auprès de 4 équipes métiers",
        "Automatisation des reportings (-30 % de temps), recette fonctionnelle et accompagnement des utilisateurs"
      ]
    },
    {
      "poste": "Apprenti Business Analyst – Power BI & Reporting",
      "structure": "GEODIS (Upply)",
      "lieu": "Levallois-Perret",
      "debut": "sept. 2023",
      "fin": "sept. 2025",
      "description": "Leader européen de la logistique : projets de reporting décisionnel et de digitalisation.",
      "points": [
        "Cadrage et formalisation des besoins des équipes opérationnelles et du management pour le suivi de la performance",
        "Conception et industrialisation de dashboards Power BI (Power Query, DAX, Power Automate) : -40 % de temps de production des reportings",
        "Structuration des flux de données (SQL, Power Query) et règles de data management pour fiabiliser les analyses",
        "Formation des utilisateurs et recette fonctionnelle des livrables BI"
      ]
    },
    {
      "poste": "Assistant Data Analyst",
      "structure": "Coris Bank International",
      "lieu": "Secteur bancaire",
      "debut": "mars 2023",
      "fin": "août 2023",
      "description": "",
      "points": [
        "Consolidation de données financières multi-sources avec Excel et Power Query : -15 % d'écarts de contrôle",
        "Tableaux de bord de suivi d'activité sous Power BI : -30 % de temps de production des rapports",
        "Automatisation du traitement des données financières : -40 % de tâches manuelles"
      ]
    }
  ],
  "formations": [
    { "diplome": "Master en Infrastructures de Données", "ecole": "DECODE, Paris", "debut": "", "fin": "2026", "description": "" },
    { "diplome": "Master en Ingénierie de données et IA", "ecole": "Nexa Digital School, Paris", "debut": "2023", "fin": "2025", "description": "" },
    { "diplome": "Bachelor Réseau & Génie Logiciel", "ecole": "Pigier, Bénin", "debut": "2020", "fin": "2023", "description": "Mention Très Bien" }
  ],
  "certifications": [
    { "nom": "Microsoft Power BI", "organisme": "Microsoft", "date": "", "lien": "" },
    { "nom": "Dataiku Core Designer", "organisme": "Dataiku", "date": "", "lien": "" },
    { "nom": "Chef de Projet Data & IA", "organisme": "", "date": "", "lien": "" }
  ],
  "langues": [
    { "langue": "Français", "niveau": "natif" },
    { "langue": "Anglais", "niveau": "B2 professionnel" },
    { "langue": "Allemand", "niveau": "B1" }
  ]
};
