# EcoStep

EcoStep is a small website for students. It estimates your weekly carbon footprint, gives you tips to reduce it, and shows how you compare with other students.

Made for the CS412 Web Application Development course at IUS.

## What you can do

- **Calculator:** answer a few questions about your week (faculty, travel to university, food, flights).
- **Result:** see your weekly footprint in kg of CO2, your level, and a tip for your biggest source of emissions.
- **Tips:** read simple tips and join the weekly challenge.
- **Community:** see the average footprint of students, and filter by faculty.
- **About:** read why we made EcoStep and where our data comes from.

## Questions in the calculator

1. Faculty
2. How do you travel to university? (car, carpool, bus, tram, walking or bike)
3. Distance per day in km (0 to 300)
4. Days per week at university (0 to 7)
5. What do you usually eat? (meat, average, vegetarian, vegan)
6. How many return trips by plane do you take a year? (none, 1 to 2, 3 to 5, or 6 or more)

## How we calculate

Weekly footprint = transport + food + flights (kg of CO2 per week).

| Part | Formula | Values |
| --- | --- | --- |
| Transport | distance per day x days per week x factor | car 0.17, carpool 0.07, bus 0.1, tram 0.03, walking or bike 0 (kg of CO2 per km) |
| Food | kg per day x 7 days | meat 7.2, average 5.6, vegetarian 3.8, vegan 2.9 (kg of CO2 per day) |
| Flights | kg per year / 52 weeks | none 0, 1 to 2 return trips 400, 3 to 5 return trips 1050, 6 or more 1950 (kg of CO2e per year) |

Levels (kg of CO2 per week, our own bands): Eco Hero up to 30, On the Way up to 55, Needs Action above 55.

A return trip within Europe is about 1,200 km each way: 2 x 1,200 km x 0.109 kg per passenger-km is about 260 kg. The factor is the economy class value for international flights from the UK Government (DESNZ) conversion factors, including the extra warming from contrails.

Example: bus, 10 km a day, 5 days, vegetarian, 1 to 2 return trips a year.
Transport 10 x 5 x 0.1 = 5.0, food 3.8 x 7 = 26.6, flights 400 / 52 = 7.7.
Total 39.3 kg of CO2 per week, so the level is On the Way.

## How to run it

1. Download or clone this repository.
2. Open `index.html` in your browser.

No installation is needed.

## Technologies

HTML, CSS and JavaScript only. Your result is saved in your browser (localStorage).

## Note

The community numbers are demo data. The emission values are simplified estimates, and the flight values are rough estimates for each answer.

## Team

Metehan Mirza, Cemal Cetin and Yahya Tarik Tabag.