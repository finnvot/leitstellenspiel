
"use strict";

export const RW = {
    type: "RW",

    label: "RW",
    iconClass: "rw",
    iconText: "RW",
    cost: 12000,

    equipment: {

        measures: {

            // =========================================================
            // TECHNISCHE HILFELEISTUNG
            // =========================================================

            technischeHilfeleistung: {
                label: "Technische Hilfeleistung",

                measures: {

                    // =====================================================
                    // ABSICHERN
                    // =====================================================

                    absichern: {
                        label: "Absichern",

                        procedures: {

                            einsatzstelleAbsichern: {
                                label: "Einsatzstelle absichern"
                            },

                            verkehrsbereichAbsichern: {
                                label: "Verkehrsbereich absichern"
                            },

                            gefahrenbereichAbsperren: {
                                label: "Gefahrenbereich absperren"
                            }
                        }
                    },

                    // =====================================================
                    // KLEINE TECHNISCHE HILFE
                    // =====================================================

                    kleineTechnischeHilfe: {
                        label: "Kleine technische Hilfe",

                        procedures: {

                            trennschleiferEinsetzen: {
                                label: "Trennschleifer einsetzen"
                            },

                            saebelsaegeEinsetzen: {
                                label: "Säbelsäge einsetzen"
                            },

                            motorkettensaegeEinsetzen: {
                                label: "Motorkettensäge einsetzen"
                            },

                            brechwerkzeugEinsetzen: {
                                label: "Brechwerkzeug einsetzen"
                            },

                            winkelschleiferEinsetzen: {
                                label: "Winkelschleifer einsetzen"
                            },

                            brennschneidgeraetEinsetzen: {
                                label: "Brennschneidgerät einsetzen"
                            }
                        }
                    },

                    // =====================================================
                    // OBJEKTSTABILISIERUNG
                    // =====================================================

                    objektstabilisierung: {
                        label: "Objektstabilisierung",

                        procedures: {

                            objektUnterbauen: {
                                label: "Objekt unterbauen"
                            },

                            objektAbstuetzen: {
                                label: "Objekt abstützen"
                            },

                            objektGegenBewegungSichern: {
                                label: "Objekt gegen Bewegung sichern"
                            },

                            objektGegenWegrollenSichern: {
                                label: "Objekt gegen Wegrollen sichern"
                            },

                            objektGegenKippenSichern: {
                                label: "Objekt gegen Umkippen sichern"
                            },

                            absturzgefaehrdeteTeileSichern: {
                                label: "Absturzgefährdete Teile sichern"
                            },

                            ruestholzEinsetzen: {
                                label: "Rüstholz einsetzen"
                            },

                            stuetzenAufbauen: {
                                label: "Abstützungen aufbauen"
                            },

                            schwereLastAbstuetzen: {
                                label: "Schwere Last abstützen"
                            },

                            bauteileAbstuetzen: {
                                label: "Bauteile abstützen"
                            }
                        }
                    },

                    // =====================================================
                    // HEBEN UND BEWEGEN
                    // =====================================================

                    hebenUndBewegen: {
                        label: "Heben und Bewegen",

                        procedures: {

                            hebekissenEinsetzen: {
                                label: "Hebekissen einsetzen"
                            },

                            hydraulikzylinderEinsetzen: {
                                label: "Hydraulikzylinder einsetzen"
                            },

                            hydraulischesHebesystemEinsetzen: {
                                label: "Hydraulisches Hebesystem einsetzen"
                            },

                            objektKontrolliertAnheben: {
                                label: "Objekt kontrolliert anheben"
                            },

                            objektKontrolliertBewegen: {
                                label: "Objekt kontrolliert bewegen"
                            }
                        }
                    },

                    // =====================================================
                    // TRENNEN UND ÖFFNEN
                    // =====================================================

                    trennenUndOeffnen: {
                        label: "Trennen und Öffnen",

                        procedures: {

                            hydraulischenSpreizerEinsetzen: {
                                label: "Hydraulischen Spreizer einsetzen"
                            },

                            hydraulischeSchereEinsetzen: {
                                label: "Hydraulische Schere einsetzen"
                            },

                            saegeEinsetzen: {
                                label: "Säge einsetzen"
                            },

                            bauteilDurchtrennen: {
                                label: "Bauteil durchtrennen"
                            },

                            bauteilEntfernen: {
                                label: "Bauteil entfernen"
                            }
                        }
                    },

                    // =====================================================
                    // ZIEHEN UND BERGEN
                    // =====================================================

                    ziehenUndBergen: {
                        label: "Ziehen und Bergen",

                        procedures: {

                            seilwindeInBetriebNehmen: {
                                label: "Seilwinde in Betrieb nehmen"
                            },

                            lastMitSeilwindeBewegen: {
                                label: "Last mit Seilwinde bewegen"
                            },

                            mehrzweckzugEinsetzen: {
                                label: "Mehrzweckzug einsetzen"
                            },

                            anschlagmittelEinsetzen: {
                                label: "Anschlagmittel einsetzen"
                            },

                            zugvorrichtungEinrichten: {
                                label: "Zugvorrichtung einrichten"
                            }
                        }
                    },

                    // =====================================================
                    // STROM UND BELEUCHTUNG
                    // =====================================================

                    stromUndBeleuchtung: {
                        label: "Strom und Beleuchtung",

                        procedures: {

                            stromerzeugerEinsetzen: {
                                label: "Stromerzeuger einsetzen"
                            },

                            lichtmastEinsetzen: {
                                label: "Lichtmast einsetzen"
                            },

                            flutlichtstrahlerAufbauen: {
                                label: "Flutlichtstrahler aufbauen"
                            },

                            einsatzstelleAusleuchten: {
                                label: "Einsatzstelle ausleuchten"
                            },

                            externeStromversorgungAufbauen: {
                                label: "Externe Stromversorgung aufbauen"
                            }
                        }
                    },

                    // =====================================================
                    // WASSER UND PUMPEN
                    // =====================================================

                    wasserUndPumpen: {
                        label: "Wasser und Pumpen",

                        procedures: {

                            wasserAbpumpen: {
                                label: "Wasser abpumpen"
                            },

                            pumpeEinsetzen: {
                                label: "Pumpe einsetzen"
                            },

                            tauchpumpeEinsetzen: {
                                label: "Tauchpumpe einsetzen"
                            },

                            schmutzwasserAbpumpen: {
                                label: "Schmutzwasser abpumpen"
                            },

                            wasserFoerdern: {
                                label: "Wasser fördern"
                            }
                        }
                    },

                    // =====================================================
                    // ÖL- UND STOFFAUSTritt
                    // =====================================================

                    oelUndStoffaustritt: {
                        label: "Öl- und Stoffaustritt",

                        procedures: {

                            auffangwanneBereitstellen: {
                                label: "Auffangwanne bereitstellen"
                            },

                            bindemittelEinsetzen: {
                                label: "Bindemittel einsetzen"
                            },

                            leckstelleAbdichten: {
                                label: "Leckstelle abdichten"
                            },

                            kanalisationAbdichten: {
                                label: "Kanalisation abdichten"
                            },

                            betriebsstoffeAuffangen: {
                                label: "Betriebsstoffe auffangen"
                            }
                        }
                    },

                    // =====================================================
                    // RETTUNG UND ZUGANG
                    // =====================================================

                    rettungUndZugang: {
                        label: "Rettung und Zugang",

                        procedures: {

                            zugangSchaffen: {
                                label: "Zugang schaffen"
                            },

                            personRetten: {
                                label: "Person retten"
                            },

                            eingeklemmtePersonBefreien: {
                                label: "Eingeklemmte Person befreien"
                            },

                            rettungswegFreimachen: {
                                label: "Rettungsweg freimachen"
                            },

                            schleifkorbtrageEinsetzen: {
                                label: "Schleifkorbtrage einsetzen"
                            },

                            rettungsplattformEinsetzen: {
                                label: "Rettungsplattform einsetzen"
                            },

                            absturzsicherungAufbauen: {
                                label: "Absturzsicherung aufbauen"
                            },

                            personAusSchwierigerLageRetten: {
                                label: "Person aus schwieriger Lage retten"
                            }
                        }
                    },

                    // =====================================================
                    // UNWETTER
                    // =====================================================

                    unwetter: {
                        label: "Unwetter",

                        procedures: {

                            baumZerkleinern: {
                                label: "Baum zerkleinern"
                            },

                            hindernisBeseitigen: {
                                label: "Hindernis beseitigen"
                            },

                            sandsaeckeAuslegen: {
                                label: "Sandsäcke auslegen"
                            }
                        }
                    }
                }
            }
        }
    }
};
