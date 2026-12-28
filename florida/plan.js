/* First day of the trip. Dates, weekday names, sunrise, sunset and opening hours follow it.
   The flight times, the fair and the art festival belong to February 5 to 8, 2027, so those lines need rewriting if the trip moves. */
const START='2027-02-05';

/* Opening hours by weekday, Sunday first. null = closed. Checked December 2026. */
const HRS={
 ted:['11:30 AM to 7:30 PM',null,null,'11:30 AM to 7:30 PM','11:30 AM to 7:30 PM','11:30 AM to 7:30 PM','11:30 AM to 7:30 PM'],
 hurr:['11:30 AM to 9:30 PM','11:30 AM to 9:30 PM','11:30 AM to 9:30 PM','11:30 AM to 9:30 PM','11:30 AM to 9:30 PM','11:30 AM to 10 PM','11:30 AM to 10 PM'],
 sea:['8 AM to 2:30 PM','8 AM to 2:30 PM',null,'8 AM to 2:30 PM','8 AM to 2:30 PM','8 AM to 2:30 PM','8 AM to 2:30 PM'],
 craft:['8 AM to 5 PM','7 AM to 5 PM','7 AM to 5 PM','7 AM to 5 PM','7 AM to 5 PM','7 AM to 5 PM','8 AM to 5 PM'],
 seg:['6:30 AM to 3 PM','6:30 AM to 3 PM','6:30 AM to 3 PM','6:30 AM to 3 PM','6:30 AM to 3 PM','6:30 AM to 3 PM','6:30 AM to 3 PM'],
 col:['11 AM to 9 PM','11 AM to 9 PM','11 AM to 9 PM','11 AM to 9 PM','11 AM to 9 PM','11 AM to 10 PM','11 AM to 10 PM'],
 fair:['gates 10 AM to 9 PM, rides from 10:30','gates 11 AM to 9 PM, rides from 1','gates 11 AM to 9 PM, rides from 1','gates 11 AM to 9 PM, rides from 1','gates 11 AM to 9 PM, rides from 1','gates 10 AM to 9 PM, rides from 10:30','gates 10 AM to 9 PM, rides from 10:30'],
 pia:['11 AM to 9 PM','4 to 9 PM','4 to 9 PM','4 to 9 PM','4 to 9 PM','11 AM to 10 PM','11 AM to 10 PM'],
 bod:['11 AM to 9 PM','11 AM to 9 PM','11 AM to 9 PM','11 AM to 9 PM','11 AM to 11 PM','11 AM to 11 PM','11 AM to 11 PM'],
 green:['noon to 9 PM','noon to 10 PM','noon to 10 PM','noon to 10 PM','noon to 10 PM','noon to midnight','noon to midnight'],
 three:['11:30 AM to 8 PM','11:30 AM to 10 PM','11:30 AM to 10 PM','11:30 AM to 10 PM','11:30 AM to 10 PM','11:30 AM to midnight','11:30 AM to midnight']};
const SHUT={};

/* One-night events. Each shows only if the trip covers its date. */
const EVENTS=[
 {on:['2027-02-05'],w:'8:45 PM',k:'moon',t:'Or a concert: Tropidelic',p:'Reggae rock and hip-hop at an open-air courtyard in downtown St. Petersburg, about 25 minutes from the beach. Listed for 7 or 8 PM depending on the site, so you’d skip a slow dinner to make it.',q:'Jannus Live, 200 1st Ave N, St. Petersburg, FL'},
 {on:['2027-02-07'],w:'8:15 PM',k:'moon',t:'Or a concert: Thee Sacred Souls',p:'Sweet, old-style soul at the open-air Jannus Live, listed for 8 PM. Resale tickets were showing from about $120.',q:'Jannus Live, 200 1st Ave N, St. Petersburg, FL'}];

/* The schedule. w: a stop number, 'go', 'end', 'set-30' or 'rise-20' (minutes around the sun) or a fixed time.
   q: what Directions searches for. hr: a line in HRS. pl: places [name, detail, directions, phone, hours]. */
