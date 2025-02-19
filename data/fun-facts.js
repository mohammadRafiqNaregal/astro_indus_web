import appRoutes from "../src/helpers/constants/appRoutes";

// Card will be rendered from left to right using the array[0] as left most visible card.
const fun_facts = [
  {
    cardName: "Card_0",
    heading: "The Rise of UPI!",
    title: "Pegged at 250-300mn users today,",
    description:
      "the number of registered UPI users in India has grown more than 10x with 100% YoY growth since FY 19.",
    date: "15th September, 2022",
  },
  {
    cardName: "Card_1",
    heading: "'Bharat' goes digital!",
    title: "Over the past two years, 60-70% of new mobile payment customers",
    description: "in India come from Tier 3-6 locations",
    date: "15th September, 2022",
  },
  {
    cardName: "Card_2",
    heading: "India becomes Pro-UPI!",
    title: "Cash has witnessed a 50% decrease",
    description: "with 60% users shifting to UPI as compared to pre-covid times",
    date: "15th September, 2022",
  },
  {
    cardName: "Card_29",
    heading: "Rahul...Naam Toh Suna Hoga?",
    title: "",
    description: `"Rahul" is the most common first name among PhonePe users, with over 1.4 million users sharing it!`,
  },
  {
    cardName: "Card_30",
    heading: "Fitness Boom!",
    title: "",
    description:
      "In 2023, Indians spent heavily on fitness-related products via PhonePe merchants. As of Q4 2024, spending saw a 40%+ YoY growth, reflecting India’s growing focus on health!",
  },
  {
    cardName: "Card_25",
    heading: "Cricket Fever is on!",
    title: "",
    description:
      "On 25th April 2024, the day of the RCB vs SRH match, PhonePe hit a record 11,000+ transactions per second—the highest of the Tata IPL season!",
  },
  {
    cardName: "Card_28",
    heading: "Look Beyond the Metros!",
    title: "",
    description:
      "Tier 3 cities in India are the largest contributor to the offline beauty category, accounting for 60% of the transactions.",
  },
  {
    cardName: "Card_27",
    heading: "Dusk Deals Going Strong!",
    title: "",
    description:
      "A staggering 44% of FMCG transactions in our country happen between 5-9 pm. PM truly is the power hour when we talk about shopping!",
  },
  {
    cardName: "Card_26",
    heading: "Breaking Beauty Stereotypes!",
    title: "",
    description:
      "Did you know that a whopping 44% of transactions in the beauty and personal care category are done by men? Talk about breaking stereotypes and owning the grooming game!",
  },
  {
    cardName: "Card_23",
    heading: "Karnataka on the big stage!",
    title: "",
    description:
      "Karnataka takes the cake with the maximum number of policies sold at 11.31 lakh policies, till Q3 2023.",
  },
  {
    cardName: "Card_24",
    heading: "Crown jewel of the Seven Sisters!",
    title: "",
    description:
      "With an average premium value of Rs.2300 recorded till Q3 2023, Arunachal Pradesh records a 49% higher APV than its counterparts in the North-East.",
  },
  {
    cardName: "Card_3",
    heading: "North East pays for its shopping digitally",
    title: "The North East region has witnessed a 43% increase",
    description: "in merchant transactions (offline+online) in Q1 2022 as compared to Q4 2021.",
    date: "27th April, 2022",
    link: `${appRoutes.ARTICLES}digitisation_potential_of_north_east_India/`,
  },
  {
    cardName: "Card_4",
    heading: "No more Monday blues!",
    title: "Average spend of a PhonePe user",
    description: "PhonePe users increase their spending by 26% from Sunday to Monday—no Monday blues here!",
    date: "27th April, 2022",
  },
  {
    cardName: "Card_5",
    heading: "North-east runs on digital payments!",
    title: "Recharge/Bill Payments is the second-highest use case",
    description: "in 5 out of 7 North-Eastern states",
    date: "31st March, 2022",
    link: "/explore/transaction/2021/4/",
  },
  {
    cardName: "Card_6",
    heading: "All that glitters is Gold",
    title: "161% jump in digital gold sales",
    description: "during the 2021 festive season on the auspicious occasion of Dhanteras!",
    date: "27th January, 2022",
    link: `${appRoutes.ARTICLES}not_just_investment_gold_is_a_sentiment/`,
  },
  {
    cardName: "Card_7",
    heading: "We know how to unwind!",
    title: "Over 37% of all transactions post 6pm",
    description: "are from offline food & beverage stores",
    date: "27th January, 2022",
    link: `${appRoutes.ARTICLES}peeking_into_indian_basket/`,
  },
  {
    cardName: "Card_8",
    heading: "Health on our fingertips!",
    title: "143% increase in online transactions",
    description: "for medicines & wellness in 2021 during lockdown 2.0 as compared to the previous quarter!",
    date: "27th January, 2022",
    link: `${appRoutes.ARTICLES}the_new_normal_in_a_brave_new_world/`,
  },
  {
    cardName: "Card_9",
    heading: "Mizoram for the win!",
    title: "Rs. 3,080 spent on an avg ",
    description: "by a Mizoram resident on PhonePe in Q3 2021 - the highest ATV in the country!",
    date: "27th December, 2021",
    link: "/explore/transaction/2021/3/mizoram/",
  },
  {
    cardName: "Card_10",
    heading: "Insurance goes big!",
    title: "With an 80% growth",
    description: "two-wheeler insurance turned out to be the most popular PhonePe insurance category in Q3 2021",
    date: "27th December, 2021",
    link: `${appRoutes.ARTICLES}the_changing_landscape_of_insurance_in_india/`,
  },
  {
    cardName: "Card_11",
    heading: "Tri-City tales!",
    title: "With a 50% spurt,",
    description: "Chandigarh grew its transactions more than any other city in Q3 2021",
    date: "27th December, 2021",
    link: "/explore/transaction/2021/3/chandigarh/",
  },
  {
    cardName: "Card_12",
    heading: "Off the charts growth!",
    title: "A jump of 142% in transactions",
    description:
      "seen in Alappuzha district in Q3 2021, year on year. With one of the lowest altitudes in India, digital payments seem to be soaring way above the ground here.",
    date: "25th November, 2021",
    link: "/explore/transaction/2021/3/kerala/",
  },
  {
    cardName: "Card_13",
    heading: "Long rides, made easy!",
    title: "Almost 70% of FASTag recharges",
    description:
      "in Q3 were accounted for by Tier 3 cities in the country. Looks like they hit the roads the fastest, once lockdown restrictions were lifted!",
    date: "25th November, 2021",
    link: "/explore/transaction/2021/3/",
  },
  {
    cardName: "Card_14",
    heading: "Scaling new heights!",
    title: "61% year-on year increase",
    description:
      "Nanda Devi (in Chamoli District), witnessed a 61% year-on year increase in transactions in Q3 2021. Despite being at the highest altitude in India, it seems there's no going off the grid here.",
    date: "25th November, 2021",
    link: "/explore/transaction/2021/3/uttarakhand/",
  },
  {
    cardName: "Card_15",
    heading: "Shagun for good luck!",
    title: "Over 30% users",
    description: "believe in shagun - they tend to add Re.1 to the amount they send to their contacts!",
    date: "19th October, 2021",
    link: "/explore/",
  },
  {
    cardName: "Card_16",
    heading: "The digital red note",
    title: "₹1000",
    description: "Is the most common amount transfered to a contact",
    date: "19th October, 2021",
    link: "/explore/",
  },
  {
    cardName: "Card_17",
    heading: "Payment hour after work hours!",
    title: "Almost 10%",
    description:
      "of the daily transactions happen between 7-8 PM. We have a committed workforce - chores and payments only after work!",
    date: "19th October, 2021",
    link: "/explore/",
  },
  {
    cardName: "Card_18",
    heading: "Small towns save big",
    title: "₹30,000",
    description: "is the average Mutual Funds investment of Patiala users, which is 2.5x of Mumbai!",
    date: "2nd September, 2021",
    link: "/explore/transaction/2021/3/punjab/",
  },
  {
    cardName: "Card_19",
    heading: "The unusual suspects",
    title: "The top 5 cities",
    description:
      "leading in offline merchant transactions are Bengaluru, Nashik, Aurangabad, Visakhapatnam & Rangareddy District!",
    date: "2nd September, 2021",
    link: `${appRoutes.ARTICLES}the_new_normal_in_a_brave_new_world/`,
  },
  {
    cardName: "Card_20",
    heading: "Going where the road takes him",
    title: "75 petrol pumps",
    description: "A PhonePe user transacted at a whopping 75 petrol pumps, across 13 states in 2020!",
    date: "2nd September, 2021",
    link: `${appRoutes.ARTICLES}going_where_the_road_takes_him/`,
  },
  {
    cardName: "Card_21",
    heading: "Ever essential groceries!",
    title: "350+ payments",
    description: `A grocery store in Ahmedabad, accepted 10,000+ digital payments in May '21 - over 350 payments a day!`,
    date: "2nd September, 2021",
    link: "/explore/transaction/2021/2/gujarat/",
  },
  {
    cardName: "Card_22",
    heading: "Telangana goes digital",
    title: "44% penetration",
    description: `44% of Telangana's population uses digital payments - the highest in any state!`,
    date: "2nd September, 2021",
    link: "/explore/user/2021/3/telangana/",
  },
];

export default fun_facts;
