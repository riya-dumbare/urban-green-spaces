# Eco Flux 🌿

**Combat urban heat with smart greenery.**

Eco Flux is a web app that helps people understand and fight the urban heat island effect through interactive tools — an urban heat map, a green planning simulator, a plant recommendation guide, and a carbon/temperature calculator.

🔗 **Live site:** [urban-green-spaces-lime.vercel.app](https://urban-green-spaces-lime.vercel.app/)

---

## Features

### 🔥 Interactive Heat Map
A before/after visualization built with Leaflet, showing how green cover changes urban heat patterns.

### 🌱 Green Plan Simulator
Pick an area size and select from local plant species (Banana, Neem, Gulmohar, Coconut, and more) to simulate a green planting plan.

### 🌡️ Carbon & Temperature Calculator
Estimates cooling and carbon impact based on number of trees planted and green rooftop area.

### 🌿 LeafLogic — Smart Planting Guide
A beginner-friendly plant guide organized by:
- Indoor plants (Snake Plant, Peace Lily, Areca Palm, Spider Plant, ZZ Plant)
- Outdoor plants (Neem, Hibiscus, Tulsi, Marigold, Money Plant)
- Roadside trees (Gulmohar, Rain Tree, Peepal, Ashoka)
- Soil type & climate suitability (sandy, clay, loamy, hot & dry, tropical, rocky, cold)

### 📝 Blog
Articles on urban greening topics, starting with "How Urban Trees Cool Cities."

---

## Screenshots

<img width="1897" height="910" alt="image" src="https://github.com/user-attachments/assets/56ffd079-a607-4af9-997e-580d4e26ca2b" />


---

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript
- **Mapping:** [Leaflet.js](https://leafletjs.com/) for the interactive heat map
- **Deployment:** [Vercel](https://vercel.com/)

---

## Project Structure

```
urban-green-spaces/
├── index.html              # Home page
├── leaflogic.html          # Smart planting guide
├── heatmap.html / heatmap.js
├── script.js
├── GreenPlanner/            # Green Plan Simulator + Carbon Calculator
├── interactive-heatmap/     # Leaflet-based heat map
├── blog/                    # Blog section
├── media/                   # Images and video assets
└── Urban_Green_Spaces_Project_Guide.pdf
```

---

## Running Locally

```bash
git clone https://github.com/riya-dumbare/urban-green-spaces.git
cd urban-green-spaces
```

Since this is a static site, you can open `index.html` directly in a browser, or serve it locally:

```bash
npx serve .
```

---

## Author

**Riya Dumbare**
Pune, India
