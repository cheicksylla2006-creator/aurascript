export const translations = {
  fr: {
    home: '/', docs: '/documentation', label: 'Documentation', intro: 'Prendre en main Aura Script',
    summary: 'Créez votre premier document, choisissez le bon format et configurez Aurora à votre rythme.',
    browse: 'Tous les guides', topics: 'Guides Aura Script', onPage: 'Dans ce guide',
    previous: 'Guide précédent', next: 'Guide suivant', example: 'Ventes Web · exemple',
    months: ['Jan.', 'Fév.', 'Mars'], open: 'Lire la démo', pause: 'Mettre la démo en pause', replay: 'Revoir la démo',
    pricing: ['Gratuit pour commencer. Pro à 4 USD par mois.', 'L’édition Web de base est gratuite sans limite de durée. Importez vos fichiers compatibles sans quota lié à l’abonnement.', 'Voir les tarifs', '/tarifs'],
    articles: [
      {
        slug: 'demarrer', title: 'Premiers pas', description: 'Créez un document et gardez-en une copie.',
        sections: [
          ['Ouvrir Aura Script', 'Ouvrez l’éditeur Web dans un navigateur récent. Le mode invité suffit pour commencer à écrire. Pour travailler dans l’application de bureau, utilisez la page Téléchargements et vérifiez la compatibilité de votre système.', [['Ouvrir l’éditeur Web','https://app.aura-script.com/'],['Téléchargements','/telechargements']]],
          ['Créer votre premier document', 'Choisissez Nouveau document, donnez un titre à votre fichier, puis écrivez votre premier paragraphe. Ajoutez un titre de section et une liste pour structurer le contenu. Relisez la mise en page avant de partager.'],
          ['Exporter une copie', 'Utilisez le menu Exporter et sélectionnez un format proposé par votre version. Sur le Web, le stockage du navigateur est propre à votre navigateur et à votre profil. Gardez une copie exportée avant de changer d’appareil ou d’effacer les données du site.', [['Choisir un format','/documentation/fichiers']]]
        ]
      },
      {
        slug: 'fichiers', title: 'Importer et exporter', description: 'Choisissez le bon format et explorez les fichiers d’exemple.',
        sections: [
          ['Reprendre un fichier existant', 'Utilisez l’action d’import du format de document approprié. Vérifiez les polices, tableaux et images après ouverture. Les fonctions disponibles varient selon la plateforme et la version. L’import de fichiers compatibles est accessible dans l’édition gratuite sans quota lié à l’abonnement.'],
          ['Choisir le format de remise', 'Choisissez PDF pour une mise en page figée ou Word pour poursuivre la rédaction. Pour transmettre des calculs, choisissez XLSX lorsque l’export est proposé. Pour une présentation à modifier, choisissez PPTX. Ouvrez une fois le fichier exporté dans l’application du destinataire pour vérifier le rendu.'],
          ['Ouvrir les exemples', 'Le classeur de démonstration compare deux canaux de vente. La présentation montre le planning de lancement associé. Ces fichiers sont des exemples de la V4 en test.', [['Classeur de suivi commercial','/media/demo-projects/Suivi-commercial.xlsx'],['Présentation du lancement','/media/demo-projects/Plan-de-lancement.pptx'],['Voir les démonstrations','/#demonstrations']]]
        ]
      },
      {
        slug: 'aurora', title: 'Utiliser Aurora', description: 'Comprenez les modèles locaux, les services en ligne et le connecteur MCP.',
        sections: [
          ['Essayer Aurora sur un passage', 'Ouvrez le panneau Aurora sur une version compatible. Sélectionnez un court passage, demandez une reformulation, puis relisez la proposition avant de modifier votre document.', [['Découvrir Aurora','/aurora']]],
          ['Choisir un modèle', 'Un modèle local compatible s’exécute sur votre ordinateur. Si votre version et votre offre permettent d’utiliser une clé API personnelle, renseignez-la dans les paramètres prévus à cet effet. Les coûts du fournisseur sont distincts de l’abonnement Aura Script. Vérifiez le contenu transmis avant d’envoyer une requête à un service en ligne.', [['Traitement de vos données','/confidentialite']]],
          ['Connecter un assistant avec MCP', 'Dans une édition de bureau compatible, activez le connecteur local et choisissez les documents et actions autorisés. Suivez le guide d’installation pour l’environnement Claude compatible. Un assistant hébergé peut traiter les données auxquelles vous lui donnez accès.', [['Guide du connecteur MCP','/claude/']]]
        ]
      },
      {
        slug: 'compte-et-stockage', title: 'Compte et stockage', description: 'Retrouvez vos droits Pro et sachez où vos documents sont stockés.',
        sections: [
          ['Utiliser votre compte', 'Vous pouvez écrire en invité dans l’éditeur Web de base. Connectez-vous au compte auquel votre abonnement est associé pour retrouver vos droits Pro. La limite de quatre installations natives Pro ne s’applique pas à l’utilisation dans le navigateur.', [['Gérer vos droits Pro','/tarifs#licence']]],
          ['Retrouver vos documents', 'Sur ordinateur, vérifiez le dossier de stockage sélectionné. Sur le Web, les documents sont conservés dans le profil de navigateur utilisé pour les créer. Exportez vos fichiers avant de changer de navigateur, d’appareil ou de profil.', [['Politique de confidentialité','/confidentialite']]],
          ['Vérifier la synchronisation', 'Sur les versions compatibles, Google Drive ou OneDrive requiert une autorisation de stockage distincte de la connexion au compte. Si l’option est disponible, vérifiez la synchronisation avec un fichier d’essai et conservez une copie exportée. La validation de bout en bout est en cours.', [['Contacter l’assistance','/contact']]]
        ]
      }
    ]
  },
  en: {
    home: '/en/', docs: '/en/docs', label: 'Documentation', intro: 'Get started with Aura Script',
    summary: 'Create your first document, choose the right file format and set up Aurora at your own pace.',
    browse: 'All guides', topics: 'Aura Script guides', onPage: 'On this page',
    previous: 'Previous guide', next: 'Next guide', example: 'Web sales · sample data',
    months: ['Jan', 'Feb', 'Mar'], open: 'Play demo', pause: 'Pause demo', replay: 'Replay demo',
    pricing: ['Start free. Pro is US$4 a month.', 'Basic web editing is free with no time limit. Import supported files without a subscription quota.', 'See pricing', '/en/pricing'],
    articles: [
      {
        slug: 'getting-started', title: 'Getting started', description: 'Create your first document and keep a copy.',
        sections: [
          ['Open Aura Script', 'Open the web editor in a recent browser. Guest mode is enough to start writing. To use the desktop app, visit Downloads and check your system’s compatibility.', [['Open the web editor','https://app.aura-script.com/'],['Downloads','/en/downloads']]],
          ['Create your first document', 'Choose New Document, name your file and write your first paragraph. Add a heading and a list to structure the content. Review the layout before sharing.'],
          ['Export a copy', 'Open the Export menu and choose a format supported by your version. Your web workspace uses storage in the current browser profile. Keep an exported copy before changing devices or clearing site data.', [['Choose a file format','/en/docs/files']]]
        ]
      },
      {
        slug: 'files', title: 'Import and export', description: 'Choose the right format and open the sample files.',
        sections: [
          ['Open an existing file', 'Use the import action for that document type. Check fonts, tables and images after opening. Available features vary by version and platform. The free edition lets you import supported files without a subscription quota.'],
          ['Choose a delivery format', 'Use PDF to preserve layout or Word to keep editing a draft. Choose XLSX to share calculations and PPTX for an editable presentation when these formats are available. Open the exported file in the recipient’s application to check the result.'],
          ['Open the sample files', 'The sample workbook compares two sales channels. The slide deck shows the related launch timeline. These files illustrate features in the V4 preview.', [['Sales workbook','/media/demo-projects/Suivi-commercial.xlsx'],['Launch presentation','/media/demo-projects/Plan-de-lancement.pptx'],['Watch the demos','/en/#demonstrations']]]
        ]
      },
      {
        slug: 'aurora', title: 'Use Aurora', description: 'Learn about local models, online providers and the MCP connector.',
        sections: [
          ['Try Aurora on a passage', 'Open the Aurora panel on a compatible version. Select a short passage, ask for a rewrite, and review the suggestion before editing your document.', [['Explore Aurora','/en/aurora']]],
          ['Choose a model', 'A compatible local model runs on your computer. If personal API keys are available on your version and plan, add the key in the relevant settings. Provider charges are separate from the Aura Script subscription. Check which content will be sent before submitting an online request.', [['Privacy policy (French)','/confidentialite']]],
          ['Connect an assistant with MCP', 'On a compatible desktop edition, enable the local connector and choose the permitted documents and actions. Follow the setup instructions for your Claude environment. A hosted assistant may process the content you give it access to.', [['MCP connector guide (French)','/claude/']]]
        ]
      },
      {
        slug: 'account-and-storage', title: 'Account and storage', description: 'Find your Pro access and understand where your documents are stored.',
        sections: [
          ['Use your account', 'Guest mode is available for basic web editing. Sign in with the account linked to your subscription to use Pro features. Browser use does not count toward the four native Pro installations.', [['Manage Pro access','/en/pricing#licence']]],
          ['Find your documents', 'On desktop, check the selected storage folder. On the web, documents stay in the browser profile you used to create them. Export your files before changing browsers, profiles or devices.', [['Privacy policy (French)','/confidentialite']]],
          ['Check cloud sync', 'On compatible versions, Google Drive or OneDrive requires separate storage permission. If the option is available, check it with a sample file and keep an exported copy. End-to-end validation is ongoing.', [['Contact support','/en/contact']]]
        ]
      }
    ]
  }
};
