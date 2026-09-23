import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { WorkerComponent } from './worker/worker.component';
import { ContactComponent } from './contact/contact.component';

export const routes: Routes = [
    {   
        path: '', 
        component: HomeComponent,
        data: {
            title: 'Triss Clean - Accueil',
            description: 'Triss Clean est un réseau d’indépendants pour vos besoins de nettoyage, entretien et lavage de vitres en Rhône-Alpes',
            keywords: 'service de nettoyage, trissclean, nettoyage rhone-alpes, ménages, vitres',
            canonical: 'https://trissclean.com/',
        }
     },
    { 
        path: 'worker', 
        component:  WorkerComponent,
        data: {
            title: 'Triss Clean - Intervenants',
            description: 'Découvrez nos intervenants spécialisés dans le nettoyage, l’entretien et le lavage de vitres en Rhône-Alpes.',
            keywords: 'intervenants, nettoyage, entretien, lavage de vitres, rhone-alpes',
            canonical: 'https://trissclean.com/worker',
        }
    },
    { 
        path: 'contact', 
        component:  ContactComponent,
        data: {
            title: 'Triss Clean - Contact',
            description: 'Contactez-nous pour toute question concernant nos services de nettoyage en Rhône-Alpes.',
            keywords: 'contact, service de nettoyage, rhone-alpes',
            canonical: 'https://trissclean.com/contact',
        }
    },
];
