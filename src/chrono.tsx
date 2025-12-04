import { useEffect, useState } from "react";
// Importe les hooks React nécessaires pour la gestion de l'état (useState)
// et l'exécution d'effets secondaires (useEffect).
import './style.css' 
// Importe le fichier de style spécifique au composant (non montré ici).

export default function Chrono() {
    // Définit et exporte le composant fonctionnel Chrono.
    const [counter, setCounter] = useState(0);
    // Déclare une variable d'état 'counter' initialisée à 0.
    // 'counter' stockera le nombre de secondes écoulées.
    // 'setCounter' est la fonction utilisée pour mettre à jour cette variable.

    // setTimeout(() => {
    //     setCounter(counter + 1);
    // }, 1000);
    // Cette partie est commentée. Elle montre une tentative d'utiliser
    // setTimeout, qui ne fonctionnerait qu'une seule fois après le rendu
    // initial. Le code actif utilise setInterval dans useEffect pour une
    // exécution répétée.
    
    useEffect(() => {  
        // Le hook useEffect est utilisé pour gérer les effets secondaires,
        // ici, la configuration de l'intervalle de temps.
        // const intervalId =
        setInterval(() => {
        // Configure un intervalle qui exécute la fonction de rappel toutes les 1000 ms (1 seconde).
        setCounter((prevCount) => prevCount + 1);
        // Met à jour l'état 'counter'. L'utilisation de la fonction de mise à jour
        // avec la valeur précédente ('prevCount') garantit que l'on utilise
        // la valeur la plus récente de l'état, même si l'intervalle a été
        // créé une seule fois au montage du composant (closure).
    }, 1000)

    // return () => clearInterval(intervalId);
    // C'est la fonction de 'cleanup' (nettoyage) retournée par useEffect.
    // Elle est appelée lorsque le composant est démonté ou avant de réexécuter
    // l'effet. Elle est cruciale pour arrêter l'intervalle ('clearInterval')
    // afin d'éviter les fuites de mémoire et les mises à jour d'état sur
    // un composant qui n'est plus dans le DOM.

},[]); // Le tableau de dépendances vide `[]` indique que l'effet ne s'exécutera
    // qu'une seule fois, après le premier rendu (montage du composant).
    // C'est correct pour un intervalle qui doit démarrer une fois.


    return (
        <div className="section section-blue">
            <h2>Chrono</h2>
            <p>{counter} secondes</p>
        </div>
    )
}
