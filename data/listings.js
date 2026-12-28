// Your listings live here. One block per place.
// Only add a place AFTER you have confirmed them with the business. Never copy claims from a website alone.
// lastVerified format: YYYY-MM-DD
// cuisine: type any label, but spell it the same way every time (Bakery, American, Italian...).
// level: leave out for 100% nut free places. Use "accommodates" for places that are NOT nut free but told you how they handle allergy orders.
// kitchen: use exactly "dedicated" (dedicated nut free kitchen), "shared" (no nuts on menu, shared kitchen), "nuts" (uses nuts in the kitchen) or "stored" (nuts stored on site).
//          Leave it out if staff did not say. Only record what staff told you.
// area: spell it the same way every time. Use "City of Fairfax" for places inside the city.
// staffSaid: a list of short plain sentences, one per thing STAFF said. Lead with any nuts they use. Each line is shown as a bullet.
// notCovered: optional. One short sentence on what was NOT asked or covered, such as "Other tree nuts were not discussed." The standard "Important" line is added by the site, do not write it here.
// websiteSays: optional. Short plain sentences about what the business's OWN website says that adds to or differs from what staff said.
//          Shown under its own label, "What their website says". It never replaces a confirmation. Name the page (menu, FAQ, allergy page).
// method: how you confirmed it: "phone", "email" or "message". Shown after the date.
window.LISTINGS = [
  {
    name: "Out of the Bubble Bakery",
    type: "bakery",
    area: "Springfield",
    cuisine: "Vegan bakery",
    kitchen: "dedicated",
    address: "6230-A Rolling Rd, Springfield, VA 22152",
    phone: "571-336-2280",
    website: "https://obubblebakery.com",
    lastVerified: "2026-12-04",
    method: "email",
    staffSaid: [
      "No peanuts or tree nuts are used or stored on the premises, and the kitchen is nut free."
    ]
  },
  // HIDDEN Dec 28 2026 until Jan calls about the exact items. Their menu shows Nutella croissants and nut muffins, beyond the walnuts and pistachios staff named.
  // To show it again, update the lines, remove the // at the start of each line, then run node tools/build.js.
  // {
  //   name: "Fairfax Bakery",
  //   type: "bakery",
  //   level: "accommodates",
  //   area: "Fairfax",
  //   cuisine: "Turkish bakery",
  //   kitchen: "nuts",
  //   address: "11211 Lee Hwy J, Fairfax, VA 22030",
  //   phone: "703-277-9999",
  //   website: "https://fairfaxbakery.com",
  //   lastVerified: "2026-11-24",
  //   method: "phone",
  //   staffSaid: [
  //     "The bakery uses walnuts and pistachios.",
  //     "The bakery does not use peanuts.",
  //     "Allergy orders are prepared separately, and ingredient sources are checked before they are added.",
  //     "The bakery estimates that about 90% of products contain no nuts."
  //   ],
  //   notCovered: "Other tree nuts were not discussed."
  // },
  {
    name: "Manjares Bakery",
    type: "bakery",
    level: "accommodates",
    area: "Fairfax",
    cuisine: "Mexican bakery",
    kitchen: "stored",
    address: "9540 Blenheim Blvd, Fairfax, VA 22031",
    phone: "571-596-4660",
    lastVerified: "2026-11-24",
    method: "phone",
    staffSaid: [
      "Nuts are kept in the storage room, and everything has its own compartment.",
      "There are no peanuts or tree nuts in the kitchen."
    ],
  },
  {
    name: "Rosa Bakes",
    type: "bakery",
    level: "accommodates",
    area: "Chantilly",
    cuisine: "Vegan bakery",
    kitchen: "nuts",
    address: "Chantilly, VA. No storefront, order through her website.",
    phone: "571-606-2891",
    website: "https://rosabakes.square.site",
    lastVerified: "2026-12-01",
    method: "phone",
    staffSaid: [
      "The bakery uses and stores peanuts and all tree nuts in the facility.",
      "Utensils and equipment are shared and are sanitized between uses.",
      "Allergy orders are made first, after the area is checked for allergens.",
      "Customers with a severe allergy are advised that it may not be the best choice, because cross contact is possible."
    ],
    notCovered: "How other businesses in the shared kitchen handle nuts was not discussed."
  },
  {
    name: "Nothing Bundt Cakes (Fair Lakes)",
    cardTitle: "Nothing Bundt Cakes",
    type: "bakery",
    level: "accommodates",
    area: "Fairfax",
    cuisine: "Bundt cake bakery",
    kitchen: "nuts",
    address: "12233B Fair Lakes Promenade Dr, Fairfax, VA 22033",
    phone: "571-234-5334",
    website: "https://www.nothingbundtcakes.com/find-a-bakery/va/fairfax/bakery-305.html",
    lastVerified: "2026-12-01",
    method: "phone",
    staffSaid: [
      "The bakery does not currently use or store peanuts, but peanut flavored cakes are sometimes offered for a short time.",
      "Peanut flavored cakes are labeled, and the bakery tries to package them separately.",
      "The kitchen is not completely nut free.",
      "Some ingredients are labeled as processed in a facility that may have nuts.",
      "People eat lunch inside the facility, so nuts may be present.",
      "Cakes are baked one batch at a time, and equipment and pans are cleaned and sanitized between batches.",
      "Items with nuts are baked last in the day, after gluten free items.",
      "Bundtini boxes are not packed fully separately, but a flavor map and small tabs mark gluten free and peanut items."
    ],
    notCovered: "Which tree nut flavors are offered was not discussed.",
    websiteSays: [
      "Their allergen page says the cakes may contain traces of tree nuts and peanuts."
    ]
  },
  // HIDDEN Dec 28 2026: Jan is calling Ciao Osteria first. Their online menu lists walnuts in three salads, but staff said pine nuts only.
  // To show it again after the call, update the lines below and remove the // at the start of each line, then run node tools/build.js.
  // {
  //   name: "Ciao Osteria",
  //   type: "restaurant",
  //   level: "accommodates",
  //   area: "Centreville",
  //   cuisine: "Italian",
  //   kitchen: "nuts",
  //   address: "14115 St Germain Dr, Centreville, VA 20121",
  //   phone: "703-543-8955",
  //   website: "https://www.ciao-osteria.com",
  //   lastVerified: "2026-12-01",
  //   method: "phone",
  //   staffSaid: [
  //     "The restaurant uses pine nuts, and no peanuts or other tree nuts.",
  //     "Pine nuts are kept in the building, away from the food.",
  //     "Separate tools or surfaces are used for allergy orders when needed."
  //   ],
  //   websiteSays: [
  //     "Their online menu lists walnuts in three salads: Insalata Osteria, A Kale Salad and Insalata Pazza.",
  //     "The menu also lists pesto on the Calamari and the Gnocchi Tricolore, without saying what is in the pesto."
  //   ]
  // },
  // HIDDEN Dec 28 2026 until Jan calls about the exact items. Their menu shows walnuts, an add nuts option, house granola and pesto, but staff said hazelnut only.
  // To show it again, update the lines, remove the // at the start of each line, then run node tools/build.js.
  // {
  //   name: "Cafe Kindred",
  //   type: "restaurant",
  //   level: "accommodates",
  //   area: "City of Falls Church",
  //   cuisine: "Cafe",
  //   kitchen: "nuts",
  //   address: "450 N Washington St, Suite F, Falls Church, VA 22046",
  //   phone: "571-327-2215",
  //   website: "https://www.cafekindred.com",
  //   lastVerified: "2026-12-03",
  //   method: "phone",
  //   staffSaid: [
  //     "The cafe uses hazelnuts in its Nutella croissants.",
  //     "Hazelnuts are the only nuts used, and there are no peanuts.",
  //     "The kitchen is shared.",
  //     "Equipment is cleaned for allergy requests, and precautions are used for nut allergies, such as almonds or walnuts."
  //   ]
  // },
  {
    name: "Chima Steakhouse",
    type: "restaurant",
    level: "accommodates",
    area: "Tysons",
    cuisine: "Brazilian steakhouse",
    kitchen: "nuts",
    address: "8010 Towers Crescent Dr, Tysons, VA 22182",
    phone: "703-639-3080",
    website: "https://chimasteakhouse.com",
    lastVerified: "2026-12-03",
    method: "phone",
    staffSaid: [
      "Nuts are used in a few salad bar items and in two desserts, the lava cake and the walnut cream.",
      "The kitchen is shared, and nut items are prepared separately.",
      "Salad bar items with allergens have cards listing them. Items with nuts cannot be made without nuts, so guests need to avoid those.",
      "The chefs do not use the same tools for nut items."
    ],
    websiteSays: [
      "Their allergy page lists nuts in the Charcuterie and Cheese Board, Pesto Orzo, Mortadella, Salmon when served with pesto, Brazilian Sundae, and Chocolate and Coconut Lava Cake.",
      "The page says all dishes come from a shared kitchen and asks guests with severe allergies to tell a manager before ordering. It does not say which locations it covers."
    ]
  },
  {
    name: "Great Harvest Bread Co",
    type: "bakery",
    level: "accommodates",
    area: "Vienna",
    cuisine: "Bread and cookies",
    kitchen: "nuts",
    address: "136 Church St NW, Vienna, VA 22180",
    phone: "703-938-0921",
    website: "https://darngoodbread.com",
    lastVerified: "2026-12-03",
    method: "phone",
    staffSaid: [
      "No peanuts are used in any of their facilities.",
      "Almonds and walnuts were mentioned, and the bakery cannot promise products stay free of contact with them.",
      "The kitchen is shared, with no designated area for nut items.",
      "Equipment is cleaned between each bread and product.",
      "Cross contact is a concern mainly for people who are severely allergic."
    ],
    notCovered: "Other tree nuts were not discussed."
  },
  {
    name: "Terra's Ice Cream, Coffee, and Sweets",
    cardTitle: "Terra's Ice Cream",
    type: "restaurant",
    level: "accommodates",
    area: "Vienna",
    cuisine: "Ice cream shop",
    kitchen: "nuts",
    address: "2070 Chain Bridge Rd, Suite 180, Vienna, VA 22182",
    phone: "703-712-7912",
    website: "https://terrasicecream.com",
    lastVerified: "2026-12-04",
    method: "phone",
    staffSaid: [
      "The shop uses peanuts and tree nuts.",
      "Nut items are kept separate from the rest.",
      "Special nut free scoops are used for allergy orders.",
      "The ice cream is sectioned off, with the nut flavors grouped together so they cannot get into the others.",
      "For a severe allergy, a new tub of ice cream can be opened.",
      "A full list of products with peanuts and tree nuts is kept, and allergens are listed on the ice cream display."
    ]
  },
  {
    name: "Texas Donut",
    type: "bakery",
    level: "accommodates",
    area: "Vienna",
    cuisine: "Donut shop",
    kitchen: "nuts",
    address: "167 Glyndon St SE, Vienna, VA 22180",
    phone: "571-407-5048",
    lastVerified: "2026-12-07",
    method: "phone",
    staffSaid: [
      "The shop uses peanuts on some donuts.",
      "When asked about other nuts, it is just peanuts on the donut.",
      "Donuts with peanuts are packaged separately.",
      "Staff use different gloves each time they handle the peanut donuts.",
      "Everything for the peanut donuts is kept separate, including utensils."
    ]
  },
  // HIDDEN Dec 28 2026 until Jan calls about the exact items. Their FAQ says they do not recommend ordering with an allergy, and the menu has almond, Nutella and coconut.
  // To show it again, update the lines, remove the // at the start of each line, then run node tools/build.js.
  // {
  //   name: "Bakeshop (Falls Church)",
  //   type: "bakery",
  //   level: "accommodates",
  //   area: "City of Falls Church",
  //   cuisine: "Cakes and pies",
  //   kitchen: "nuts",
  //   address: "100 E Fairfax St, Falls Church, VA 22046",
  //   phone: "703-533-0002",
  //   website: "https://www.bakeshopva.com",
  //   lastVerified: "2026-12-07",
  //   method: "phone",
  //   staffSaid: [
  //     "The bakery uses peanuts, pecans and pistachios, and those are the only nuts they have.",
  //     "There is always a small chance of cross contact, but they try not to mix nut items with anything else.",
  //     "Everything with nuts is labeled.",
  //     "All three Bakeshop locations carry the same items."
  //   ]
  // },
  // HIDDEN Dec 28 2026 until Jan calls about the exact items. Their FAQ says they do not recommend ordering with an allergy, and the menu has almond, Nutella and coconut.
  // To show it again, update the lines, remove the // at the start of each line, then run node tools/build.js.
  // {
  //   name: "Bakeshop (Vienna)",
  //   type: "bakery",
  //   level: "accommodates",
  //   area: "Vienna",
  //   cuisine: "Cakes and pies",
  //   kitchen: "nuts",
  //   address: "421 Maple Ave E, Vienna, VA 22180",
  //   phone: "571-407-5503",
  //   website: "https://www.bakeshopva.com",
  //   lastVerified: "2026-12-07",
  //   method: "phone",
  //   staffSaid: [
  //     "The bakery uses peanuts, pecans and pistachios, and those are the only nuts they have.",
  //     "There is always a small chance of cross contact, but they try not to mix nut items with anything else.",
  //     "Everything with nuts is labeled.",
  //     "All three Bakeshop locations carry the same items."
  //   ]
  // },
  {
    name: "Playa Bowls",
    type: "restaurant",
    level: "accommodates",
    area: "Fairfax",
    cuisine: "Smoothie and acai bowls",
    kitchen: "nuts",
    address: "2910 District Ave, Fairfax, VA 22031",
    phone: "703-854-1688",
    website: "https://www.playabowls.com/location/fairfax",
    lastVerified: "2026-12-09",
    method: "phone",
    staffSaid: [
      "Peanut butter is used in some smoothies and bowls.",
      "The banana smoothie base is made with almond milk.",
      "The granola is made in a factory that contains nuts, so cross contact is possible.",
      "The allergen menu covers only the recent special items, not the full menu.",
      "For an allergy order, staff clean the blender, wear gloves and use separate utensils.",
      "Toppings with nuts or tree nuts are kept separate from the ones without."
    ],
    notCovered: "Ingredients outside the smoothie bases, granola and toppings were not discussed.",
    websiteSays: [
      "Their nutrition page lists almond milk, cashew milk, almond butter and peanut butter among its products.",
      "The page says their granola may contain tree nuts."
    ]
  },
  {
    name: "True Food Kitchen (Fairfax)",
    type: "restaurant",
    level: "accommodates",
    area: "Fairfax",
    cuisine: "Healthy American",
    kitchen: "nuts",
    address: "2910 District Ave, Suite 170, Fairfax, VA 22031",
    phone: "571-326-1616",
    website: "https://www.truefoodkitchen.com",
    lastVerified: "2026-12-10",
    method: "email",
    staffSaid: [
      "Peanuts are not currently used or stored.",
      "Tree nuts are used and stored: almonds and almond butter, pistachios and walnuts.",
      "It is not a nut free kitchen.",
      "For an allergy order, the server marks it on the ticket, and the cook notes it and uses separate tools and cutting boards.",
      "The chef checks the dish, and a manager takes it to the table.",
      "Some ingredients they bring in may be made in the same facility as peanuts or other nuts.",
      "The company said these answers apply to all True Food Kitchen locations."
    ],
    websiteSays: [
      "Their September 2026 allergen guide also lists coconut as a tree nut, in the Plant Based Double Cheeseburger.",
      "The guide gives each dish a cross contact line, which can list peanuts and tree nuts."
    ]
  },
  {
    name: "Burtons Grill & Bar (Alexandria)",
    type: "restaurant",
    level: "accommodates",
    area: "Alexandria (Fairfax County)",
    cuisine: "American",
    kitchen: "nuts",
    address: "6452 Old Beulah St, Alexandria, VA 22315",
    phone: "703-922-1730",
    website: "https://burtonsgrill.com/locations/va/alexandria/",
    lastVerified: "2026-12-11",
    method: "phone",
    staffSaid: [
      "Walnuts and almonds are kept in the restaurant.",
      "The restaurant is peanut free.",
      "A salmon dish comes with an almond Romesco sauce, which can be ordered without the sauce.",
      "Guests are asked about allergies at the door.",
      "For allergy orders, the proper dishes and utensils are used and gloves are changed to avoid cross contamination.",
      "The server helps guests choose what to order.",
      "The manager described the restaurant as allergy specialists."
    ],
    notCovered: "Other tree nuts and packaged ingredients were not discussed.",
    websiteSays: [
      "Their all day menu lists toasted almonds on the General Tso Bowl and candied walnuts on the Harvest Bowl and the Roasted Beet Tower.",
      "The menu also lists pesto on the Bread Service and the Mediterranean Chicken Risotto, without saying what is in the pesto."
    ]
  },
  {
    name: "Fluffy Thoughts Cakes",
    type: "bakery",
    level: "accommodates",
    area: "McLean",
    cuisine: "Custom cake bakery",
    kitchen: "nuts",
    address: "6257 Old Dominion Dr, Suite B, McLean, VA 22101",
    phone: "703-942-5538",
    website: "https://fluffythoughts.com",
    lastVerified: "2026-12-12",
    method: "email",
    staffSaid: [
      "An allergy conscious bakery with nuts in the kitchen.",
      "Many kinds of food allergies are handled regularly, with extensive steps to lower the chance of cross contact.",
      "The kitchen is shared, so a completely allergen free environment cannot be promised."
    ],
    notCovered: "Which nuts are used was not discussed.",
    websiteSays: [
      "Their flavors page lists NUTorious PBG, which has peanut butter buttercream.",
      "The Biscoff Bliss flavor uses cookie butter, and the page does not list its ingredients."
    ]
  },
  {
    // Moved to Accommodates Dec 28 2026: the kitchen has no peanuts or tree nuts except coconut, but their FAQ says some ingredients and the gelato come from facilities that handle nuts.
    name: "MidnighTreats",
    type: "bakery",
    level: "accommodates",
    area: "Reston",
    cuisine: "Vegan cookies",
    address: "1826 Discovery St, Reston, VA 20190 (Reston Town Center)",
    phone: "703-956-9517",
    website: "https://www.midnightreats.com",
    lastVerified: "2026-12-16",
    method: "phone",
    staffSaid: [
      "No peanuts or tree nuts are used, and the kitchen is nut free except for coconut, which goes on one cookie as a shaved topping from its own container."
    ],
    notCovered: "This location does not serve ice cream.",
    websiteSays: [
      "Their FAQ says some ingredients, such as Oreos, are made in facilities that handle allergens, so cross contact is possible.",
      "Their FAQ says the oat milk gelato is made in a facility that also processes peanuts and tree nuts.",
      "Their FAQ asks anyone who is allergen sensitive to avoid their cookies."
    ]
  }
];
