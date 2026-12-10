"use strict";

import {
    createObjective
} from "./incidentObjectives.js";


/* =========================================================
   MÜLLEIMERBRAND
========================================================= */

export const Muelleimerbrand = {

    id:
        "mueleimerbrand",

    label:
        "Mülleimerbrand",

    description:
        "Kleiner Brand eines Mülleimers.",

    weight:
        25,

    reward: 
        500,

    requiredVehicleTypes: [
        ["LF10", "LF20", "TLF4000", "LF86", "TSF"]
    ],


    createIncidentData() {

        return {

            brandStrength:
                10,

            objectives: [

                createObjective(
                    "brandLoeschen",
                    "Brand löschen"
                ),

                createObjective(
                    "einsatzstelleKontrollieren",
                    "Einsatzstelle kontrollieren"
                )

            ]

        };

    }

};


/* =========================================================
   HECKENBRAND
========================================================= */

export const Heckenbrand = {

    id:
        "heckenbrand",

    label:
        "Heckenbrand",

    description:
        "Brand einer Hecke.",

    weight:
        25,
    
    reward: 
        800,

    requiredVehicleTypes: [
        "LF10",
        "LF20",
        "TLF4000",
        "LF86",
        "TSF"
    ],


    createIncidentData() {

        return {

            brandStrength:
                30,

            objectives: [

                createObjective(
                    "brandLoeschen",
                    "Brand löschen"
                ),

                createObjective(
                    "einsatzstelleKontrollieren",
                    "Einsatzstelle kontrollieren"
                )

            ]

        };

    }

};

/* =========================================================
   PKW-BRAND
========================================================= */

export const PkwBrand = {

    id:
        "pkwbrand",

    label:
        "PKW-Brand",

    description:
        "Brand eines PKW.",

    weight:
        25,

    reward: 
        1500,

    requiredVehicleTypes: [
        "LF10",
        "LF20",
        "TLF4000",
        "LF86",
        "TSF"
    ],


    createIncidentData() {

        return {

            brandStrength:
                40,

            objectives: [

                createObjective(
                    "brandLoeschen",
                    "Brand löschen"
                ),

                createObjective(
                    "einsatzstelleKontrollieren",
                    "Einsatzstelle kontrollieren"
                )

            ]

        };

    }

};

/* =========================================================
   KATZE AUF BAUM
========================================================= */

export const KatzeAufBaum = {

    id:
        "katzeaufbaum",

    label:
        "Katze auf Baum",

    description:
        "Katze sitzt auf einem Baum und muss gerettet werden.",

    weight:
        25,

    reward: 
        400,

    requiredVehicleTypes: [
        "LF10",
        "LF20",
        "LF86",
        "TSF"
    ],


    createIncidentData() {

        return {

            objectives: [

                createObjective(
                    "kleintierRetten",
                    "Kleintier retten"
                )

            ]

        };

    }

};


/* =========================================================
   MEDIZINISCHER NOTFALL
========================================================= */

export const MedizinischerNotfall = {

    id: "medizinischernotfall",

    label: "Medizinischer Notfall",

    description: "Eine Person benötigt medizinische Versorgung.",

    weight: 25,

    reward: 
        700,

    requiredVehicleTypes: [
        "RTW"
    ],

    createIncidentData() {

        return {

            objectives: [

                createObjective(
                    "vitalparameterErheben",
                    "Vitalparameter erheben"
                ),

                createObjective(
                    "medizinischepatientenbetreuung",
                    "Medizinische Betreuung"
                )

            ]

        };

    }

};


/* =========================================================
   VU GEGEN AMPEL
========================================================= */

export const VuGegenAmpel = {

    id:
        "vugegenampel",

    label:
        "VU gegen Ampel",

    description:
        "Ein PKW ist gegen eine Ampel gefahren. Eine Person benötigt Betreuung.",

    weight:
        25,

    reward: 
        1200,

    requiredVehicleTypes: [
        "LF10",
        "LF20",
        "LF86",
        "TSF",
        "RTW"
    ],

    createIncidentData() {

        return {

            objectives: [

                createObjective(
                    "einsatzstelleAbsichern",
                    "Einsatzstelle absichern"
                ),

                createObjective(
                    "medizinischepatientenbetreuung",
                    "Medizinische Betreuung"
                )

            ]

        };

    }

};


