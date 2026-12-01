import { createContext, useContext } from "react";
import type { StageState } from "../../backstage/protocol";

// État en direct (connectés, vote) et étape du clic, lisibles par les diapos d'une présentation.
// Hors du deck (aperçu de la télécommande, PDF), l'état vaut null et l'étape montre tout.
export const LiveContext = createContext<StageState | null>(null);
export const StepContext = createContext<{ step: number; steps: number }>({ step: Infinity, steps: 0 });

export const useLive = () => useContext(LiveContext);
export const useStep = () => useContext(StepContext);
