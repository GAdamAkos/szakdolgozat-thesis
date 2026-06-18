const questionnaires = {
  kiszallitas: {
    q0: {
      text: "Sikerült a kiszállítás?",
      next: {
        Igen: "q1",
        Nem: "q2"
      }
    },
    q1: {
      text: "Minden rendben volt?",
      next: {
        Igen: "q11",
        Nem: "q12"
      }
    },
    q2: {
      text: "Mi miatt nem sikerült a kiszállítás?",
      next: {
        "Hibás cím": "q21",
        "Nem vette át": "q22",
        "Sérült csomag": "q23"
      }
    },
    q11: {
      text: "Akkor sikeresen lezártuk a rendelést!",
      next: {

      }
    },
    q12: {
      text: "Mi volt a gond?",
      next: {
        "Késés": "q121",
        "Elégedetlen ügyfél": "q122"
      }
    },
    q121: {
      text: "Késéssel, de ki lett szállítva",
      next: {

      }
    },
    q122: {
      text: "Megtartotta a csomagot?",
      next: {
        Nem: "q1222"
      }
    },
    q1222: {
      text: "Mikor fogja visszaküldeni?",
      next: {

      }
    },
    q21: {
      text: "Adjon meg az ügyfél egy új címet!",
      next: {

      }
    },
    q22: {
      text: "Mikor tudná átvenni?",
      next: {
        Ma: "q221",
        Holnap: "q222",
        "Máskor": "q223"
      }
    },
    q23: {
      text: "Visszaküldi vagy megtartja?",
      next: {
        "Visszaküldi": "q1222"
      }
    },
    q221: {
      text: "Küldje vissza akkor ma!",
      next: {

      }
    },
    q222: {
      text: "Küldje vissza akkor holnap!",
      next: {

      }
    },
    q223: {
      text: "Vedd fel, hogy mikor tudná visszaküldeni!",
      next: {

      }
    }
  },
};

module.exports = questionnaires;