/* =========================================================
   KREISLAUFBESCHWERDEN
========================================================= */

export const Kreislaufbeschwerden = {
    id: "kreislaufbeschwerden",
    label: "Kreislaufbeschwerden",
    description: "Eine Person leidet unter Schwindel und Kreislaufproblemen. Der Rettungsdienst muss den Patienten untersuchen und den Kreislauf stabilisieren.",
    weight: 20,
    reward: 600,

    requiredVehicleTypes: ["RTW"],

    createIncidentData() {
        return {
            objectives: [
                createObjective(
                    "vitalparameterErheben",
                    "Vitalparameter erheben"
                ),

                createObjective(
                    "patientenbeurteilung",
                    "Patientenbeurteilung und Anamnese"
                ),

                createObjective(
                    "monitoringAnlegen",
                    "Monitoring durchführen"
                ),

                createObjective(
                    "ekgUndKreislaufdiagnostik",
                    "EKG und Kreislaufdiagnostik"
                ),

                createObjective(
                    "kreislaufunterstuetzung",
                    "Kreislaufunterstützung"
                )
            ]
        };
    }
};


/* =========================================================
   STURZ MIT VERLETZUNGEN
========================================================= */

export const SturzMitVerletzung = {
    id: "sturzmitverletzung",
    label: "Sturz mit Verletzung",
    description: "Eine Person ist gestürzt und hat sich dabei verletzt. Der Rettungsdienst muss den Patienten untersuchen, die Verletzungen versorgen und ihn medizinisch stabilisieren.",
    weight: 20,
    reward: 750,

    requiredVehicleTypes: ["RTW"],

    createIncidentData() {
        return {
            objectives: [
                createObjective(
                    "wundUndBlutungsversorgung",
                    "Wund- und Blutungsversorgung"
                ),

                createObjective(
                    "vitalparameterErheben",
                    "Vitalparameter erheben"
                ),

                createObjective(
                    "patientenbeurteilung",
                    "Patientenbeurteilung und Anamnese"
                ),

                createObjective(
                    "medizinischepatientenbetreuung",
                    "Medizinische Betreuung"
                )
            ]
        };
    }
};


/* =========================================================
   PERSON UNTER SCHWERER LAST EINGEKLEMMT
========================================================= */

export const PersonUnterSchwererLast = {

    id:
        "personunterschwererlast",

    label:
        "Person unter schwerer Last eingeklemmt",

    description:
        "Eine Person ist unter einer schweren Last eingeklemmt. Die Last muss erkundet, gegen Bewegung gesichert und kontrolliert angehoben werden, damit die Person befreit werden kann.",

    weight:
        15,

    reward:
        2500,

    requiredVehicleGroups: [

        // Mindestens ein Löschfahrzeug
        ["LF10", "LF20", "LF86", "TSF", "TLF2000", "TLF3000", "TLF4000", "HLF10", "HLF20"],

        // Mindestens ein Fahrzeug für die technische Rettung
        ["RW", "HLF10", "HLF20"],

        // Rettungsdienst
        ["RTW"]

    ],

    createIncidentData() {

        return {

            objectives: [

                createObjective(
                    "einsatzstelleAbsichern",
                    "Einsatzstelle absichern"
                ),

                createObjective(
                    "objektGegenBewegungSichern",
                    "Objekt gegen Bewegung sichern"
                ),

                createObjective(
                    "objektKontrolliertAnheben",
                    "Objekt kontrolliert anheben"
                ),

                createObjective(
                    "objektUnterbauen",
                    "Objekt unterbauen"
                ),

                createObjective(
                    "eingeklemmtePersonBefreien",
                    "Eingeklemmte Person befreien"
                ),

                createObjective(
                    "basisversorgung",
                    "Medizinische Basisversorgung"
                )

            ]

        };

    }

};