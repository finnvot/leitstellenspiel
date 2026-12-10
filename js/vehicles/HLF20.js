
"use strict";

export const HLF20 = {
    type: "HLF20",

    label: "HLF 20",
    iconClass: "hlf20",
    iconText: "HLF",
    cost: 5500,

    equipment: {

        bHoses: {
            capacity: 10,
            current: 10
        },

        waterTank: {
            capacity: 2000,
            current: 2000
        },

        foamTank: {
            capacity: 120,
            current: 120
        },

        measures: {

            // =========================================================
            // 1. BRANDBEKÄMPFUNG
            // =========================================================

            brandbekaempfung: {
                label: "Brandbekämpfung",

                measures: {

                    loeschangriff: {
                        label: "Löschangriff",

                        procedures: {

                            cHohlstrahlrohr: {
                                label: "C-Hohlstrahlrohr",
                                waterConsumptionPerMinute: 200,
                                suppressionPower: 10,
                                range: 20
                            },

                            bMehrzweckstrahlrohr: {
                                label: "B-Mehrzweckstrahlrohr",
                                waterConsumptionPerMinute: 400,
                                suppressionPower: 18,
                                range: 25
                            },

                            dMehrzweckstrahlrohr: {
                                label: "D-Mehrzweckstrahlrohr",
                                waterConsumptionPerMinute: 100,
                                suppressionPower: 6,
                                range: 20
                            },

                            schaumrohr: {
                                label: "Schaumrohr",
                                waterConsumptionPerMinute: 100,
                                foamPercentage: 1.5,
                                suppressionPower: 15,
                                range: 15
                            },

                            kuebelspritze: {
                                label: "Kübelspritze",
                                waterCapacity: 10,
                                waterConsumptionPerUse: 10,
                                suppressionPower: 2,
                                range: 8
                            }
                        }
                    },

                    innenangriff: {
                        label: "Innenangriff",

                        procedures: {

                            truppZurBrandbekaempfung: {
                                label: "Trupp zur Brandbekämpfung"
                            },

                            rauchschutzvorhangSetzen: {
                                label: "Rauchschutzvorhang setzen"
                            },

                            waermebildkameraEinsetzen: {
                                label: "Wärmebildkamera einsetzen"
                            },

                            brandraumKontrollieren: {
                                label: "Brandraum kontrollieren"
                            }
                        }
                    },

                    aussenangriff: {
                        label: "Außenangriff",

                        procedures: {

                            riegelstellungAufbauen: {
                                label: "Riegelstellung aufbauen"
                            },

                            nachbargebaeudeSchuetzen: {
                                label: "Nachbargebäude schützen"
                            },

                            brandbekaempfungVonAussen: {
                                label: "Brandbekämpfung von außen"
                            }
                        }
                    },

                    wasserversorgung: {
                        label: "Wasserversorgung",

                        procedures: {

                            schlauchleitungZuHydrant: {
                                label: "Hydrant anschließen"
                            },

                            saugschlaeucheEinsetzen: {
                                label: "Saugschläuche einsetzen"
                            },

                            schlauchleitungVerlegen: {
                                label: "Schlauchleitung verlegen"
                            },

                            wasserAnAnderesLF: {
                                label: "Wasser an anderes LF abgeben"
                            }
                        }
                    },

                    nachloescharbeiten: {
                        label: "Nachlöscharbeiten",

                        procedures: {

                            glutnaesterAbloeschen: {
                                label: "Glutnester ablöschen"
                            },

                            brandgutAuseinanderziehen: {
                                label: "Brandgut auseinanderziehen"
                            },

                            nachkontrolle: {
                                label: "Nachkontrolle"
                            }
                        }
                    }
                }
            },

            // =========================================================
            // 2. TECHNISCHE HILFELEISTUNG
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

                            hydraulischenSpreizerEinsetzen: {
                                label: "Hydraulischen Spreizer einsetzen"
                            },

                            objektKontrolliertAnheben: {
                                label: "Objekt kontrolliert anheben"
                            },

                            objektUnterbauen: {
                                label: "Objekt unterbauen"
                            },

                            objektGegenBewegungSichern: {
                                label: "Objekt gegen Bewegung sichern"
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
                            },

                            zugangSchaffen: {
                                label: "Zugang schaffen"
                            }
                        }
                    },

                    // =====================================================
                    // BELEUCHTUNG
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
            },

            // =========================================================
            // 3. ZUGANG UND RETTUNG
            // =========================================================

            zugangRettung: {
                label: "Zugang und Rettung",

                measures: {

                    tueroeffnung: {
                        label: "Türöffnung",

                        procedures: {

                            tuerMitSperrwerkzeugOeffnen: {
                                label: "Tür mit Sperrwerkzeug öffnen"
                            },

                            fensterOeffnen: {
                                label: "Fenster öffnen"
                            }
                        }
                    },

                    rettung: {
                        label: "Rettung",

                        procedures: {

                            personUeberSteckleiterRetten: {
                                label: "Person über Steckleiter retten"
                            },

                            kleintierRetten: {
                                label: "Kleintier retten"
                            }
                        }
                    }
                }
            },

            // =========================================================
            // 4. GEFAHRENABWEHR
            // =========================================================

            gefahrenabwehr: {
                label: "Gefahrenabwehr",

                measures: {

                    stoffaustritt: {
                        label: "Stoffaustritt",

                        procedures: {

                            bereichAbsperren: {
                                label: "Bereich absperren"
                            },

                            leckstelleErkunden: {
                                label: "Leckstelle erkunden"
                            }
                        }
                    },

                    austrittBegrenzen: {
                        label: "Austritt begrenzen",

                        procedures: {

                            bindemittelEinsetzen: {
                                label: "Bindemittel einsetzen"
                            },

                            kanalisationAbdichten: {
                                label: "Kanalisation abdichten"
                            }
                        }
                    }
                }
            }
        }
    }
};
