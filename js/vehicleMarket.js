"use strict";

import {
    ECONOMY
} from "./economy.js";

import {
    buyVehicle,
    getVehicleInfo
} from "./vehicles.js";

import {
    isFireStation,
    getStationCapacity,
    getUsedStationSlots,
    getFreeStationSlots,
    getNextStationSlotCost,
    showBuildingInfo
} from "./buildings.js";

import {
    showConfirmation
} from "./confirmation.js";


/* =========================================================
   FAHRZEUGMARKT
========================================================= */

export function openVehicleMarket(building) {

    closeVehicleMarket();


    const overlay =
        document.createElement("div");

    overlay.id =
        "vehicleMarketOverlay";

    overlay.className =
        "overlay vehicle-market-overlay";


    const modal =
        document.createElement("div");

    modal.className =
        "modal vehicle-market-modal";

    modal.classList.add("vehicle-market-scroll-container");

    const closeButton =
        document.createElement("button");

    closeButton.type =
        "button";

    closeButton.className =
        "close-button";

    closeButton.textContent =
        "×";


    closeButton.addEventListener(
        "click",
        function () {

            closeVehicleMarket();

        }
    );


    modal.appendChild(
        closeButton
    );


    const kicker =
        document.createElement("span");

    kicker.className =
        "modal-kicker";

    kicker.textContent =
        "FAHRZEUGMARKT";


    const heading =
        document.createElement("h2");

    heading.className =
        "vehicle-market-fahrzeugmarkt";

    heading.textContent =
        "Fahrzeugmarkt";


    const description =
        document.createElement("p");

    description.className =
        "vehicle-market-p";

    description.textContent =
        "Wähle ein Fahrzeug für diese Wache aus.";


    modal.appendChild(
        kicker
    );

    modal.appendChild(
        heading
    );

    modal.appendChild(
        description
    );


    /* =====================================================
       STELLPLATZ-INFORMATION
    ===================================================== */

   const stationCapacity =
    getStationCapacity(
        building
    );

const usedStationSlots =
    getUsedStationSlots(
        building
    );

const freeStationSlots =
    getFreeStationSlots(
        building
    );

const nextSlotCost =
    getNextStationSlotCost(
        building
    );


const slotInfo =
    document.createElement(
        "div"
    );

slotInfo.className =
    "vehicle-market-slot-info";


/* =====================================================
   ÜBERSCHRIFT
===================================================== */

const slotHeader =
    document.createElement(
        "div"
    );

slotHeader.className =
    "vehicle-market-slot-header";


const slotTitle =
    document.createElement(
        "strong"
    );

slotTitle.className =
    "vehicle-market-slot-title";

slotTitle.textContent =
    "Stellplätze";


const slotCount =
    document.createElement(
        "span"
    );

slotCount.className =
    "vehicle-market-slot-count";

slotCount.textContent =
    usedStationSlots +
    " / " +
    stationCapacity;


const slotFree =
    document.createElement(
        "span"
    );

slotFree.className =
    "vehicle-market-slot-free";

slotFree.textContent =
    freeStationSlots +
    " frei";


slotHeader.appendChild(
    slotTitle
);

slotHeader.appendChild(
    slotCount
);

slotHeader.appendChild(
    slotFree
);


/* =====================================================
   BALKEN
===================================================== */

const slotBar =
    document.createElement(
        "div"
    );

slotBar.className =
    "vehicle-market-slot-bar";


const slotBarFill =
    document.createElement(
        "div"
    );

slotBarFill.className =
    "vehicle-market-slot-bar-fill";


slotBarFill.style.width =
    (
        stationCapacity > 0
            ? (
                usedStationSlots /
                stationCapacity *
                100
            )
            : 0
    ) +
    "%";


slotBar.appendChild(
    slotBarFill
);


/* =====================================================
   NÄCHSTER STELLPLATZ
===================================================== */

const slotUpgrade =
    document.createElement(
        "div"
    );

slotUpgrade.className =
    "vehicle-market-slot-upgrade";


if (
    nextSlotCost !== null
) {

    slotUpgrade.textContent =
        "Nächster Stellplatz: " +
        nextSlotCost.toLocaleString(
            "de-DE"
        ) +
        " €";

} else {

    slotUpgrade.textContent =
        "Maximale Kapazität erreicht";

}


/* =====================================================
   ZUSAMMENBAUEN
===================================================== */

slotInfo.appendChild(
    slotHeader
);

slotInfo.appendChild(
    slotBar
);

slotInfo.appendChild(
    slotUpgrade
);


modal.appendChild(
    slotInfo
);

    /* =====================================================
       FAHRZEUGKATEGORIEN
    ===================================================== */

    const categoryContainer =
        document.createElement("div");

    categoryContainer.className =
        "vehicle-market-categories";


    const categoryList = [

        {
            key: "loeschfahrzeuge",
            label: "Löschfahrzeuge"
        },

        {
            key: "tankloeschfahrzeuge",
            label: "Tanklöschfahrzeuge"
        },

        {
            key: "anderefahrzeuge",
            label: "Andere Fahrzeuge"
        },

        {
            key: "rettungsdienst",
            label: "Rettungsdienst"
        }

    ];


    let selectedCategory =
        isFireStation(building)
            ? "loeschfahrzeuge"
            : "rettungsdienst";


    categoryList.forEach(
        function (category) {

            const button =
                document.createElement("button");

            button.type =
                "button";

            button.className =
                "vehicle-market-category";


            if (
                category.key ===
                selectedCategory
            ) {

                button.classList.add(
                    "active"
                );

            }


            button.textContent =
                category.label;


            button.addEventListener(
                "click",
                function () {

                    selectedCategory =
                        category.key;


                    renderVehicleList();

                }
            );


            categoryContainer.appendChild(
                button
            );

        }
    );


    modal.appendChild(
        categoryContainer
    );


    /* =====================================================
       FAHRZEUGLISTE
    ===================================================== */

    const vehicleList =
        document.createElement("div");

    vehicleList.className =
        "vehicle-market-list";


    /* =====================================================
       FAHRZEUGKATEGORIE
    ===================================================== */

    function getVehicleCategory(
        type
    ) {

        if (
            type === "HLF10" ||
            type === "HLF20" ||
            type === "LF10" ||
            type === "LF20" ||
            type === "LF86" ||
            type === "TSF"
        ) {

            return "loeschfahrzeuge";

        }


        if (
            type === "TLF2000" ||
            type === "TLF3000" ||
            type === "TLF4000"
        ) {

            return "tankloeschfahrzeuge";

        }


        if (
            type === "ELW"
        ) {

            return "anderefahrzeuge";

        }


        if (
            type === "KTW" ||
            type === "NEF" ||
            type === "RTW"
        ) {

            return "rettungsdienst";

        }


        return null;

    }


    /* =====================================================
       VERFÜGBARE FAHRZEUGE
    ===================================================== */

    function getAvailableTypes() {

        if (
            isFireStation(building)
        ) {

            return [

                "ELW",

                "HLF10",
                "HLF20",

                "LF10",
                "LF20",
  
                "TLF2000",
                "TLF3000",
                "TLF4000",

                "LF86",
                "TSF"

            ];

        }


        return [
    
            "RTW",
            "KTW",
            "NEF"

        ];

    }


    /* =====================================================
       UNTERKATEGORIEN
    ===================================================== */

    function getVehicleSubcategory(
        type
    ) {

        if (
            type === "HLF10" ||
            type === "HLF20"
        ) {

            return "Hilfeleistungs-Löschfahrzeuge";

        }

        if (
            type === "LF10" ||
            type === "LF20"
        ) {

            return "Standard-Löschfahrzeuge";

        }


        if (
            type === "LF86" ||
            type === "TSF"
        ) {

            return "Kleine Löschfahrzeuge";

        }


        return null;

    }


    /* =====================================================
       FAHRZEUGLISTE RENDERN
    ===================================================== */

    function renderVehicleList() {

        vehicleList.innerHTML =
            "";


        const availableTypes =
            getAvailableTypes()
                .filter(
                    function (type) {

                        return (
                            getVehicleCategory(
                                type
                            ) ===
                            selectedCategory
                        );

                    }
                );


        availableTypes.forEach(
            function (type, index) {


                /* =========================================
                   UNTERKATEGORIE / TRENNLINIE
                ========================================= */

                const subcategory =
                    getVehicleSubcategory(
                        type
                    );


                const previousType =
                    index > 0
                        ? availableTypes[index - 1]
                        : null;


                const previousSubcategory =
                    previousType
                        ? getVehicleSubcategory(
                            previousType
                        )
                        : null;


                if (
                    subcategory &&
                    subcategory !==
                    previousSubcategory
                ) {

                    const separator =
                        document.createElement(
                            "div"
                        );


                    separator.className =
                        "vehicle-market-subcategory";


                    separator.textContent =
                        subcategory;


                    vehicleList.appendChild(
                        separator
                    );

                }


                /* =========================================
                   FAHRZEUGINFORMATIONEN
                ========================================= */

const vehicleInfo = getVehicleInfo(type);

if (!vehicleInfo) {
    console.error("Fahrzeugdaten fehlen:", type);
    return;
}

const vehicleCost = Number(
    vehicleInfo.cost ?? vehicleInfo.price
);


                /* =========================================
                   FAHRZEUG-KARTE
                ========================================= */

                const card =
                    document.createElement(
                        "div"
                    );


                card.className =
                    "vehicle-market-card";


                /* =========================================
                   ICON
                ========================================= */

                const icon =
                    document.createElement(
                        "div"
                    );


                icon.className =
                    "station-vehicle-icon " +
                    vehicleInfo.iconClass;


                icon.textContent =
                    vehicleInfo.iconText;


                /* =========================================
                   INHALT
                ========================================= */

                const content =
                    document.createElement(
                        "div"
                    );


                content.className =
                    "vehicle-market-card-main";


                /* =========================================
                   NAME
                ========================================= */

                const name =
                    document.createElement(
                        "strong"
                    );


                name.textContent =
                    vehicleInfo.label;


                /* =========================================
                   PREIS
                ========================================= */

                const price =
                    document.createElement(
                        "span"
                    );


                price.className =
                    "vehicle-market-price";


                price.textContent =
                    vehicleCost.toLocaleString(
                        "de-DE"
                    ) +
                    " €";


                content.appendChild(
                    name
                );


                content.appendChild(
                    price
                );


                /* =========================================
                   KAUF-BUTTON
                ========================================= */

                const buyButton =
                    document.createElement(
                        "button"
                    );


                buyButton.type =
                    "button";


                buyButton.className =
                    "primary-button";


                buyButton.textContent =
                    "Kaufen";


                /*
                   Wenn kein Stellplatz mehr frei ist,
                   wird der Button deaktiviert.
                */

                if (
                    freeStationSlots <= 0
                ) {

                    buyButton.disabled =
                        true;

                    buyButton.textContent =
                        "Kein Stellplatz";


                    buyButton.title =
                        "Kaufe zuerst einen weiteren Stellplatz für diese Wache.";

                }


buyButton.addEventListener(
    "click",
    function () {

        /*
           Sicherheitshalber direkt vor
           dem Kauf erneut prüfen.
        */

        const currentFreeSlots =
            getFreeStationSlots(
                building
            );


        if (
            currentFreeSlots <= 0
        ) {

            alert(
                "Kein freier Stellplatz vorhanden.\n\n" +
                "Kaufe zuerst einen weiteren Stellplatz für diese Wache."
            );

            return;

        }


        const vehicleName =
            vehicleInfo.label;

        const vehiclePurchaseCost = vehicleCost;


        showConfirmation(
            "Fahrzeug kaufen?",
            "Möchtest du das Fahrzeug \"" +
            vehicleName +
            "\" für " +
            vehicleCost.toLocaleString("de-DE") +
            " € wirklich kaufen?",
            function () {

                /*
                   Erst nach der Bestätigung
                   wird der eigentliche Kauf ausgeführt.
                */

                closeVehicleMarket();


                buyVehicle(
                    building,
                    type
                );


                showBuildingInfo(
                    building
                );

            },
            "buy"
        );

    }
);



                /* =========================================
                   KARTE ZUSAMMENBAUEN
                ========================================= */

                card.appendChild(
                    icon
                );


                card.appendChild(
                    content
                );


                card.appendChild(
                    buyButton
                );


                vehicleList.appendChild(
                    card
                );

            }
        );


        /* =================================================
           AKTIVE KATEGORIE AKTUALISIEREN
        ================================================= */

        categoryContainer
            .querySelectorAll(
                ".vehicle-market-category"
            )
            .forEach(
                function (button, index) {

                    button.classList.toggle(
                        "active",
                        categoryList[index].key ===
                        selectedCategory
                    );

                }
            );

    }


    /* =====================================================
       FAHRZEUGLISTE IN MODAL
    ===================================================== */

    modal.appendChild(
        vehicleList
    );


    renderVehicleList();


    /* =====================================================
       OVERLAY
    ===================================================== */

    overlay.appendChild(
        modal
    );


    overlay.addEventListener(
        "click",
        function (event) {

            if (
                event.target ===
                overlay
            ) {

                closeVehicleMarket();

            }

        }
    );


    document.body.appendChild(
        overlay
    );

}


/* =========================================================
   FAHRZEUGMARKT SCHLIESSEN
========================================================= */

function closeVehicleMarket() {

    const overlay =
        document.getElementById(
            "vehicleMarketOverlay"
        );


    if (!overlay) {

        return;

    }


    overlay.remove();

}