const TX={
 prep:{h:'Before the trip',t:'Book, buy and pack',p:'',r:[
  {w:'Now',t:'Flights first, then the room and the car',p:'Fares move, and February is busy season at the beach. Book a room and a car you can cancel.',pl:[['Breeze Airways','Louisville to Tampa, nonstop. The cheapest fare includes one small personal bag, so add a carry-on when you book. It costs more at the airport.','',''],['Rental car','Pick up at Tampa airport about 3 PM Friday and return it there by 12:30 PM Monday. Ask how they bill tolls.','','']]},
  {w:'Two weeks before',t:'Tickets and tables',p:'',pl:[['Florida State Fair','Buy online ahead: $11.75 a person and $10 to park. It’s $16 and $15 at the gate on a weekend. Ride armbands are extra.','Florida State Fairgrounds, 4800 US-301, Tampa, FL',''],['Columbia Restaurant','Reserve Saturday lunch.','Columbia Restaurant, 2117 E 7th Ave, Tampa, FL',''],['Pia’s Trattoria','Reserve Saturday dinner by phone.','Pia’s Trattoria, 3054 Beach Blvd S, Gulfport, FL','727-327-2190']]},
  {w:'Week before',t:'Check the beaches',p:'Some piers and parks are still being repaired after the 2024 hurricanes. Look up Fort De Soto before you go.',q:'Fort De Soto Park, 3500 Pinellas Bayway S, Tierra Verde, FL'},
  {w:'Pack',t:'What to bring',p:'Layers: February days are mild, evenings by the water get cool, and the Gulf is chilly for swimming. A light jacket, comfortable shoes for the fair, sandals, sunscreen, sunglasses and a small tripod. Some cash. Gluten-free snacks for the plane.'}]},
 d1:{t:'Fly down, sunset on the Gulf',p:'In the air at noon, smoked fish by four, toes in the sand by sunset.',r:[
  {w:'10:15 AM',t:'Louisville airport',p:'Park, check in and get through security.',q:'Louisville Muhammad Ali International Airport'},
  {w:'12:09 PM',t:'Fly to Tampa',p:'Breeze, nonstop, landing at 2:14 PM. Eat something light, because lunch is waiting on the other end.'},
  {w:'go',t:'Leave Tampa airport',p:'Bags and the rental car take about 45 minutes. Then I-275 south across the bay. Friday traffic can be slow.'},
  {w:0,t:'Late lunch at Ted Peters',p:'Mullet, mahi and salmon smoked over red oak, at an open-air spot a few minutes from the beach. Listed as cash only, so bring some. Ask what’s in the fish spread and the potato salad before ordering gluten-free.',q:'Ted Peters Famous Smoked Fish, 1350 Pasadena Ave S, South Pasadena, FL',ph:'727-381-7931',hr:'ted'},
  {w:1,t:'Hotel check-in',p:'Three nights here, so unpack properly. Bring a jacket back out with you.'},
  {w:2,k:'sunset',t:'Sunset at Pass-a-Grille',p:'The sun sets at {set}, right into the Gulf. A quiet, old-Florida beach at the south end of St. Pete Beach. Parking is metered along Gulf Way.',q:'Pass-a-Grille Beach, Gulf Way, St Pete Beach, FL'},
  {w:'6:45 PM',t:'Dinner at the Hurricane',p:'Grouper and Gulf shrimp across the street from the sand, with a rooftop bar. Gluten-free items are marked on the menu, and there’s a gluten-free bun.',q:'Hurricane Seafood Restaurant, 809 Gulf Way, St Pete Beach, FL',hr:'hurr'},
  {w:'end',t:'Back at the beach',p:''}]},
 d2:{t:'Ybor City and the State Fair',p:'Cuban coffee, a historic lunch, then rides, animals and bluegrass.',r:[
  {w:'8:00 AM',t:'Light breakfast',p:'Save room.',pl:[['Craft Kafe','6653 Central Ave. Everything is gluten-free, pastries included.','Craft Kafe, 6653 Central Ave, St. Petersburg, FL','727-914-7443','craft']]},
  {w:'go',t:'Leave the beach',p:''},
  {w:0,t:'Walk Ybor City',p:'Tampa’s old cigar district: brick streets, iron balconies and wild chickens that have the right of way.',q:'Centennial Park, 1800 E 8th Ave, Tampa, FL',pl:[['La Segunda Bakery','2512 N 15th St. Making Cuban bread since 1915. Take out a Cuban sandwich and café con leche. No tables here, and nothing gluten-free to count on.','La Segunda Bakery, 2512 N 15th St, Tampa, FL','813-248-1531','seg'],['Columbia Restaurant','Lunch at 11. Florida’s oldest restaurant, opened in 1905. The famous “1905” Salad is among the dishes marked gluten-free.','Columbia Restaurant, 2117 E 7th Ave, Tampa, FL','','col']]},
  {w:1,t:'Florida State Fair',p:'Rides, livestock, fair food and a giant midway. Today only, the fair’s first bluegrass festival runs 11 AM to 6 PM at Cracker Country, its old-Florida village, and it’s included with your ticket.',q:'Florida State Fairgrounds, 4800 US-301, Tampa, FL',hr:'fair',n:'<b>Want big coasters instead?</b> Busch Gardens is about 15 minutes away. One-day tickets started at $79.99 in December, plus parking. It would take the whole day, so skip Ybor or save it for dinner.',x:'<a href="https://www.google.com/maps/dir/?api=1&destination=Busch%20Gardens%20Tampa%20Bay">Directions to Busch Gardens</a><a href="https://buschgardens.com/tampa/tickets/theme-park-tickets/">Busch Gardens tickets</a>'},
  {w:2,k:'sunset',t:'Sunset at Cypress Point Park',p:'The sun sets at {set} over Old Tampa Bay. A small beach near the airport, right on the way back. The park closes at sunset, so don’t linger long.',q:'Cypress Point Park, 5620 W Cypress St, Tampa, FL',n:'<b>Having too much fun?</b> Stay at the fair and watch the midway light up. It’s open until 9.'},
  {w:3,t:'Dinner in Gulfport',p:'A colorful little waterfront town full of artists, on the way back to the beach.',pl:[['Pia’s Trattoria','Italian in a garden courtyard. Diners report gluten-free bread; ask when you reserve.','Pia’s Trattoria, 3054 Beach Blvd S, Gulfport, FL','727-327-2190','pia'],['O’Maddy’s','5405 Shore Blvd S. A waterfront bar, known for late karaoke, a short walk away.','O’Maddy’s Bar & Grille, 5405 Shore Blvd S, Gulfport, FL','']]},
  {w:'end',t:'Back at the beach',p:''}]},
 d3:{t:'St. Pete, art and a slow beach evening',p:'Sunrise on the pier, a free art festival, then the best beach park around.',r:[
  {w:'go',t:'Leave the beach',p:'Early, but there’s time for a nap later.'},
  {w:0,k:'sunrise',t:'Sunrise on the St. Pete Pier',p:'Sunrise is {rise}, straight over Tampa Bay. The pier opens 30 minutes before. It’s a long, easy walk out and back.',q:'St. Pete Pier, 800 2nd Ave NE, St. Petersburg, FL'},
  {w:'8:15 AM',t:'Breakfast at Craft Kafe',p:'The downtown shop, two blocks from the water, and all gluten-free. Order sandwiches to go for a beach picnic.',q:'Craft Kafe, 200 Central Ave, St. Petersburg, FL',ph:'727-256-8587',hr:'craft'},
  {w:'10:00 AM',t:'St. Petersburg Fine Art Festival',p:'Free, outdoors, on the waterfront at South Straub Park, 10 AM to 5 PM today.',q:'South Straub Park, Bayshore Dr NE, St. Petersburg, FL'},
  {w:1,t:'Fort De Soto Park',p:'White sand, shorebirds and a fort from 1898 with old mortars you can walk up to. Parking is listed at $3.50 an hour, up to $12 a day.',q:'Fort De Soto Park, 3500 Pinellas Bayway S, Tierra Verde, FL',n:'<b>Check first.</b> Parts of the park have been closed on and off for paving and hurricane repairs. If it’s shut, go back to Pass-a-Grille.'},
  {w:'end',t:'Back at the beach',p:'Nap, pool or a long walk on the sand.'},
  {w:'set-35',k:'sunset',t:'Sunset on your own beach',p:'The sun sets at {set}. Treasure Island’s beach is very wide, so walk out to the waterline and turn around for the pink sky behind you too.',q:'Treasure Island Beach, Gulf Blvd, Treasure Island, FL'},
  {w:'7:00 PM',t:'Dinner at Bodega',p:'Cuban and Latin street food downtown, about 20 minutes away. Reviewers report a separate gluten-free fryer. Ask about bread before ordering a sandwich.',q:'Bodega, 1180 Central Ave, St. Petersburg, FL',hr:'bod'},
  {w:'8:00 PM',t:'Local beer',p:'A few minutes’ walk or drive from dinner.',pl:[['Green Bench','1133 Baum Ave N. Oaks, picnic tables and good lagers.','Green Bench Brewing, 1133 Baum Ave N, St. Petersburg, FL','','green']]}]},
 d4:{t:'One more look at the water, then home',p:'Breakfast by the beach, a boardwalk, and a 2:54 PM flight.',r:[
  {w:'8:00 AM',t:'Breakfast at the Seahorse',p:'An 88-year-old Pass-a-Grille diner that reopened in 2026 after the hurricanes. It has gluten-free items; ask your server.',q:'Seahorse Restaurant, 800 Pass-a-Grille Way, St Pete Beach, FL',ph:'727-360-1734',hr:'sea'},
  {w:'9:15 AM',t:'Hotel checkout',p:'Shake the sand out and pack the car.'},
  {w:'go',t:'Leave the beach',p:''},
  {w:0,t:'John’s Pass Village',p:'A wooden boardwalk of shops along the channel at Madeira Beach. Dolphins and pelicans follow the fishing boats in, so watch the water for free. Dolphin cruises usually start around noon, too late for this flight.',q:'John’s Pass Village, 12901 Village Blvd, Madeira Beach, FL'},
  {w:'end',t:'Tampa airport',p:'Fill the tank just before you return the car.',q:'Tampa International Airport Rental Car Center'},
  {w:'2:54 PM',t:'Fly home',p:'Breeze, nonstop, landing in Louisville at 5:09 PM.'}]}};
