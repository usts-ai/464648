export interface CommandeData {
  id: string;
  client: string;
  date: string;
  montant: number;
  statut: 'Traité' | 'En attente' | 'Erreur' | 'Validé';
  nombreProduits: number;
}

export interface PerformanceData {
  name: string;
  automatique: number;
  manuel: number;
}

export const commandesRecentes: CommandeData[] = [
  {
    id: 'BC-2025-1458',
    client: 'MicroTech Solutions',
    date: '10/09/2025',
    montant: 4750.80,
    statut: 'Traité',
    nombreProduits: 12
  },
  {
    id: 'BC-2025-1457',
    client: 'InnovSys',
    date: '10/09/2025',
    montant: 2890.45,
    statut: 'Validé',
    nombreProduits: 8
  },
  {
    id: 'BC-2025-1456',
    client: 'TechnoPlus',
    date: '09/09/2025',
    montant: 1250.30,
    statut: 'En attente',
    nombreProduits: 5
  },
  {
    id: 'BC-2025-1455',
    client: 'Datavision',
    date: '09/09/2025',
    montant: 3600.00,
    statut: 'Erreur',
    nombreProduits: 10
  },
  {
    id: 'BC-2025-1454',
    client: 'SoftWare Labs',
    date: '08/09/2025',
    montant: 5200.75,
    statut: 'Traité',
    nombreProduits: 15
  }
];

export const performanceData: PerformanceData[] = [
  { name: 'Jan', automatique: 45, manuel: 32 },
  { name: 'Fév', automatique: 52, manuel: 30 },
  { name: 'Mar', automatique: 58, manuel: 26 },
  { name: 'Avr', automatique: 65, manuel: 25 },
  { name: 'Mai', automatique: 72, manuel: 20 },
  { name: 'Juin', automatique: 80, manuel: 18 },
  { name: 'Juil', automatique: 87, manuel: 15 },
  { name: 'Août', automatique: 90, manuel: 12 },
  { name: 'Sept', automatique: 93, manuel: 10 }
];

export const statistiquesGlobales = {
  commandesTraitees: 1458,
  tempsGagneMensuel: 240, // en heures
  tauxReussite: 93.5, // en pourcentage
  gainProductivite: 68 // en pourcentage
};

export const erreursCourantes = [
  { type: 'Format non reconnu', nombre: 15, pourcentage: 42 },
  { type: 'Référence produit manquante', nombre: 8, pourcentage: 23 },
  { type: 'Informations client incomplètes', nombre: 7, pourcentage: 20 },
  { type: 'Montant incohérent', nombre: 5, pourcentage: 15 }
];
