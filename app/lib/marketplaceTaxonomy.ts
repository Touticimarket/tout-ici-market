export type Taxon = {name:string;children?:Taxon[];href?:string;depotCategory?:string;autoTypes?:string[]};
export type Taxonomy = {id:string;title:string;description:string;banner:string;category:string;groups:Taxon[];vacationFilters?:boolean;notice?:string};
export const taxonomies:Taxonomy[]=[
  {
    "id": "mode-famille",
    "title": "Mode et Famille",
    "description": "Deux univers complémentaires : mode, accessoires, vêtements, puériculture, jouets et vie de famille.",
    "banner": "/mode-famille/bandeau.svg",
    "category": "mode-famille",
    "groups": [
      {
        "name": "Mode",
        "children": [],
        "href": "/mode",
        "depotCategory": "mode-accessoires"
      },
      {
        "name": "Famille",
        "children": [],
        "href": "/famille",
        "depotCategory": "famille"
      }
    ]
  },
  {
    "id": "mode",
    "title": "Mode",
    "description": "Vêtements, chaussures, montres, bijoux et bagagerie pour femme, homme et enfant.",
    "banner": "/depot/photos-valides/mode-accessoires.jpg",
    "category": "mode-accessoires",
    "groups": [
      {
        "name": "Vêtements",
        "children": [
          {
            "name": "Femme",
            "children": [
              {
                "name": "Robes",
                "children": []
              },
              {
                "name": "Tops et chemisiers",
                "children": []
              },
              {
                "name": "Pantalons et jeans",
                "children": []
              },
              {
                "name": "Jupes",
                "children": []
              },
              {
                "name": "Vestes et manteaux",
                "children": []
              },
              {
                "name": "Pulls et gilets",
                "children": []
              },
              {
                "name": "Lingerie",
                "children": []
              },
              {
                "name": "Sport",
                "children": []
              }
            ]
          },
          {
            "name": "Maternité",
            "children": [
              {
                "name": "Robes de grossesse",
                "children": []
              },
              {
                "name": "Pantalons de grossesse",
                "children": []
              },
              {
                "name": "Hauts maternité",
                "children": []
              },
              {
                "name": "Allaitement",
                "children": []
              }
            ]
          },
          {
            "name": "Homme",
            "children": [
              {
                "name": "T-shirts",
                "children": []
              },
              {
                "name": "Chemises",
                "children": []
              },
              {
                "name": "Pantalons et jeans",
                "children": []
              },
              {
                "name": "Costumes",
                "children": []
              },
              {
                "name": "Vestes et manteaux",
                "children": []
              },
              {
                "name": "Pulls",
                "children": []
              },
              {
                "name": "Sport",
                "children": []
              }
            ]
          },
          {
            "name": "Enfant",
            "children": [
              {
                "name": "Fille",
                "children": []
              },
              {
                "name": "Garçon",
                "children": []
              },
              {
                "name": "Bébé",
                "children": []
              },
              {
                "name": "Mixte",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "name": "Chaussures",
        "children": [
          {
            "name": "Femme",
            "children": [
              {
                "name": "Baskets",
                "children": []
              },
              {
                "name": "Bottes et bottines",
                "children": []
              },
              {
                "name": "Escarpins",
                "children": []
              },
              {
                "name": "Sandales",
                "children": []
              },
              {
                "name": "Chaussures de sport",
                "children": []
              }
            ]
          },
          {
            "name": "Homme",
            "children": [
              {
                "name": "Baskets",
                "children": []
              },
              {
                "name": "Chaussures de ville",
                "children": []
              },
              {
                "name": "Bottes",
                "children": []
              },
              {
                "name": "Sandales",
                "children": []
              },
              {
                "name": "Chaussures de sport",
                "children": []
              }
            ]
          },
          {
            "name": "Enfant",
            "children": [
              {
                "name": "Baskets",
                "children": []
              },
              {
                "name": "Bottes",
                "children": []
              },
              {
                "name": "Sandales",
                "children": []
              },
              {
                "name": "Chaussures de cérémonie",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "name": "Montres & Bijoux",
        "children": [
          {
            "name": "Femme",
            "children": [
              {
                "name": "Montres",
                "children": []
              },
              {
                "name": "Bagues",
                "children": []
              },
              {
                "name": "Colliers",
                "children": []
              },
              {
                "name": "Bracelets",
                "children": []
              },
              {
                "name": "Boucles d'oreilles",
                "children": []
              }
            ]
          },
          {
            "name": "Homme",
            "children": [
              {
                "name": "Montres",
                "children": []
              },
              {
                "name": "Bracelets",
                "children": []
              },
              {
                "name": "Bagues",
                "children": []
              },
              {
                "name": "Chaînes",
                "children": []
              }
            ]
          },
          {
            "name": "Enfant",
            "children": [
              {
                "name": "Montres",
                "children": []
              },
              {
                "name": "Bracelets",
                "children": []
              },
              {
                "name": "Bijoux",
                "children": []
              }
            ]
          },
          {
            "name": "Mixte",
            "children": [
              {
                "name": "Montres",
                "children": []
              },
              {
                "name": "Bijoux",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "name": "Accessoires & Bagagerie",
        "children": [
          {
            "name": "Femme",
            "children": [
              {
                "name": "Sacs à main",
                "children": []
              },
              {
                "name": "Sacs de voyage",
                "children": []
              },
              {
                "name": "Portefeuilles",
                "children": []
              },
              {
                "name": "Ceintures",
                "children": []
              },
              {
                "name": "Lunettes",
                "children": []
              }
            ]
          },
          {
            "name": "Homme",
            "children": [
              {
                "name": "Sacs",
                "children": []
              },
              {
                "name": "Sacoches",
                "children": []
              },
              {
                "name": "Portefeuilles",
                "children": []
              },
              {
                "name": "Ceintures",
                "children": []
              }
            ]
          },
          {
            "name": "Enfant",
            "children": [
              {
                "name": "Sacs à dos",
                "children": []
              },
              {
                "name": "Cartables",
                "children": []
              },
              {
                "name": "Trousses",
                "children": []
              }
            ]
          },
          {
            "name": "Mixte",
            "children": [
              {
                "name": "Bagages",
                "children": []
              },
              {
                "name": "Valises",
                "children": []
              },
              {
                "name": "Sacs de sport",
                "children": []
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "famille",
    "title": "Famille",
    "description": "Équipements bébé, mobilier enfant, vêtements, jeux et services pour la famille.",
    "banner": "/depot/photos-valides/famille.jpg",
    "category": "famille",
    "groups": [
      {
        "name": "Équipement bébé",
        "children": [
          {
            "name": "Poussette",
            "children": []
          },
          {
            "name": "Siège auto",
            "children": []
          },
          {
            "name": "Porte-bébé",
            "children": []
          },
          {
            "name": "Parc bébé",
            "children": []
          },
          {
            "name": "Transat",
            "children": []
          },
          {
            "name": "Autres équipements",
            "children": []
          }
        ]
      },
      {
        "name": "Mobilier enfant",
        "children": [
          {
            "name": "Baignoire",
            "children": []
          },
          {
            "name": "Chaise haute",
            "children": []
          },
          {
            "name": "Lit bébé",
            "children": []
          },
          {
            "name": "Commode enfant",
            "children": []
          },
          {
            "name": "Table à langer",
            "children": []
          },
          {
            "name": "Bureau enfant",
            "children": []
          }
        ]
      },
      {
        "name": "Vêtements bébé",
        "children": [
          {
            "name": "0 à 3 mois",
            "children": []
          },
          {
            "name": "3 à 6 mois",
            "children": []
          },
          {
            "name": "6 à 9 mois",
            "children": []
          },
          {
            "name": "9 à 12 mois",
            "children": []
          },
          {
            "name": "12 à 18 mois",
            "children": []
          },
          {
            "name": "18 à 24 mois",
            "children": []
          },
          {
            "name": "Plus de 24 mois",
            "children": []
          }
        ]
      },
      {
        "name": "Vêtements enfants",
        "children": [
          {
            "name": "Fille",
            "children": []
          },
          {
            "name": "Garçon",
            "children": []
          },
          {
            "name": "Mixte",
            "children": []
          }
        ]
      },
      {
        "name": "Vêtements maternité",
        "children": [
          {
            "name": "Robes",
            "children": []
          },
          {
            "name": "Hauts",
            "children": []
          },
          {
            "name": "Pantalons",
            "children": []
          }
        ]
      },
      {
        "name": "Chaussures enfants",
        "children": [
          {
            "name": "Fille",
            "children": []
          },
          {
            "name": "Garçon",
            "children": []
          },
          {
            "name": "Mixte",
            "children": []
          }
        ]
      },
      {
        "name": "Montres & bijoux enfants",
        "children": [
          {
            "name": "Montres",
            "children": []
          },
          {
            "name": "Bijoux",
            "children": []
          }
        ]
      },
      {
        "name": "Accessoires & bagagerie enfants",
        "children": [
          {
            "name": "Cartables",
            "children": []
          },
          {
            "name": "Sacs",
            "children": []
          },
          {
            "name": "Accessoires",
            "children": []
          }
        ]
      },
      {
        "name": "Jeux & Jouets",
        "children": [
          {
            "name": "Jeux de société",
            "children": []
          },
          {
            "name": "Poupées et accessoires",
            "children": []
          },
          {
            "name": "Porteurs, trotteurs et draisiennes",
            "children": []
          },
          {
            "name": "Jouets d'éveil",
            "children": []
          },
          {
            "name": "Cuisines et dînettes",
            "children": []
          },
          {
            "name": "Jeux de construction",
            "children": []
          },
          {
            "name": "Voitures et circuits",
            "children": []
          },
          {
            "name": "Puzzles",
            "children": []
          }
        ]
      },
      {
        "name": "Baby-sitting",
        "children": [
          {
            "name": "Garde ponctuelle",
            "children": []
          },
          {
            "name": "Garde régulière",
            "children": []
          },
          {
            "name": "Sortie d'école",
            "children": []
          }
        ]
      }
    ]
  },
  {
    "id": "electronique",
    "title": "TV, Hi-Fi, Téléphonie & High-Tech",
    "description": "Ordinateurs, télévision, photo, audio, smartphones et consoles de jeux.",
    "banner": "/depot/photos-valides/tv-telephonie-informatique.jpg",
    "category": "tv-telephonie-informatique",
    "groups": [
      {
        "name": "Ordinateurs",
        "children": [
          {
            "name": "PC portables",
            "children": []
          },
          {
            "name": "PC de bureau",
            "children": []
          },
          {
            "name": "Mac",
            "children": []
          },
          {
            "name": "PC Gaming",
            "children": []
          },
          {
            "name": "Pièces et composants",
            "children": []
          }
        ]
      },
      {
        "name": "Accessoires informatique",
        "children": [
          {
            "name": "Écrans",
            "children": []
          },
          {
            "name": "Claviers",
            "children": []
          },
          {
            "name": "Souris",
            "children": []
          },
          {
            "name": "Imprimantes",
            "children": []
          },
          {
            "name": "Stockage",
            "children": []
          },
          {
            "name": "Réseau et Wi-Fi",
            "children": []
          },
          {
            "name": "Autres accessoires",
            "children": []
          }
        ]
      },
      {
        "name": "Tablettes & Liseuses",
        "children": [
          {
            "name": "Tablettes",
            "children": []
          },
          {
            "name": "Liseuses",
            "children": []
          },
          {
            "name": "Accessoires",
            "children": []
          }
        ]
      },
      {
        "name": "Photo, audio & vidéo",
        "children": [
          {
            "name": "Télévision",
            "children": []
          },
          {
            "name": "Enceintes",
            "children": []
          },
          {
            "name": "Appareil photo",
            "children": []
          },
          {
            "name": "Casque",
            "children": []
          },
          {
            "name": "Vidéoprojecteur",
            "children": []
          },
          {
            "name": "Accessoires",
            "children": []
          },
          {
            "name": "Écouteurs",
            "children": []
          },
          {
            "name": "Amplificateur et Hi-Fi",
            "children": []
          }
        ]
      },
      {
        "name": "Téléphones & Objets connectés",
        "children": [
          {
            "name": "Apple",
            "children": [
              {
                "name": "iPhone",
                "children": []
              },
              {
                "name": "Apple Watch",
                "children": []
              },
              {
                "name": "Autres appareils",
                "children": []
              }
            ]
          },
          {
            "name": "Samsung",
            "children": [
              {
                "name": "Galaxy S",
                "children": []
              },
              {
                "name": "Galaxy A",
                "children": []
              },
              {
                "name": "Galaxy Z",
                "children": []
              },
              {
                "name": "Autres appareils",
                "children": []
              }
            ]
          },
          {
            "name": "Huawei",
            "children": []
          },
          {
            "name": "Sony",
            "children": []
          },
          {
            "name": "OnePlus",
            "children": []
          },
          {
            "name": "Google",
            "children": []
          },
          {
            "name": "Autres marques",
            "children": []
          },
          {
            "name": "Montres connectées",
            "children": []
          }
        ]
      },
      {
        "name": "Accessoires téléphone & Objets connectés",
        "children": [
          {
            "name": "Coques et protections",
            "children": []
          },
          {
            "name": "Chargeurs",
            "children": []
          },
          {
            "name": "Câbles",
            "children": []
          },
          {
            "name": "Objets connectés",
            "children": []
          },
          {
            "name": "Autres accessoires",
            "children": []
          }
        ]
      },
      {
        "name": "Consoles",
        "children": [
          {
            "name": "PlayStation",
            "children": []
          },
          {
            "name": "Xbox",
            "children": []
          },
          {
            "name": "Nintendo",
            "children": []
          },
          {
            "name": "Autres consoles",
            "children": []
          }
        ]
      },
      {
        "name": "Jeux vidéo",
        "children": [
          {
            "name": "Jeux PlayStation",
            "children": []
          },
          {
            "name": "Jeux Xbox",
            "children": []
          },
          {
            "name": "Jeux Nintendo",
            "children": []
          },
          {
            "name": "Jeux PC",
            "children": []
          },
          {
            "name": "Accessoires gaming",
            "children": []
          }
        ]
      },
      {
        "name": "Électroménager",
        "children": [
          {
            "name": "Petit électroménager",
            "children": []
          },
          {
            "name": "Gros électroménager",
            "children": []
          }
        ]
      },
      {
        "name": "Services de réparations électroniques",
        "children": [
          {
            "name": "Réparation TV",
            "children": []
          },
          {
            "name": "Réparation ordinateur",
            "children": []
          },
          {
            "name": "Réparation téléphone",
            "children": []
          },
          {
            "name": "Autres réparations",
            "children": []
          }
        ]
      }
    ]
  },
  {
    "id": "loisirs",
    "title": "Loisirs & Voyages",
    "description": "Locations de vacances, jeux, musique, collections, loisirs créatifs et activités.",
    "banner": "/depot/photos-valides/loisirs-voyages.jpg",
    "category": "loisirs-voyages",
    "groups": [
      {
        "name": "Locations de vacances",
        "children": [
          {
            "name": "Types d'hébergements",
            "children": [
              {
                "name": "Maisons et villas",
                "children": []
              },
              {
                "name": "Appartements",
                "children": []
              },
              {
                "name": "Chalets",
                "children": []
              },
              {
                "name": "Chambres d'hôtes",
                "children": []
              },
              {
                "name": "Campings",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "name": "Antiquités",
        "children": [
          {
            "name": "Meubles anciens",
            "children": []
          },
          {
            "name": "Objets anciens",
            "children": []
          },
          {
            "name": "Arts décoratifs",
            "children": []
          }
        ]
      },
      {
        "name": "Artistes & Musiciens",
        "children": [
          {
            "name": "Musiciens",
            "children": []
          },
          {
            "name": "Animations et spectacles",
            "children": []
          }
        ]
      },
      {
        "name": "Billetterie",
        "children": [
          {
            "name": "Concerts",
            "children": []
          },
          {
            "name": "Spectacles",
            "children": []
          },
          {
            "name": "Évènements sportifs",
            "children": []
          }
        ]
      },
      {
        "name": "Collection",
        "children": [
          {
            "name": "Timbres",
            "children": []
          },
          {
            "name": "Monnaies",
            "children": []
          },
          {
            "name": "Cartes",
            "children": []
          },
          {
            "name": "Figurines",
            "children": []
          },
          {
            "name": "Autres collections",
            "children": []
          }
        ]
      },
      {
        "name": "CD - Musique",
        "children": [
          {
            "name": "CD",
            "children": []
          },
          {
            "name": "Vinyles",
            "children": []
          },
          {
            "name": "Autres supports",
            "children": []
          }
        ]
      },
      {
        "name": "DVD - Films",
        "children": [
          {
            "name": "DVD",
            "children": []
          },
          {
            "name": "Blu-ray",
            "children": []
          },
          {
            "name": "Films de collection",
            "children": []
          }
        ]
      },
      {
        "name": "Instruments de musique",
        "children": [
          {
            "name": "Guitares",
            "children": []
          },
          {
            "name": "Pianos et claviers",
            "children": []
          },
          {
            "name": "Batteries",
            "children": []
          },
          {
            "name": "Instruments à vent",
            "children": []
          },
          {
            "name": "Accessoires",
            "children": []
          }
        ]
      },
      {
        "name": "Livres",
        "children": [
          {
            "name": "Romans",
            "children": []
          },
          {
            "name": "BD et mangas",
            "children": []
          },
          {
            "name": "Livres scolaires",
            "children": []
          },
          {
            "name": "Livres pratiques",
            "children": []
          }
        ]
      },
      {
        "name": "Modélisme",
        "children": [
          {
            "name": "Trains miniatures",
            "children": []
          },
          {
            "name": "Maquettes",
            "children": []
          },
          {
            "name": "Radiocommandé",
            "children": []
          }
        ]
      },
      {
        "name": "Vins & Gastronomie",
        "children": [
          {
            "name": "Vins",
            "children": []
          },
          {
            "name": "Accessoires vin",
            "children": []
          },
          {
            "name": "Équipements gastronomiques",
            "children": []
          }
        ]
      },
      {
        "name": "Jeux & Jouets",
        "children": [
          {
            "name": "Jeux de société",
            "children": []
          },
          {
            "name": "Poupées et accessoires",
            "children": []
          },
          {
            "name": "Porteurs, trotteurs et draisiennes",
            "children": []
          },
          {
            "name": "Jouets d'éveil",
            "children": []
          },
          {
            "name": "Cuisines et dînettes",
            "children": []
          },
          {
            "name": "Jeux de construction",
            "children": []
          },
          {
            "name": "Voitures et circuits",
            "children": []
          },
          {
            "name": "Puzzles",
            "children": []
          }
        ]
      },
      {
        "name": "Loisirs créatifs",
        "children": [
          {
            "name": "Couture",
            "children": []
          },
          {
            "name": "Peinture",
            "children": []
          },
          {
            "name": "Dessin",
            "children": []
          },
          {
            "name": "Scrapbooking",
            "children": []
          },
          {
            "name": "Matériel créatif",
            "children": []
          }
        ]
      },
      {
        "name": "Sports & Activités",
        "children": [
          {
            "name": "Équipement de sport",
            "children": []
          },
          {
            "name": "Plein air",
            "children": []
          },
          {
            "name": "Randonnée",
            "children": []
          },
          {
            "name": "Camping",
            "children": []
          }
        ]
      }
    ],
    "vacationFilters": true
  },
  {
    "id": "maison",
    "title": "Maison, Bricolage & Jardin",
    "description": "Ameublement, déco, électroménager, jardin, outillage et services.",
    "banner": "/depot/photos-valides/maison-bricolage-jardin.jpg",
    "category": "maison-bricolage-jardin",
    "groups": [
      {
        "name": "Ameublement",
        "children": [
          {
            "name": "Armoire",
            "children": []
          },
          {
            "name": "Buffet",
            "children": []
          },
          {
            "name": "Canapé",
            "children": []
          },
          {
            "name": "Chaise, tabouret et banc",
            "children": []
          },
          {
            "name": "Fauteuil",
            "children": []
          },
          {
            "name": "Lit",
            "children": []
          },
          {
            "name": "Meuble de cuisine",
            "children": []
          },
          {
            "name": "Table de salle à manger",
            "children": []
          }
        ]
      },
      {
        "name": "Papeterie & Fournitures scolaires",
        "children": [
          {
            "name": "Papeterie",
            "children": []
          },
          {
            "name": "Fournitures scolaires",
            "children": []
          },
          {
            "name": "Classement",
            "children": []
          }
        ]
      },
      {
        "name": "Électroménager",
        "children": [
          {
            "name": "Aspirateur",
            "children": []
          },
          {
            "name": "Congélateur",
            "children": []
          },
          {
            "name": "Four",
            "children": []
          },
          {
            "name": "Lave-linge",
            "children": []
          },
          {
            "name": "Lave-vaisselle",
            "children": []
          },
          {
            "name": "Micro-ondes",
            "children": []
          },
          {
            "name": "Réfrigérateur",
            "children": []
          }
        ]
      },
      {
        "name": "Arts de la table",
        "children": [
          {
            "name": "Assiette",
            "children": []
          },
          {
            "name": "Service de vaisselle",
            "children": []
          },
          {
            "name": "Verre",
            "children": []
          },
          {
            "name": "Couverts",
            "children": []
          }
        ]
      },
      {
        "name": "Décoration",
        "children": [
          {
            "name": "Applique",
            "children": []
          },
          {
            "name": "Horloge, pendule et réveil",
            "children": []
          },
          {
            "name": "Lampadaire",
            "children": []
          },
          {
            "name": "Lampe à poser",
            "children": []
          },
          {
            "name": "Lustre",
            "children": []
          },
          {
            "name": "Miroir",
            "children": []
          },
          {
            "name": "Rideaux, voilage et store",
            "children": []
          },
          {
            "name": "Sculpture et statue",
            "children": []
          },
          {
            "name": "Suspension",
            "children": []
          },
          {
            "name": "Tableau et toile",
            "children": []
          },
          {
            "name": "Tapis",
            "children": []
          },
          {
            "name": "Vase, cache-pot et céramique",
            "children": []
          }
        ]
      },
      {
        "name": "Linge de maison",
        "children": [
          {
            "name": "Équipement du lit",
            "children": []
          },
          {
            "name": "Déco textile",
            "children": []
          },
          {
            "name": "Linge de bain",
            "children": []
          },
          {
            "name": "Linge de lit",
            "children": []
          },
          {
            "name": "Linge de table",
            "children": []
          },
          {
            "name": "Autre",
            "children": []
          }
        ]
      },
      {
        "name": "Bricolage",
        "children": [
          {
            "name": "Outillage",
            "children": []
          },
          {
            "name": "Matériaux de construction",
            "children": []
          },
          {
            "name": "Peinture",
            "children": []
          },
          {
            "name": "Électricité",
            "children": []
          },
          {
            "name": "Plomberie",
            "children": []
          },
          {
            "name": "Quincaillerie",
            "children": []
          }
        ]
      },
      {
        "name": "Jardin & Plantes",
        "children": [
          {
            "name": "Plantes et fleurs",
            "children": []
          },
          {
            "name": "Outils de jardin",
            "children": []
          },
          {
            "name": "Mobilier de jardin",
            "children": []
          },
          {
            "name": "Piscines",
            "children": []
          },
          {
            "name": "Terrasses",
            "children": []
          }
        ]
      },
      {
        "name": "Services de jardinerie & bricolage",
        "children": [
          {
            "name": "Entretien jardin",
            "children": []
          },
          {
            "name": "Travaux de bricolage",
            "children": []
          },
          {
            "name": "Aménagement extérieur",
            "children": []
          }
        ]
      }
    ]
  },
  {
    "id": "materiel-pro",
    "title": "Matériel professionnel",
    "description": "Camions, poids lourds et tracteurs, équipements agricoles, industriels et professionnels.",
    "banner": "/depot/photos-valides/materiel-pro.jpg",
    "category": "materiel-pro",
    "groups": [
      {
        "name": "Tracteurs",
        "children": [
          {
            "name": "Tracteurs agricoles",
            "children": []
          },
          {
            "name": "Microtracteurs",
            "children": []
          },
          {
            "name": "Pièces pour tracteurs",
            "children": []
          }
        ],
        "autoTypes": [
          "tracteur",
          "tracteurs"
        ]
      },
      {
        "name": "Matériel agricole",
        "children": [
          {
            "name": "Outils agricoles",
            "children": []
          },
          {
            "name": "Machines agricoles",
            "children": []
          },
          {
            "name": "Équipements d'élevage",
            "children": []
          },
          {
            "name": "Pièces agricoles",
            "children": []
          }
        ]
      },
      {
        "name": "BTP - Chantier gros œuvre",
        "children": [
          {
            "name": "Engins de chantier",
            "children": []
          },
          {
            "name": "Échafaudages",
            "children": []
          },
          {
            "name": "Matériel de gros œuvre",
            "children": []
          },
          {
            "name": "Outillage de chantier",
            "children": []
          }
        ]
      },
      {
        "name": "Camions & Poids lourds",
        "children": [
          {
            "name": "Camions",
            "children": []
          },
          {
            "name": "Tracteurs routiers",
            "children": []
          },
          {
            "name": "Porteurs",
            "children": []
          },
          {
            "name": "Camions spécialisés",
            "children": []
          }
        ],
        "autoTypes": [
          "camion",
          "camions",
          "poids-lourd"
        ]
      },
      {
        "name": "Manutention - Levage",
        "children": [
          {
            "name": "Chariots élévateurs",
            "children": []
          },
          {
            "name": "Nacelles",
            "children": []
          },
          {
            "name": "Grues",
            "children": []
          },
          {
            "name": "Transpalettes",
            "children": []
          }
        ]
      },
      {
        "name": "Matériel médical",
        "children": [
          {
            "name": "Équipement médical",
            "children": []
          },
          {
            "name": "Mobilier médical",
            "children": []
          }
        ]
      },
      {
        "name": "Équipements industriels",
        "children": [
          {
            "name": "Machines industrielles",
            "children": []
          },
          {
            "name": "Machines-outils",
            "children": []
          },
          {
            "name": "Équipements d'atelier",
            "children": []
          }
        ]
      },
      {
        "name": "Équipements pour restaurants & hôtels",
        "children": [
          {
            "name": "Cuisine professionnelle",
            "children": []
          },
          {
            "name": "Mobilier CHR",
            "children": []
          },
          {
            "name": "Froid professionnel",
            "children": []
          }
        ]
      },
      {
        "name": "Équipements & Fournitures de bureau",
        "children": [
          {
            "name": "Mobilier de bureau",
            "children": []
          },
          {
            "name": "Informatique professionnelle",
            "children": []
          },
          {
            "name": "Fournitures",
            "children": []
          }
        ]
      },
      {
        "name": "Équipements pour commerces & marchés",
        "children": [
          {
            "name": "Caisses",
            "children": []
          },
          {
            "name": "Présentoirs",
            "children": []
          },
          {
            "name": "Étals",
            "children": []
          },
          {
            "name": "Mobilier commercial",
            "children": []
          }
        ]
      }
    ],
    "notice": "Les annonces de camions et de tracteurs déjà publiées restent accessibles par leurs adresses historiques."
  },
  {
    "id": "services",
    "title": "Services et autres",
    "description": "Services, entraide, dons, animaux et annonces diverses.",
    "banner": "/accueil-reel/autres.svg",
    "category": "autres",
    "groups": [
      {
        "name": "Services",
        "children": [
          {
            "name": "Services de déménagement",
            "children": []
          },
          {
            "name": "Services de réparations mécaniques",
            "children": []
          },
          {
            "name": "Services de jardinerie & bricolage",
            "children": []
          },
          {
            "name": "Services à la personne",
            "children": []
          },
          {
            "name": "Services aux animaux",
            "children": []
          },
          {
            "name": "Baby-sitting",
            "children": []
          },
          {
            "name": "Artistes & Musiciens",
            "children": []
          },
          {
            "name": "Services évènementiels",
            "children": []
          },
          {
            "name": "Services de réparations électroniques",
            "children": []
          },
          {
            "name": "Entraide entre voisins",
            "children": []
          },
          {
            "name": "Billetterie",
            "children": []
          },
          {
            "name": "Évènements",
            "children": []
          },
          {
            "name": "Covoiturage",
            "children": []
          },
          {
            "name": "Cours particuliers",
            "children": []
          },
          {
            "name": "Autres services",
            "children": []
          }
        ]
      },
      {
        "name": "Animaux",
        "children": [
          {
            "name": "Animaux",
            "children": []
          },
          {
            "name": "Accessoires animaux",
            "children": []
          },
          {
            "name": "Animaux perdus",
            "children": []
          }
        ],
        "href": "/animaux",
        "depotCategory": "animaux"
      },
      {
        "name": "Dons",
        "children": [
          {
            "name": "Dons",
            "children": []
          },
          {
            "name": "Objets gratuits",
            "children": []
          }
        ]
      },
      {
        "name": "Autres",
        "children": [
          {
            "name": "Collections",
            "children": []
          },
          {
            "name": "Art & Antiquités",
            "children": []
          },
          {
            "name": "Divers",
            "children": []
          },
          {
            "name": "Autres annonces",
            "children": []
          }
        ]
      }
    ]
  },
  {
    "id": "animaux",
    "title": "Animaux",
    "description": "Animaux, accessoires, garde, soins et avis de perte.",
    "banner": "/depot/photos-valides/animaux.jpg",
    "category": "animaux",
    "groups": [
      {
        "name": "Animaux",
        "children": [
          {
            "name": "Chiens",
            "children": []
          },
          {
            "name": "Chats",
            "children": []
          },
          {
            "name": "Oiseaux",
            "children": []
          },
          {
            "name": "Poissons",
            "children": []
          },
          {
            "name": "Lapins et rongeurs",
            "children": []
          },
          {
            "name": "NAC",
            "children": []
          },
          {
            "name": "Équidés",
            "children": []
          },
          {
            "name": "Autres animaux",
            "children": []
          }
        ]
      },
      {
        "name": "Accessoires animaux",
        "children": [
          {
            "name": "Panier et couchage",
            "children": []
          },
          {
            "name": "Aquarium",
            "children": []
          },
          {
            "name": "Cage et terrarium",
            "children": []
          },
          {
            "name": "Jouets et équipements",
            "children": []
          }
        ]
      },
      {
        "name": "Services aux animaux",
        "children": [
          {
            "name": "Garde d'animaux",
            "children": []
          },
          {
            "name": "Promenade",
            "children": []
          },
          {
            "name": "Toilettage",
            "children": []
          },
          {
            "name": "Éducation animale",
            "children": []
          }
        ]
      },
      {
        "name": "Animaux perdus",
        "children": [
          {
            "name": "Animal perdu",
            "children": []
          },
          {
            "name": "Animal trouvé",
            "children": []
          }
        ]
      }
    ],
    "notice": "Cette page reste accessible sans ajouter une onzième vignette à l'accueil."
  },
  {
    "id": "bons-plans",
    "title": "Les Bons Plans",
    "description": "Codes promos, offres partenaires, petits prix, dons et jeux-concours.",
    "banner": "/accueil-reel/bon-plan.svg",
    "category": "bons-plans",
    "groups": [
      {
        "name": "Codes promos",
        "children": [
          {
            "name": "Code de réduction",
            "children": []
          },
          {
            "name": "Bon de réduction",
            "children": []
          },
          {
            "name": "Offres partenaires",
            "children": []
          }
        ]
      },
      {
        "name": "Offres & promotions",
        "children": [
          {
            "name": "Promos exclusives",
            "children": []
          },
          {
            "name": "Petits prix",
            "children": []
          },
          {
            "name": "Déstockage",
            "children": []
          },
          {
            "name": "Lots et bonnes affaires",
            "children": []
          }
        ]
      },
      {
        "name": "Jeux-concours",
        "children": [
          {
            "name": "Concours partenaires",
            "children": []
          },
          {
            "name": "Évènements promotionnels",
            "children": []
          }
        ]
      },
      {
        "name": "Dons et gratuit",
        "children": [
          {
            "name": "Dons",
            "children": []
          },
          {
            "name": "Objets gratuits",
            "children": []
          }
        ]
      }
    ],
    "notice": "Seules les offres réellement publiées et vérifiées seront présentées."
  }
];
export const byUniverse=(id:string)=>taxonomies.find(x=>x.id===id);
export function slugify(label:string):string{return label.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/&/g," et ").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");}
export function findTaxon(nodes:Taxon[],segments:string[]):{node:Taxon;names:string[]}|null{
 let candidates=nodes;let node:Taxon|undefined;const names:string[]=[];
 for(const segment of segments){node=candidates.find(x=>slugify(x.name)===segment);if(!node)return null;names.push(node.name);candidates=node.children||[];}
 return node?{node,names}:null;
}
export function flattenDepotLeaves(nodes:Taxon[],prefix:string[]=[]):string[]{
 const result:string[]=[];
 for(const n of nodes){const full=[...prefix,n.name];if(n.children?.length){result.push(...flattenDepotLeaves(n.children,full));}
 else result.push(full.join(" — "));}
 return result;
}