/* Shown on the two full days, in case of rain */
const INDOORS={w:'Bad weather',t:'If it pours',p:'Swap any outdoor stop for one of these.',pl:[['The Dalí Museum','On the St. Petersburg waterfront, with a huge collection of Salvador Dalí’s work. Buy timed tickets online.','The Dalí Museum, 1 Dali Blvd, St. Petersburg, FL',''],['3 Daughters Brewing','222 22nd St S. A big indoor taproom with games and often live music.','3 Daughters Brewing, 222 22nd St S, St. Petersburg, FL','','three']]};

const WEB=[
 ['Louisville Muh','https://www.flylouisville.com/'],['Tampa International','https://www.tampaairport.com/'],['Ted Peters','https://www.tedpetersfish.com/'],['Pass-a-Grille Beach','https://www.visitstpeteclearwater.com/'],['Hurricane Seafood','https://www.thehurricane.com/'],['Craft Kafe','https://www.craftkafe.com/'],
 ['Centennial','https://www.tampa.gov/parks-and-recreation/featured-parks'],['La Segunda','https://www.lasegundabakery.com/location-ybor'],['Columbia','https://www.columbiarestaurant.com/ybor-city-tampa'],['Florida State Fair','https://tickets.floridastatefair.com/p/tickets'],['Cypress Point','https://www.tampa.gov/parks-and-recreation/featured-parks/cypress-point-park'],
 ['Pia','https://piastrattoria.com/'],['O’Maddy','https://www.omaddys.com/'],['St. Pete Pier','https://stpetepier.org/'],['South Straub','https://www.paragonfestivals.com/festival/st-petersburg-fine-art-festival-2027/'],['Fort De Soto','https://pinellas.gov/parks/fort-de-soto-park/'],['Treasure Island','https://www.visitstpeteclearwater.com/'],
 ['Bodega','https://eatatbodega.com/'],['Green Bench','https://www.greenbenchbrewing.com/brewery-hours-and-location'],['3 Daughters','https://3dbrewing.com/'],['Seahorse','https://www.seahorserestaurantfl.com/'],['John’s Pass','https://www.johnspass.com/'],['The Dalí','https://thedali.org/'],['Jannus','https://www.jannuslive.com/']];
