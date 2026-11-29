# Procesverslag
Markdown is een simpele manier om HTML te schrijven.  
Markdown cheat cheet: [Hulp bij het schrijven van Markdown](https://github.com/adam-p/markdown-here/wiki/Markdown-Cheatsheet).

Nb. De standaardstructuur en de spartaanse opmaak van de README.md zijn helemaal prima. Het gaat om de inhoud van je procesverslag. Besteedt de tijd voor pracht en praal aan je website.

Nb. Door *open* toe te voegen aan een *details* element kun je deze standaard open zetten. Fijn om dat steeds voor de relevante stuk(ken) te doen.





## Jij

<details open>
  <summary>uitwerken voor kick-off werkgroep</summary>

  ### Auteur:
  Sanne 't Hooft (vervangen door jouw naam)

  #### Je startniveau:
  hier je startniveau (kies uit zwart, rood óf blauw)

  #### Je focus:
  hier je focus (kies uit responsive óf surface plane)
 
</details>





## Je website

<details open>
  <summary>uitwerken voor kick-off werkgroep</summary>

  ### Je opdracht:
  Melkweg Amsterdam namaken: [melkweg.nl](https://www.melkweg.nl/nl/) (pagina 1, home) en [melkweg.nl/nl/hiphop](https://www.melkweg.nl/nl/hiphop/) (pagina 2)

  #### Screenshot(s) van de eerste pagina (small screen): 
  hier de naam van de pagina  
  <img src="readme-images/dummy-plaatje.jpg" width="375px" alt="omschrijving van de pagina">

  #### Screenshot(s) van de tweede pagina (small screen):
  hier de naam van de pagina  
  <img src="readme-images/dummy-plaatje.jpg" width="375px" alt="omschrijving van de pagina">
 
</details>



## Toegankelijkheidstest 1/2 (week 1)

<details>
  <summary>uitwerken na test in 2<sup>e</sup> werkgroep</summary>

  ### Bevindingen
  Lijst met je bevindingen die in de test naar voren kwamen:

</details>



## Breakdownschets (week 1)

<details open>
  <summary>uitwerken na afloop 3<sup>e</sup> werkgroep</summary>

  In een breakdownschets deel ik de pagina op in blokken. Per blok schrijf ik op welke HTML-elementen erin zitten, hoe ik het opbouw met CSS (grid of flexbox) en wat er met JavaScript gebeurt. Doorgetrokken kaders zijn grote blokken, gestippelde kaders zijn onderdelen daarbinnen.

  Figma: [Melkweg – breakdown echte site](https://www.figma.com/design/ploDSIwApiIcIh10NLwAQU), pagina "Breakdownschets (zwart-wit)"

  ### de hele pagina: 
  Pagina 1 – Home  
  <img src="readme-images/breakdown-home.jpg" width="375px" alt="breakdown van de homepagina: header, hero-collage, programma met lijst en highlights, link naar agenda, young creatives">

  - **Header**: `<header>` met logo en `<nav>`, flex met space-between
  - **Hero/collage**: `<section>` met `<article>`-kaarten, bij mij een grid van 3 kolommen
  - **Programma**: `<section>` met een grid van 2 kolommen (2fr 1fr): links een lijst met tabs, rechts een `<aside>` met highlights
  - **Link naar agenda**: één `<a>`, flex met space-between
  - **Young Creatives**: `<section>`, grid 1fr 1fr met afbeelding en tekst

  Pagina 2 – Hiphop  
  <img src="readme-images/breakdown-hiphop.jpg" width="375px" alt="breakdown van de hiphoppagina: header, intro, uitgelicht, tekst met video, coming up-lijst, nieuws, nieuwsbrief">

  - **Intro**: `<header>` met `<figure><img>` en `<h1>` + `<p>`, flex
  - **Uitgelicht**: `<ol>` met 3 kaarten, grid `repeat(3, 1fr)`
  - **Coming up**: `<ol>` met een `<li>` per event, grid 1fr 2fr (datum | event), het event zelf is flex met space-between
  - **Nieuws** en **nieuwsbrief**: flex, de nieuwsbrief heeft een `<form>` met `<input type="email">`

  ### dynamisch deel (bijv menu): 
  Menu – opent met de hamburger-knop in de header  
  <img src="readme-images/breakdown-menu.jpg" width="375px" alt="breakdown van het geopende menu: menu-paneel rechts, donkere laag, hoofdlinks, sublinks, socials, taalkeuze, sluit-knop">

  - Menu-paneel: `<nav>` met `position: fixed` rechts in beeld
  - JS: klik op de hamburger → menu open (`aria-expanded="true"`), klik op ✕ of de donkere laag → menu dicht

  ### wellicht nog een dynamisch deel (bijv filter): 
  Tabs in Programma – "Just announced" / "Next up"  
  <img src="readme-images/breakdown-tabs.jpg" width="375px" alt="breakdown van de tabs in het programma, in twee staten: just announced en next up">

  - Tabs: `<div role="tablist">` met 2× `<button role="tab">`, flex
  - JS: klik op een tab → `aria-selected` wisselen en het andere `role="tabpanel"` tonen (`hidden` weghalen)

</details>





## Voortgang 1 (week 2)

<details>
  <summary>uitwerken voor 1<sup>e</sup> voortgang</summary>

  ### Stand van zaken
  hier dit ging goed & dit was lastig (neem ook screenshots op van delen van je website en code)


  ### Agenda voor meeting
  samen met je groepje opstellen

  | student 1      | student 2          | student 3    | student 4        |
  | ---            | ---                | ---          | ---              |
  | dit bespreken  | en dit             | en ik dit    | en dan ik dat    |
  | en dat ook nog | dit als er tijd is | nog een punt | dit wil ik zeker |
  | ...            | ...                | ...          | ...              |


  ### Verslag van meeting
  hier na afloop snel de uitkomsten van de meeting vastleggen

  - punt 1
  - punt 2
  - nog een punt
  - ...

</details>





## Voortgang 2 (week 3)

<details>
  <summary>uitwerken voor 2<sup>e</sup> voortgang</summary>

  ### Stand van zaken
  hier dit ging goed & dit was lastig (neem ook screenshots op van delen van je website en code)


  ### Agenda voor meeting
  samen met je groepje opstellen

  | student 1      | student 2          | student 3    | student 4        |
  | ---            | ---                | ---          | ---              |
  | dit bespreken  | en dit             | en ik dit    | en dan ik dat    |
  | en dat ook nog | dit als er tijd is | nog een punt | dit wil ik zeker |
  | ...            | ...                | ...          | ...              |


  ### Verslag van meeting
  hier na afloop snel de uitkomsten van de meeting vastleggen

  - punt 1
  - punt 2
  - nog een punt
- ...

</details>





## Toegankelijkheidstest 2/2 (week 4)

<details>
  <summary>uitwerken na test in 9<sup>e</sup> werkgroep</summary>

  ### Bevindingen
  Lijst met je bevindingen die in de test naar voren kwamen (geef ook aan wat er verbeterd is):

</details>





## Voortgang 3 (week 4)

<details>
  <summary>uitwerken voor 3<sup>e</sup> voortgang</summary>

  ### Stand van zaken
  hier dit ging goed & dit was lastig (neem ook screenshots op van delen van je website en code)


  ### Agenda voor meeting
  samen met je groepje opstellen

  | student 1      | student 2          | student 3    | student 4        |
  | ---            | ---                | ---          | ---              |
  | dit bespreken  | en dit             | en ik dit    | en dan ik dat    |
  | en dat ook nog | dit als er tijd is | nog een punt | dit wil ik zeker |
  | ...            | ...                | ...          | ...              |


  ### Verslag van meeting
  hier na afloop snel de uitkomsten van de meeting vastleggen

  - punt 1
  - punt 2
  - nog een punt
  - ...

</details>





## Eindgesprek (week 5)

<details>
  <summary>uitwerken voor eindgesprek</summary>

  ### Je uitkomst - karakteristiek screenshots:
  <img src="readme-images/dummy-plaatje.jpg" width="375px" alt="uitomst opdracht 1">


  ### Dit ging goed/Heb ik geleerd: 
  Korte omschrijving met plaatjes

  <img src="readme-images/dummy-plaatje.jpg" width="375px" alt="top">


  ### Dit was lastig/Is niet gelukt:
  Korte omschrijving met plaatjes

  <img src="readme-images/dummy-plaatje.jpg" width="375px" alt="bummer">
</details>





## Bronnenlijst

<details open>
  <summary>continu bijhouden terwijl je werkt</summary>

  Nb. Wees specifiek ('css-tricks' als bron is bijv. niet specifiek genoeg). 
  Nb. ChatGpT en andere AI horen er ook bij.
  Nb. Vermeld de bronnen ook in je code.

  1. [melkweg.nl](https://www.melkweg.nl/nl/) en [melkweg.nl/nl/hiphop](https://www.melkweg.nl/nl/hiphop/) – screenshots voor de breakdownschets (29 nov 2026)
  2. Claude (Anthropic) – hulp bij het maken van de breakdownschetsen in Figma en uitleg wat een breakdownschets is; opzet van de HTML, de begin-CSS en het script voor menu en tabs
  3. [WAI-ARIA Authoring Practices – Disclosure pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/) – menu-knop met aria-expanded
  4. [WAI-ARIA Authoring Practices – Tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) – tabs met role="tab", aria-selected en pijltjestoetsen
  5. [MDN – Element: keydown event](https://developer.mozilla.org/en-US/docs/Web/API/Element/keydown_event) – Escape en pijltjestoetsen
  6. Afbeeldingen: geknipt uit screenshots van [melkweg.nl](https://www.melkweg.nl/nl/) (alleen voor deze schoolopdracht)
  7. ...

</details>